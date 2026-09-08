import { MetadataRoute } from 'next'
import { categories } from '@/lib/categories'
import { existsSync } from 'fs'
import { join } from 'path'
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase'

const SITE = 'https://www.quicktoolify.com'

// Tools that are redirected by middleware — exclude from sitemap
// IMPORTANT: Only include slugs that do NOT have a page.tsx
// If page.tsx exists, the tool should be in sitemap (not here)
const REDIRECTED_TOOLS = new Set([
  'pdf-to-image', 'favicon-generator', 'image-color-extractor',
  // 'ai-image-generator' — has page.tsx, removed from redirect
  // 'ai-photo-enhancer' — has page.tsx, removed from redirect
  'robots-txt-generator',
  'generate-sitemap-online', 'h1-tag-analyzer', 'internal-link-analyzer',
  'qr-code-generator', 'mp3-cutter-trimmer-online', 'random-name-picker',
  'pdf-to-word-converter', 'pdf-to-excel-converter', 'video-to-mp3-converter',
  'video-to-mp3-advanced', 'grammar-checker-pro', 'plagiarism-detector-pro',
  'text-summarizer-pro', 'summary-generator', 'countdown-timer-online',
  // 'number-base-converter' — has page.tsx
  // 'random-team-generator' — has page.tsx
  // 'random-string-generator' — has page.tsx
  // 'epoch-converter' — has page.tsx
  // 'audio-fade-effects' — has page.tsx
  'ip-whois-lookup-advanced',
  // 'random-address-generator' — has page.tsx
  // 'random-color-generator-palette' — has page.tsx
  // 'file-metadata-extractor' — has page.tsx
  // 'canonical-url-checker' — has page.tsx
  // 'link-extractor' — has page.tsx
  // 'schema-validator' — has page.tsx
  // 'graphql-tester' — has page.tsx
  // 'jwt-decoder' — has page.tsx
  // 'schema-generator' — has page.tsx
  'ai-cold-email-writer-free',
  'convert-heic-to-jpg-online-free',
  'css-validator', 'check-youtube-monetization-eligibility',
  'change-audio-speed-online-free', 'png-to-svg-converter',
  'crop-pdf-pages-online-free',
  // 'ai-art-generator' — has page.tsx
  // 'csv-excel-converter' — has page.tsx
])

// High-priority tools — most searched, highest traffic potential
const HIGH_PRIORITY_TOOLS = new Set([
  'image-compressor', 'image-background-remover', 'image-resizer',
  'jpg-to-png', 'png-to-jpg', 'image-cropper', 'heic-to-jpg',
  'pdf-compressor', 'merge-pdf', 'split-pdf', 'pdf-to-jpg',
  'word-to-pdf', 'unlock-pdf', 'rotate-pdf', 'pdf-to-excel',
  'pdf-to-word-converter', 'pdf-watermark', 'pdf-page-remover',
  'word-counter', 'password-generator', 'resume-builder',
  'qr-code-generator-free', 'barcode-generator',
  'json-formatter', 'url-encoder', 'base64-encoder',
  'grammar-checker', 'plagiarism-checker', 'paraphrase-tool',
  'ai-summarizer', 'article-generator', 'text-to-speech',
  'ai-content-generator', 'ai-article-rewriter', 'ai-faq-generator',
  'ai-meta-description-generator',
  'video-to-mp3', 'mp3-cutter', 'audio-trimmer', 'noise-remover',
  'youtube-downloader', 'youtube-monetization-checker',
  'video-to-mp3-converter', 'audio-converter', 'volume-booster',
  'meta-tag-analyzer', 'serp-preview', 'keyword-density-checker',
  'backlink-checker', 'page-speed-test',
  'age-calculator', 'age-calculator-online', 'currency-converter', 'unit-converter',
  'unix-timestamp-converter', 'timezone-converter', 'date-calculator',
  'color-picker', 'gradient-generator', 'hash-generator',
  'hex-to-rgb', 'rgb-to-hex', 'contrast-checker', 'palette-generator',
  'uuid-generator', 'regex-tester', 'sql-formatter',
  'text-case-converter', 'lorem-ipsum-generator',
  'image-to-pdf', 'webp-converter', 'svg-to-png', 'ai-image-upscaler',
  'excel-to-json', 'csv-excel-converter', 'excel-formula-builder',
  'what-is-my-ip', 'dns-lookup',
  'file-compressor', 'coin-flip', 'random-number-generator',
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
  const tools: { slug: string; categorySlug: string; isHighPriority: boolean }[] = []
  categories.forEach(cat => {
    cat.tools.forEach(tool => {
      const hasPage = existsSync(join(process.cwd(), 'app', 'tools', tool.slug, 'page.tsx'))
      if (tool.isLive && hasPage && !seen.has(tool.slug) && !REDIRECTED_TOOLS.has(tool.slug)) {
        seen.add(tool.slug)
        tools.push({
          slug: tool.slug,
          categorySlug: cat.slug,
          isHighPriority: HIGH_PRIORITY_TOOLS.has(tool.slug),
        })
      }
    })
  })
  return tools
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const today = new Date().toISOString().split('T')[0]
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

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
    // If Supabase fails, sitemap still works without blog posts
  }

  // Static top-level pages — highest priority
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE, lastModified: today, changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE}/tools`, lastModified: today, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE}/blog`, lastModified: today, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE}/about`, lastModified: today, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/contact`, lastModified: today, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/privacy`, lastModified: today, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/terms`, lastModified: today, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/faq`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
  ]

  // Category pages — updated today to force recrawl
  const categoryPages: MetadataRoute.Sitemap = uniqueCategories().map(cat => ({
    url: `${SITE}/category/${cat.slug}`,
    lastModified: today,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  // Tool pages — all updated today to signal freshness to Google
  const tools = liveTools()
  const toolPages: MetadataRoute.Sitemap = tools.map(tool => ({
    url: `${SITE}/tools/${tool.slug}`,
    lastModified: today,  // always today — signals freshness after hreflang fix
    changeFrequency: 'weekly' as const,
    priority: tool.isHighPriority ? 0.95 : 0.85,
  }))

  return [...staticPages, ...categoryPages, ...toolPages, ...blogPages]
}
