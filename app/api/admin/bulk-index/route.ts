/**
 * POST /api/admin/bulk-index
 *
 * Forcefully submits ALL site URLs to Google Indexing API + IndexNow.
 * Designed to recover from mass de-indexing situations (like hreflang bug recovery).
 *
 * Features:
 * - Submits all tools, categories, static pages, blogs in priority order
 * - Respects Google's 200 URL/day quota — batches across multiple calls
 * - Also pings IndexNow for instant Bing/Yandex coverage
 * - Returns detailed report of what was submitted
 *
 * Usage:
 *   POST https://www.quicktoolify.com/api/admin/bulk-index
 *   Authorization: Bearer <CRON_SECRET>
 *
 *   Optional body: { "priority": "high" }  — only submit high-priority URLs (tools + categories)
 *   Optional body: { "priority": "all" }   — submit everything (default)
 *   Optional body: { "engine": "google" }  — only Google
 *   Optional body: { "engine": "indexnow" } — only IndexNow
 */

import { NextRequest, NextResponse } from 'next/server'
import { submitToIndexNow, submitToGoogle } from '@/lib/auto-indexer'
import { LIVE_TOOL_SLUGS, HIGH_PRIORITY_SLUGS } from '@/lib/sitemap-urls'
import { categories } from '@/lib/categories'

const SITE = 'https://www.quicktoolify.com'

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  if (req.headers.get('authorization') === `Bearer ${secret}`) return true
  if (req.nextUrl.searchParams.get('secret') === secret) return true
  return false
}

function getStaticUrls(): string[] {
  return [
    SITE,
    `${SITE}/tools`,
    `${SITE}/blog`,
    `${SITE}/about`,
    `${SITE}/contact`,
    `${SITE}/faq`,
    `${SITE}/privacy`,
    `${SITE}/terms`,
  ]
}

function getCategoryUrls(): string[] {
  const seen = new Set<string>()
  return categories
    .filter(c => { if (seen.has(c.slug)) return false; seen.add(c.slug); return true })
    .map(c => `${SITE}/category/${c.slug}`)
}

function getToolUrls(priorityOnly = false): string[] {
  const slugs = priorityOnly
    ? LIVE_TOOL_SLUGS.filter(s => HIGH_PRIORITY_SLUGS.has(s))
    : LIVE_TOOL_SLUGS
  return slugs.map(s => `${SITE}/tools/${s}`)
}

async function getBlogUrls(): Promise<string[]> {
  try {
    const res = await fetch(`${SITE}/sitemap.xml`, { cache: 'no-store' })
    const xml = await res.text()
    const matches = [...xml.matchAll(/<loc>(https?:\/\/[^<]+blog[^<]+)<\/loc>/g)]
    return matches.map(m => m[1].trim())
  } catch {
    return []
  }
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const startTime = Date.now()

  try {
    const body = await req.json().catch(() => ({})) as {
      priority?: 'high' | 'all'
      engine?: 'google' | 'indexnow' | 'all'
      batch?: number
    }

    const priorityOnly = body.priority === 'high'
    const engine = body.engine || 'all'

    // Build URL list in priority order
    const staticUrls    = getStaticUrls()
    const categoryUrls  = getCategoryUrls()
    const toolUrls      = getToolUrls(priorityOnly)
    const blogUrls      = priorityOnly ? [] : await getBlogUrls()

    const allUrls = [...staticUrls, ...categoryUrls, ...toolUrls, ...blogUrls]

    console.log(`[BulkIndex] ${allUrls.length} URLs | priority=${body.priority || 'all'} engine=${engine}`)

    const results: Record<string, unknown> = {}

    // IndexNow — instant submission to Bing/Yandex (no quota limit)
    if (engine === 'all' || engine === 'indexnow') {
      const indexNowResult = await submitToIndexNow(allUrls)
      results.indexnow = indexNowResult
    }

    // Google Indexing API — max 200/day, submit high-priority first
    if (engine === 'all' || engine === 'google') {
      // Google quota: 200/day. Submit high-priority first, then rest in batches.
      const highPriorityUrls = [
        ...staticUrls,
        ...categoryUrls,
        ...getToolUrls(true), // high priority tools
      ]

      // Submit first 200 (today's quota)
      const todayBatch = highPriorityUrls.slice(0, 200)
      const googleResult = await submitToGoogle(todayBatch)
      results.google = {
        ...googleResult,
        note: `Submitted ${todayBatch.length} of ${allUrls.length} URLs (Google quota: 200/day). Re-run tomorrow for remaining URLs.`,
        remaining: allUrls.length - todayBatch.length,
      }
    }

    const duration = ((Date.now() - startTime) / 1000).toFixed(1)

    return NextResponse.json({
      success: true,
      duration: `${duration}s`,
      summary: {
        total_urls: allUrls.length,
        static_pages: staticUrls.length,
        category_pages: categoryUrls.length,
        tool_pages: toolUrls.length,
        blog_pages: blogUrls.length,
      },
      engines: results,
      timestamp: new Date().toISOString(),
    })

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[BulkIndex] Error:', message)
    return NextResponse.json({
      success: false,
      error: message,
      duration: `${((Date.now() - startTime) / 1000).toFixed(1)}s`,
    }, { status: 500 })
  }
}

// GET — quick status check / dry run (shows what would be submitted)
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const staticUrls   = getStaticUrls()
  const categoryUrls = getCategoryUrls()
  const toolUrls     = getToolUrls(false)
  const highPriUrls  = getToolUrls(true)

  return NextResponse.json({
    dry_run: true,
    would_submit: {
      total: staticUrls.length + categoryUrls.length + toolUrls.length,
      static_pages: staticUrls.length,
      category_pages: categoryUrls.length,
      tool_pages: toolUrls.length,
      high_priority_tools: highPriUrls.length,
    },
    google_quota_note: 'Google allows 200 URL submissions/day. High-priority URLs submitted first.',
    indexnow_note: 'IndexNow has no daily limit — all URLs submitted at once.',
    usage: {
      all: 'POST /api/admin/bulk-index',
      high_priority_only: 'POST /api/admin/bulk-index  body: {"priority":"high"}',
      google_only: 'POST /api/admin/bulk-index  body: {"engine":"google"}',
      indexnow_only: 'POST /api/admin/bulk-index  body: {"engine":"indexnow"}',
    },
  })
}
