/**
 * POST /api/admin/auto-index
 * Submits ALL site URLs (tools + blog + pages) to Google & IndexNow
 * 
 * Usage:
 *   curl -X POST https://www.quicktoolify.com/api/admin/auto-index \
 *     -H "Authorization: Bearer <CRON_SECRET>"
 * 
 * Optional body: { "urls": ["https://..."] }  — to index specific URLs only
 */

import { NextRequest, NextResponse } from 'next/server'
import { submitUrlsToAllEngines, getAllSiteUrls } from '@/lib/auto-indexer'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  // Authorization header (Vercel cron + curl)
  if (req.headers.get('authorization') === `Bearer ${secret}`) return true
  // Query param (admin panel manual trigger)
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
      // Index specific URLs provided in body
      urls = body.urls
      console.log(`[AutoIndex] Indexing ${urls.length} specific URLs...`)
    } else {
      // Index ALL site URLs from sitemap + Supabase blog
      console.log('[AutoIndex] Fetching all site URLs...')
      urls = await getAllSiteUrls()
    }

    if (urls.length === 0) {
      return NextResponse.json({ success: false, error: 'No URLs found to index' }, { status: 400 })
    }

    const result = await submitUrlsToAllEngines(urls)

    return NextResponse.json({
      success: true,
      duration: `${((Date.now() - startTime) / 1000).toFixed(1)}s`,
      totalUrls: result.totalUrls,
      engines: result.results,
    })
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      error: err.message,
      duration: `${((Date.now() - startTime) / 1000).toFixed(1)}s`,
    }, { status: 500 })
  }
}

// GET — index recent blog posts OR generate new blog post
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const startTime = Date.now()
  const mode = req.nextUrl.searchParams.get('mode') || 'index-recent'

  // ── MODE: generate — generate + publish + index a new blog post ──────────
  if (mode === 'generate') {
    try {
      const { generateAndSave } = await import('@/lib/blog-generator')
      const { publishToAll } = await import('@/lib/blog-publisher')
      const { submitToIndexNow } = await import('@/lib/auto-indexer')

      // 1. Generate blog post
      const result = await generateAndSave()
      if (!result.success || !result.post) {
        return NextResponse.json({ success: false, error: result.error || 'Generation failed', duration_ms: Date.now() - startTime }, { status: 500 })
      }
      const post = result.post

      // 2. Publish to all platforms
      let publishResults: Array<{ platform: string; success: boolean; url?: string; error?: string }> = []
      try { publishResults = await publishToAll(post) } catch (e) { console.error('[Generate] publish failed:', e) }

      // 3. IndexNow
      const SITE = 'https://www.quicktoolify.com'
      try { await submitToIndexNow([`${SITE}/blog/${post.slug}`]) } catch (e) { console.error('[Generate] IndexNow failed:', e) }

      // 4. Save cross-post logs
      try {
        const { createClient } = await import('@supabase/supabase-js')
        const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
        const rows = publishResults.filter(r => r.success && r.url).map(r => ({
          blog_slug: post.slug, platform: r.platform.toLowerCase().replace(/[^a-z0-9]/g,''), success: r.success, url: r.url || null, error: r.error || null,
        }))
        if (rows.length > 0) await sb.from('cross_post_logs').insert(rows)
      } catch (e) { console.error('[Generate] save cross_post_logs failed:', e) }

      const successCount = publishResults.filter(r => r.success).length
      return NextResponse.json({
        success: true,
        duration_ms: Date.now() - startTime,
        post: { title: post.title, slug: post.slug, url: `${SITE}/blog/${post.slug}` },
        publish: { success: successCount, failed: publishResults.length - successCount, total: publishResults.length },
      })
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err)
      console.error('[Generate] Error:', msg)
      return NextResponse.json({ success: false, error: msg, duration_ms: Date.now() - startTime }, { status: 500 })
    }
  }

  // ── MODE: index-recent (default) — index last 7 days blogs ──────────────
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
      duration: `${((Date.now() - startTime) / 1000).toFixed(1)}s`,
      totalUrls: result.totalUrls,
      engines: result.results,
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ success: false, error: msg }, { status: 500 })
  }
}
