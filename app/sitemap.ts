import { MetadataRoute } from 'next'
import { categories } from '@/lib/categories'
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase'
import { LIVE_TOOL_SLUGS, HIGH_PRIORITY_SLUGS } from '@/lib/sitemap-urls'

// CRITICAL: Force dynamic — sitemap must regenerate on every request
// Without this, Next.js caches sitemap at build time
// 'today' would be frozen at build date (showing Sep 8 instead of actual today)
export const dynamic = 'force-dynamic'
export const revalidate = 0

const SITE = 'https://www.quicktoolify.com'

// Deduplicate categories by slug
function uniqueCategories() {
  const seen = new Set<string>()
  return categories.filter(c => {
    if (seen.has(c.slug)) return false
    seen.add(c.slug)
    return true
  })
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Always use real current date — never a build-time frozen value
  const today = new Date().toISOString().split('T')[0]

  // Fetch blog posts from Supabase
  let blogPages: MetadataRoute.Sitemap = []
  try {
    const posts = await getAllBlogsFromSupabase()
    blogPages = posts.map(post => {
      const rawDate = post.published_at || post.publish_date || today
      const cleanDate = rawDate ? rawDate.split('T')[0] : today
      return {
        url: `${SITE}/blog/${post.slug}`,
        lastModified: cleanDate,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      }
    })
  } catch {
    // Sitemap still works without blog posts if Supabase fails
  }

  // Static top-level pages — highest priority
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE,                    lastModified: today, changeFrequency: 'daily',   priority: 1.0 },
    { url: `${SITE}/tools`,         lastModified: today, changeFrequency: 'daily',   priority: 0.9 },
    { url: `${SITE}/blog`,          lastModified: today, changeFrequency: 'daily',   priority: 0.9 },
    { url: `${SITE}/about`,         lastModified: today, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/contact`,       lastModified: today, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/privacy`,       lastModified: today, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/terms`,         lastModified: today, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/faq`,           lastModified: today, changeFrequency: 'weekly',  priority: 0.8 },
  ]

  // Category pages
  const categoryPages: MetadataRoute.Sitemap = uniqueCategories().map(cat => ({
    url: `${SITE}/category/${cat.slug}`,
    lastModified: today,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  // Tool pages — from LIVE_TOOL_SLUGS (no filesystem access = works on Vercel Edge)
  const toolPages: MetadataRoute.Sitemap = LIVE_TOOL_SLUGS.map(slug => ({
    url: `${SITE}/tools/${slug}`,
    lastModified: today,
    changeFrequency: 'weekly' as const,
    priority: HIGH_PRIORITY_SLUGS.has(slug) ? 0.95 : 0.85,
  }))

  return [...staticPages, ...categoryPages, ...toolPages, ...blogPages]
}
