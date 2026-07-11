/**
 * GET /api/admin/index-blogs
 * 
 * Submits all unindexed blog posts to:
 *   - IndexNow (Bing + Yandex + Seznam — one call)
 *   - Google Indexing API (200/day quota)
 * 
 * Then marks them as indexed in Supabase (indexed_at = now).
 * 
 * Usage:
 *   curl https://www.quicktoolify.com/api/admin/index-blogs \
 *     -H "Authorization: Bearer quicktoolify2024autoindex"
 * 
 * Safe to run multiple times — skips already-indexed posts.
 */

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { submitToIndexNow, submitToGoogle } from '@/lib/auto-indexer'

const SITE = 'https://www.quicktoolify.com'

function isAuthorized(req: NextRequest): boolean {
  const auth = req.headers.get('authorization')
  const secret = process.env.CRON_SECRET
  const query = req.nextUrl.searchParams.get('secret')
  if (!secret) return false
  return auth === `Bearer ${secret}` || query === secret
}

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const startTime = Date.now()
  const forceAll = req.nextUrl.searchParams.get('force') === 'true'

  const supabase = getSupabase()

  // 1. Fetch unindexed blog posts
  let query = supabase
    .from('blog_posts')
    .select('id, slug, title')
    .eq('status', 'published')
    .order('publish_date', { ascending: false })
    .limit(200)

  if (!forceAll) {
    query = query.is('indexed_at', null)
  }

  const { data: posts, error } = await query

  if (error) {
    return NextResponse.json({ error: `Supabase error: ${error.message}` }, { status: 500 })
  }

  if (!posts || posts.length === 0) {
    return NextResponse.json({
      success: true,
      message: '✅ All blogs already indexed! Use ?force=true to resubmit all.',
      indexed: 0,
      duration_ms: Date.now() - startTime,
    })
  }

  // 2. Build URLs
  const urls = posts.map((p: { slug: string }) => `${SITE}/blog/${p.slug}`)
  console.log(`[IndexBlogs] Submitting ${urls.length} URLs...`)

  // 3. Submit to IndexNow (Bing/Yandex) — batch, very fast
  const indexNowResults = await submitToIndexNow(urls).catch(err => [{
    success: false, engine: 'IndexNow', submitted: 0,
    error: err instanceof Error ? err.message : String(err)
  }])

  // 4. Submit to Google Indexing API — 200/day limit, submit in batches
  // Split into chunks of 50 to stay safe within daily quota
  const googleBatch = urls.slice(0, 50) // First 50 today, rest tomorrow via cron
  const googleResult = await submitToGoogle(googleBatch).catch(err => ({
    success: false, engine: 'Google Indexing API',
    submitted: 0, failed: googleBatch.length,
    errors: [err instanceof Error ? err.message : String(err)]
  }))

  // 5. Mark as indexed in Supabase
  const now = new Date().toISOString()
  let markedCount = 0

  // Mark all IndexNow-submitted as indexed (IndexNow covers Bing/Yandex)
  if (indexNowResults.some(r => r.success)) {
    const ids = posts.map((p: { id: string }) => p.id)
    // Batch update in chunks of 20
    for (let i = 0; i < ids.length; i += 20) {
      const chunk = ids.slice(i, i + 20)
      const { error: updateErr } = await supabase
        .from('blog_posts')
        .update({ indexed_at: now })
        .in('id', chunk)
      if (!updateErr) markedCount += chunk.length
    }
  }

  const duration = Date.now() - startTime

  return NextResponse.json({
    success: true,
    duration_ms: duration,
    total_submitted: urls.length,
    indexed_at_marked: markedCount,
    engines: {
      indexnow: indexNowResults.map(r => ({
        engine: r.engine,
        success: r.success,
        submitted: r.submitted,
        error: r.error,
      })),
      google: {
        engine: googleResult.engine,
        success: googleResult.success,
        submitted: googleResult.submitted,
        failed: googleResult.failed,
        note: urls.length > 50
          ? `Only first 50 submitted to Google (200/day quota). Run again tomorrow for remaining ${urls.length - 50}.`
          : 'All submitted to Google',
        errors: googleResult.errors?.slice(0, 3),
      },
    },
    posts_submitted: posts.map((p: { title: string; slug: string }) => ({
      title: p.title,
      url: `${SITE}/blog/${p.slug}`,
    })),
  })
}
