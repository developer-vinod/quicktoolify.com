import { MetadataRoute } from 'next'
import { categories } from '@/lib/categories'
import { existsSync } from 'fs'
import { join } from 'path'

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

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString()

  // Static top-level pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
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

  return [...staticPages, ...categoryPages, ...toolPages]
}
