import { MetadataRoute } from 'next'
import { categories } from '@/lib/categories'
import { existsSync } from 'fs'
import { join } from 'path'
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase'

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

// All live tool slugs
function liveTools() {
  const seen = new Set<string>()
  const tools: { slug: string; categorySlug: string }[] = []
  categories.forEach(cat => {
    cat.tools.forEach(tool => {
      const hasPage = existsSync(join(process.cwd(), 'app', 'tools', tool.slug, 'page.tsx'))
      if (tool.isLive && hasPage && !seen.has(tool.slug)) {
        seen.add(tool.slug)
        tools.push({ slug: tool.slug, categorySlug: cat.slug })
      }
    })
  })
  return tools
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date().toISOString().split('T')[0] // "2026-07-11" format — clean date

  // Fetch blog posts from Supabase
  let blogPages: MetadataRoute.Sitemap = []
  try {
    const posts = await getAllBlogsFromSupabase()
    blogPages = posts.map(post => {
      // Fix date format — Google sitemap requires ISO 8601 without milliseconds
      // Convert "2026-07-08T08:48:10.811" → "2026-07-08"
      const rawDate = post.published_at || post.publish_date || now
      const cleanDate = rawDate ? rawDate.split('T')[0] : now.split('T')[0]
      return {
        url: `${SITE}/blog/${post.slug}`,
        lastModified: cleanDate,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      }
    })
  } catch {
    // If Supabase fails, sitemap still works without blog posts
  }

  // Static top-level pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE}/privacy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE}/terms`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE}/faq`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ]

  // Category pages
  const categoryPages: MetadataRoute.Sitemap = uniqueCategories().map(cat => ({
    url: `${SITE}/category/${cat.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  // Tool pages — live tools get highest priority after homepage
  const toolPages: MetadataRoute.Sitemap = liveTools().map(tool => ({
    url: `${SITE}/tools/${tool.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  return [...staticPages, ...categoryPages, ...toolPages, ...blogPages]
}
