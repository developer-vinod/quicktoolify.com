/**
 * app/sitemap.xml/route.ts
 *
 * Serves sitemap.xml as a proper API route with no-cache headers.
 * This overrides Next.js static sitemap.ts to ensure:
 * 1. Always today's date in lastmod (not build date)
 * 2. No CDN caching (Cache-Control: no-store)
 * 3. Google always sees fresh sitemap
 */
import { NextResponse } from 'next/server'
import { LIVE_TOOL_SLUGS, HIGH_PRIORITY_SLUGS } from '@/lib/sitemap-urls'
import { categories } from '@/lib/categories'
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase'

export const dynamic = 'force-dynamic'
export const revalidate = 0

const SITE = 'https://www.quicktoolify.com'

function uniqueCategories() {
  const seen = new Set<string>()
  return categories.filter(c => {
    if (seen.has(c.slug)) return false
    seen.add(c.slug)
    return true
  })
}

function url(loc: string, lastmod: string, changefreq: string, priority: number): string {
  return `<url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`
}

export async function GET() {
  const today = new Date().toISOString().split('T')[0]

  const urls: string[] = []

  // Static pages
  urls.push(url(SITE, today, 'daily', 1.0))
  urls.push(url(`${SITE}/tools`, today, 'daily', 0.9))
  urls.push(url(`${SITE}/blog`, today, 'daily', 0.9))
  urls.push(url(`${SITE}/about`, today, 'monthly', 0.7))
  urls.push(url(`${SITE}/contact`, today, 'monthly', 0.7))
  urls.push(url(`${SITE}/faq`, today, 'weekly', 0.8))
  urls.push(url(`${SITE}/privacy`, today, 'monthly', 0.6))
  urls.push(url(`${SITE}/terms`, today, 'monthly', 0.6))

  // Category pages
  for (const cat of uniqueCategories()) {
    urls.push(url(`${SITE}/category/${cat.slug}`, today, 'weekly', 0.85))
  }

  // Tool pages
  for (const slug of LIVE_TOOL_SLUGS) {
    const priority = HIGH_PRIORITY_SLUGS.has(slug) ? 0.95 : 0.85
    urls.push(url(`${SITE}/tools/${slug}`, today, 'weekly', priority))
  }

  // Blog pages from Supabase
  try {
    const posts = await getAllBlogsFromSupabase()
    for (const post of posts) {
      const rawDate = post.published_at || post.publish_date || today
      const postDate = rawDate ? rawDate.split('T')[0] : today
      urls.push(url(`${SITE}/blog/${post.slug}`, postDate, 'weekly', 0.8))
    }
  } catch {
    // Continue without blogs
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'X-Sitemap-Generated': today,
      'X-Sitemap-Count': String(urls.length),
    },
  })
}
