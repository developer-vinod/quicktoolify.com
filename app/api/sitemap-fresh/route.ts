/**
 * GET /api/sitemap-fresh
 *
 * Dynamic sitemap API — always serves today's date in lastmod.
 * This bypasses Vercel CDN cache that was serving 28-day old sitemap.
 *
 * GSC submission: submit https://www.quicktoolify.com/api/sitemap-fresh
 * as the sitemap URL in Google Search Console.
 */
import { NextResponse } from 'next/server'
import { LIVE_TOOL_SLUGS, HIGH_PRIORITY_SLUGS } from '@/lib/sitemap-urls'

export const maxDuration = 30
// ISR — was force-dynamic causing Supabase query on every hit.
// 6-hour cache matches main sitemap.ts revalidation window.
export const revalidate = 21600
import { categories } from '@/lib/categories'
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase'

const SITE = 'https://www.quicktoolify.com'

function uniqueCategories() {
  const seen = new Set<string>()
  return categories.filter(c => {
    if (seen.has(c.slug)) return false
    seen.add(c.slug)
    return true
  })
}

function u(loc: string, lastmod: string, freq: string, priority: number) {
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${freq}</changefreq>
    <priority>${priority}</priority>
  </url>`
}

export async function GET() {
  const today = new Date().toISOString().split('T')[0]
  const entries: string[] = []

  // Static pages
  entries.push(u(SITE, today, 'daily', 1.0))
  entries.push(u(`${SITE}/tools`, today, 'daily', 0.9))
  entries.push(u(`${SITE}/blog`, today, 'daily', 0.9))
  entries.push(u(`${SITE}/faq`, today, 'weekly', 0.8))
  entries.push(u(`${SITE}/about`, today, 'monthly', 0.7))
  entries.push(u(`${SITE}/contact`, today, 'monthly', 0.7))
  entries.push(u(`${SITE}/privacy`, today, 'monthly', 0.6))
  entries.push(u(`${SITE}/terms`, today, 'monthly', 0.6))

  // Categories
  for (const cat of uniqueCategories()) {
    entries.push(u(`${SITE}/category/${cat.slug}`, today, 'weekly', 0.85))
  }

  // Tools
  for (const slug of LIVE_TOOL_SLUGS) {
    entries.push(u(`${SITE}/tools/${slug}`, today, 'weekly', HIGH_PRIORITY_SLUGS.has(slug) ? 0.95 : 0.85))
  }

  // Blogs
  try {
    const posts = await getAllBlogsFromSupabase()
    for (const post of posts) {
      const d = (post.published_at || post.publish_date || today).split('T')[0]
      entries.push(u(`${SITE}/blog/${post.slug}`, d, 'weekly', 0.8))
    }
  } catch { /* continue */ }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=21600, stale-while-revalidate=43200',
      'X-Sitemap-Date': today,
      'X-Total-URLs': String(entries.length),
    },
  })
}
