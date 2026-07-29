/**
 * GET /api/cron/reindex-blogs
 *
 * One-time or scheduled resubmit of ALL published blog posts to search engines.
 * Use this when blogs are not indexed despite being published.
 *
 * Query params:
 *   ?secret=CRON_SECRET  — required auth
 *   ?force=true          — resubmit even if already marked indexed (default: false)
 *   ?limit=100           — max URLs per run (default: 200, Google quota = 200/day)
 *
 * Run manually:
 *   https://www.quicktoolify.com/api/cron/reindex-blogs?secret=YOUR_SECRET&force=true
 */

import { NextRequest, NextResponse } from 'next/server'
import { submitToIndexNow, submitToGoogle } from '@/lib/auto-indexer'
import { createClient } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

const SITE = 'https://www.quicktoolify.com'

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  return (
    req.headers.get('authorization') === `Bearer ${secret}` ||
    req.nextUrl.searchParams.get('secret') === secret
  )
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const startTime = Date.now()
  const force = req.nextUrl.searchParams.get('force') === 'true'
  const limit = Math.min(parseInt(req.nextUrl.searchParams.get('limit') || '200'), 200)

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  // Fetch all published blogs
  const { data: posts, error } = await supabase
    .from('blog_posts')
    .select('id, slug, title, indexed_at, created_at')
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(500)

  if (error) {
    return NextResponse.json({
      success: false,
      error: `Supabase: ${error.message}`,
    }, { status: 500 })
  }

  if (!posts || posts.length === 0) {
    return NextResponse.json({
      success: true,
      message: 'No published blog posts found in Supabase',
      total_in_db: 0,
    })
  }

  // Filter: if not force, only submit un-indexed posts
  const toSubmit = force
    ? posts
    : posts.filter((p: Record<string, unknown>) => !p.indexed_at)

  const batch = toSubmit.slice(0, limit)

  if (batch.length === 0) {
    return NextResponse.json({
      success: true,
      message: `All ${posts.length} blogs already marked as indexed. Use ?force=true to resubmit.`,
      total_in_db: posts.length,
      already_indexed: posts.length,
      suggestion: `Run: /api/cron/reindex-blogs?secret=YOUR_SECRET&force=true`,
    })
  }

  const urls = batch.map((p: Record<string, unknown>) => `${SITE}/blog/${p.slug}`)
  console.log(`[ReindexBlogs] Submitting ${urls.length} blog URLs...`)

  // Submit to IndexNow (Bing/Yandex/Seznam) — no daily quota
  const indexNowResults = await submitToIndexNow(urls).catch((err: Error) => [
    { success: false, engine: 'IndexNow', submitted: 0, error: err.message },
  ])

  // Submit to Google Indexing API — 200/day quota
  const googleBatch = urls.slice(0, 200)
  const googleResult = await submitToGoogle(googleBatch).catch((err: Error) => ({
    success: false,
    engine: 'Google Indexing API',
    submitted: 0,
    failed: googleBatch.length,
    errors: [err.message],
  }))

  // Mark indexed_at in Supabase for successful submissions
  let markedCount = 0
  const anySuccess = indexNowResults.some((r: { success: boolean }) => r.success) || googleResult.success
  if (anySuccess) {
    const now = new Date().toISOString()
    const ids = batch.map((p: Record<string, unknown>) => p.id)
    for (let i = 0; i < ids.length; i += 50) {
      const chunk = ids.slice(i, i + 50)
      const { error: upErr } = await supabase
        .from('blog_posts')
        .update({ indexed_at: now })
        .in('id', chunk)
      if (!upErr) markedCount += chunk.length
    }
  }

  // Remaining count
  const remaining = toSubmit.length - batch.length

  return NextResponse.json({
    success: true,
    duration_ms: Date.now() - startTime,
    total_in_db: posts.length,
    submitted_this_run: batch.length,
    remaining_for_next_run: remaining,
    indexed_at_marked: markedCount,
    next_run_hint: remaining > 0
      ? `Run again tomorrow — ${remaining} posts remaining (Google 200/day limit)`
      : 'All posts submitted!',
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
        quota_note: '200 URLs/day limit. Run again tomorrow if > 200 blogs.',
        errors: (googleResult.errors || []).slice(0, 5),
      },
    },
    urls_sample: urls.slice(0, 10),
    timestamp: new Date().toISOString(),
  })
}
