import { MetadataRoute } from 'next'
import { categories } from '@/lib/categories'
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase'
import { LIVE_TOOL_SLUGS, HIGH_PRIORITY_SLUGS } from '@/lib/sitemap-urls'

// ISR — regenerate sitemap at most once per 6 hours.
// force-dynamic was consuming Vercel CPU on every Googlebot crawl + Supabase query each time.
// 6-hour cache is plenty fresh for Google; blog posts added in between will appear on next revalidation.
export const revalidate = 21600 // 6 hours

const SITE = 'https://www.quicktoolify.com'

// Use a fixed deployment date for static pages and tools.
// Setting every URL to today() on every request teaches Google to ignore
// lastmod entirely because the value never correlates with real changes.
// Update LAST_MAJOR_UPDATE when you ship a significant content change.
const LAST_MAJOR_UPDATE = '2026-10-14'

function uniqueCategories() {
  const seen = new Set<string>()
  return categories.filter(c => {
    if (seen.has(c.slug)) return false
    seen.add(c.slug)
    return true
  })
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Blog posts use their real Supabase publish date (trustworthy timestamp).
  let blogPages: MetadataRoute.Sitemap = []
  try {
    const posts = await getAllBlogsFromSupabase()
    const publishedPosts = posts.filter(post => post.status === 'published' && post.slug.trim().length > 0)
    blogPages = [...new Map(publishedPosts.map(post => {
      const rawDate = post.published_at || post.publish_date || LAST_MAJOR_UPDATE
      const cleanDate = rawDate ? rawDate.split('T')[0] : LAST_MAJOR_UPDATE
      return [`${SITE}/blog/${post.slug}`, {
        url: `${SITE}/blog/${post.slug}`,
        lastModified: cleanDate,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      }] as const
    }))].map(([, page]) => page)
  } catch {
    // Sitemap still works without blog posts if Supabase fails
  }

  // Static pages — use LAST_MAJOR_UPDATE
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE,                    lastModified: LAST_MAJOR_UPDATE, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${SITE}/tools`,         lastModified: LAST_MAJOR_UPDATE, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${SITE}/blog`,          lastModified: LAST_MAJOR_UPDATE, changeFrequency: 'daily',   priority: 0.9 },
    { url: `${SITE}/about`,         lastModified: LAST_MAJOR_UPDATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/contact`,       lastModified: LAST_MAJOR_UPDATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/privacy`,       lastModified: LAST_MAJOR_UPDATE, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/terms`,         lastModified: LAST_MAJOR_UPDATE, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/faq`,           lastModified: LAST_MAJOR_UPDATE, changeFrequency: 'monthly', priority: 0.8 },
  ]

  // Category pages
  const categoryPages: MetadataRoute.Sitemap = uniqueCategories().map(cat => ({
    url: `${SITE}/category/${cat.slug}`,
    lastModified: LAST_MAJOR_UPDATE,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  // Tool pages — all had content updated on LAST_MAJOR_UPDATE
  const toolPages: MetadataRoute.Sitemap = LIVE_TOOL_SLUGS.map(slug => ({
    url: `${SITE}/tools/${slug}`,
    lastModified: LAST_MAJOR_UPDATE,
    changeFrequency: 'monthly' as const,
    priority: HIGH_PRIORITY_SLUGS.has(slug) ? 0.95 : 0.85,
  }))

  return [...staticPages, ...categoryPages, ...toolPages, ...blogPages]
}
