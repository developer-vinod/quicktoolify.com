/**
 * GET /api/cron/index-all
 *
 * Vercel Cron job — runs daily to submit ALL site URLs to search engines.
 * Auth: Vercel sends CRON_SECRET automatically as Authorization header in production.
 *       Also accepts ?secret=CRON_SECRET query param for manual triggers.
 *
 * Submits to:
 *   - IndexNow → Bing + Yandex + Seznam (batch, instant)
 *   - Google Indexing API → up to 200 URLs/day (prioritises new/unindexed)
 *
 * Schedule: daily at 06:00 UTC (see vercel.json)
 */

import { NextRequest, NextResponse } from 'next/server'
import { submitUrlsToAllEngines, getAllSiteUrls } from '@/lib/auto-indexer'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  // Vercel Cron sends Authorization: Bearer <CRON_SECRET> automatically
  const authHeader = req.headers.get('authorization')
  if (authHeader === `Bearer ${secret}`) return true
  // Manual trigger via query param
  if (req.nextUrl.searchParams.get('secret') === secret) return true
  return false
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const startTime = Date.now()
  const mode = req.nextUrl.searchParams.get('mode') || 'all' // 'all' | 'blogs' | 'tools'

  try {
    let urls: string[] = []

    if (mode === 'blogs') {
      // Only blog posts (fast, for high-frequency runs)
      urls = await getBlogUrls()
    } else if (mode === 'tools') {
      // Only tool + category pages
      urls = await getToolUrls()
    } else {
      // All URLs from sitemap + Supabase blogs
      urls = await getAllSiteUrls()
    }

    if (urls.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'No URLs found',
        duration_ms: Date.now() - startTime,
      })
    }

    const result = await submitUrlsToAllEngines(urls)

    return NextResponse.json({
      success: true,
      mode,
      duration_ms: Date.now() - startTime,
      totalUrls: result.totalUrls,
      engines: result.results,
      timestamp: new Date().toISOString(),
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[CronIndexAll] Error:', message)
    return NextResponse.json({
      success: false,
      error: message,
      duration_ms: Date.now() - startTime,
    }, { status: 500 })
  }
}

// ── Helpers ──────────────────────────────────────────────────────────────────

async function getBlogUrls(): Promise<string[]> {
  const SITE = 'https://www.quicktoolify.com'
  try {
    const { createClient } = await import('@supabase/supabase-js')
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
    const { data } = await supabase
      .from('blog_posts')
      .select('slug')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(500)

    return (data || []).map(p => `${SITE}/blog/${p.slug}`)
  } catch (err) {
    console.error('[CronIndexAll] Supabase blog fetch failed:', err)
    return []
  }
}

async function getToolUrls(): Promise<string[]> {
  const SITE = 'https://www.quicktoolify.com'
  try {
    const res = await fetch(`${SITE}/sitemap.xml`, { cache: 'no-store' })
    const xml = await res.text()
    const matches = [...xml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)]
    return matches
      .map(m => m[1].trim())
      .filter(url => url.includes('/tools/') || url.includes('/category/'))
  } catch (err) {
    console.error('[CronIndexAll] Sitemap fetch failed:', err)
    return []
  }
}
