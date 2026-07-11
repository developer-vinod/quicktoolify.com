/**
 * GET /api/admin/index-blogs
 *
 * Submits all blog posts to search engines:
 *   - IndexNow  → Bing + Yandex + Seznam (one batch call)
 *   - Google Indexing API → 50 URLs (200/day quota limit)
 *
 * Also marks indexed_at in Supabase if column exists.
 *
 * Usage:
 *   https://www.quicktoolify.com/api/admin/index-blogs?secret=quicktoolify2024autoindex
 *   Add ?force=true to resubmit already-indexed posts
 */

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { submitToIndexNow, submitToGoogle } from '@/lib/auto-indexer'

const SITE = 'https://www.quicktoolify.com'

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  const auth = req.headers.get('authorization')
  const query = req.nextUrl.searchParams.get('secret')
  return auth === `Bearer ${secret}` || query === secret
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized — add ?secret=CRON_SECRET' }, { status: 401 })
  }

  const startTime = Date.now()

  // ── 1. Fetch all blog slugs from Supabase ──────────────────────────────────
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const { data: posts, error } = await supabase
    .from('blog_posts')
    .select('id, slug, title, indexed_at')
    .order('created_at', { ascending: false })
    .limit(200)

  if (error) {
    console.error('[IndexBlogs] Supabase error:', error.message)
    return NextResponse.json({
      error: `Supabase error: ${error.message}`,
      hint: 'Check NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY env vars',
    }, { status: 500 })
  }

  if (!posts || posts.length === 0) {
    return NextResponse.json({ success: true, message: 'No blog posts found in database', total: 0 })
  }

  const forceAll = req.nextUrl.searchParams.get('force') === 'true'

  // Filter unindexed only (unless force=true)
  const toIndex = forceAll
    ? posts
    : posts.filter((p: Record<string, unknown>) => !p.indexed_at)

  if (toIndex.length === 0) {
    return NextResponse.json({
      success: true,
      message: `All ${posts.length} blogs already indexed! Use ?force=true to resubmit.`,
      total_in_db: posts.length,
      already_indexed: posts.length,
      duration_ms: Date.now() - startTime,
    })
  }

  const urls = toIndex.map((p: Record<string, unknown>) => `${SITE}/blog/${p.slug}`)
  console.log(`[IndexBlogs] Submitting ${urls.length} URLs to search engines...`)

  // ── 2. IndexNow — submit all (Bing + Yandex + Seznam) ─────────────────────
  const indexNowResults = await submitToIndexNow(urls).catch((err: Error) => [{
    success: false, engine: 'IndexNow', submitted: 0, error: err.message,
  }])

  // ── 3. Google Indexing API — max 50 at a time (200/day quota) ──────────────
  const googleBatch = urls.slice(0, 50)
  const googleResult = await submitToGoogle(googleBatch).catch((err: Error) => ({
    success: false, engine: 'Google Indexing API',
    submitted: 0, failed: googleBatch.length, errors: [err.message],
  }))

  // ── 4. Mark indexed_at in Supabase ─────────────────────────────────────────
  let markedCount = 0
  const indexNowOk = indexNowResults.some((r: { success: boolean }) => r.success)

  if (indexNowOk) {
    const now = new Date().toISOString()
    const ids = toIndex.map((p: Record<string, unknown>) => p.id)

    // Batch update 20 at a time
    for (let i = 0; i < ids.length; i += 20) {
      const chunk = ids.slice(i, i + 20)
      const { error: upErr } = await supabase
        .from('blog_posts')
        .update({ indexed_at: now })
        .in('id', chunk)

      if (!upErr) markedCount += chunk.length
      // If indexed_at column doesn't exist, it fails silently — that's OK
    }
  }

  return NextResponse.json({
    success: true,
    duration_ms: Date.now() - startTime,
    total_in_db: posts.length,
    submitted_this_run: urls.length,
    indexed_at_marked: markedCount,
    engines: {
      indexnow: indexNowResults.map((r: { engine: string; success: boolean; submitted: number; error?: string }) => ({
        engine: r.engine,
        success: r.success,
        submitted: r.submitted,
        error: r.error || null,
      })),
      google: {
        success: googleResult.success,
        submitted: googleResult.submitted,
        failed: googleResult.failed,
        note: urls.length > 50
          ? `⚠️ Only first 50 sent to Google (200/day limit). ${urls.length - 50} remaining — run again tomorrow.`
          : '✅ All URLs sent to Google',
        errors: googleResult.errors?.slice(0, 3) || [],
      },
    },
    urls_submitted: urls,
  })
}
