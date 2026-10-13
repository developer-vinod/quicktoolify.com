/**
 * POST /api/admin/auto-index  — submit URLs to Google + IndexNow
 * GET  /api/admin/auto-index?mode=generate — trigger blog generation (fire-and-forget)
 * GET  /api/admin/auto-index?mode=index-recent — index last 7 days blog posts
 */
import { NextRequest, NextResponse } from 'next/server'
import { submitUrlsToAllEngines, getAllSiteUrls } from '@/lib/auto-indexer'

export const dynamic = 'force-dynamic'

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  if (req.headers.get('authorization') === `Bearer ${secret}`) return true
  if (req.nextUrl.searchParams.get('secret') === secret) return true
  return false
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const startTime = Date.now()

  try {
    const body = await req.json().catch(() => ({})) as { urls?: string[] }

    let urls: string[]

    if (body.urls && Array.isArray(body.urls) && body.urls.length > 0) {
      urls = body.urls
    } else {
      urls = await getAllSiteUrls()
    }

    if (urls.length === 0) {
      return NextResponse.json({ success: false, error: 'No URLs found' }, { status: 400 })
    }

    const result = await submitUrlsToAllEngines(urls)

    return NextResponse.json({
      success: true,
      duration: `${((Date.now() - startTime) / 1000).toFixed(1)}s`,
      totalUrls: result.totalUrls,
      engines: result.results,
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ success: false, error: msg, duration: `${((Date.now() - startTime) / 1000).toFixed(1)}s` }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const startTime = Date.now()
  const mode = req.nextUrl.searchParams.get('mode') || 'index-recent'

  // ── MODE: generate — Fire-and-forget blog generation ────────────────────
  // Vercel Free plan has 10s limit — we cannot await full blog generation
  // Solution: kick off blog-cron in background, return 202 immediately
  if (mode === 'generate') {
    const secret = process.env.CRON_SECRET
    const SITE = 'https://www.quicktoolify.com'

    if (!secret) {
      return NextResponse.json({ success: false, error: 'CRON_SECRET not configured' }, { status: 500 })
    }

    // Fire blog-cron in background — does not block response
    fetch(`${SITE}/api/blog-cron`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${secret}` },
      // No signal/timeout — let it run as long as needed server-side
    }).catch(e => {
      // Expected to abort from our side — server continues processing
      console.log('[AutoIndex] Blog generation fired (background):', String(e).slice(0, 100))
    })

    return NextResponse.json({
      success: true,
      mode: 'generate',
      message: 'Blog generation triggered. New post will appear in /blog within 30-60 seconds.',
      triggered_at: new Date().toISOString(),
      duration_ms: Date.now() - startTime,
    })
  }

  // ── MODE: index-recent — Index last 7 days blog posts ───────────────────
  try {
    const { createClient } = await import('@supabase/supabase-js')
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    const { data } = await supabase
      .from('blog_posts')
      .select('slug')
      .eq('status', 'published')
      .gte('created_at', sevenDaysAgo)

    const urls = (data || []).map(p => `https://www.quicktoolify.com/blog/${p.slug}`)

    if (urls.length === 0) {
      return NextResponse.json({ success: true, message: 'No new posts in last 7 days', urls: [] })
    }

    const result = await submitUrlsToAllEngines(urls)

    return NextResponse.json({
      success: true,
      mode: 'index-recent',
      duration: `${((Date.now() - startTime) / 1000).toFixed(1)}s`,
      totalUrls: result.totalUrls,
      engines: result.results,
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ success: false, error: msg }, { status: 500 })
  }
}
