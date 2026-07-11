import { MetadataRoute } from 'next'
import { categories } from '@/lib/categories'
import { existsSync } from 'fs'
import { join } from 'path'
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase'

const SITE = 'https://www.quicktoolify.com'

// Tools that are redirected by middleware — exclude from sitemap
// (having these in sitemap causes "redirect" errors in GSC)
const REDIRECTED_TOOLS = new Set([
  'pdf-to-image', 'favicon-generator', 'image-color-extractor',
  'ai-image-generator', 'ai-photo-enhancer', 'robots-txt-generator',
  'generate-sitemap-online', 'h1-tag-analyzer', 'internal-link-analyzer',
  'qr-code-generator', 'mp3-cutter-trimmer-online', 'random-name-picker',
  'pdf-to-word-converter', 'pdf-to-excel-converter', 'video-to-mp3-converter',
  'video-to-mp3-advanced', 'grammar-checker-pro', 'plagiarism-detector-pro',
  'text-summarizer-pro', 'summary-generator', 'countdown-timer-online',
  'number-base-converter', 'random-team-generator', 'random-string-generator',
  'epoch-converter', 'audio-fade-effects', 'ip-whois-lookup-advanced',
  'random-address-generator', 'random-color-generator-palette',
  'file-metadata-extractor', 'canonical-url-checker', 'link-extractor',
  'schema-validator', 'graphql-tester', 'jwt-decoder', 'schema-generator',
  'ai-cold-email-writer-free', 'convert-heic-to-jpg-online-free',
  'css-validator', 'check-youtube-monetization-eligibility',
  'change-audio-speed-online-free', 'png-to-svg-converter',
  'crop-pdf-pages-online-free', 'ai-art-generator',
])

// Deduplicate categories by slug
function uniqueCategories() {
  const seen = new Set<string>()
  return categories.filter(c => {
    if (seen.has(c.slug)) return false
    seen.add(c.slug)
    return true
  })
}

// All live tool slugs — excludes redirected tools
function liveTools() {
  const seen = new Set<string>()
  const tools: { slug: string; categorySlug: string }[] = []
  categories.forEach(cat => {
    cat.tools.forEach(tool => {
      const hasPage = existsSync(join(process.cwd(), 'app', 'tools', tool.slug, 'page.tsx'))
      // Skip if tool is redirected by middleware (would cause GSC redirect errors)
      if (tool.isLive && hasPage && !seen.has(tool.slug) && !REDIRECTED_TOOLS.has(tool.slug)) {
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
