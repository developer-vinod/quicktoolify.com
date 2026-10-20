/**
 * POST /api/admin/db-cleanup   — explicit manual/programmatic cleanup
 * GET  /api/admin/db-cleanup   — read-only table counts (manual inspection)
 *                                OR cleanup when called by Vercel Cron
 *                                (detected via x-vercel-cron-schedule header)
 *
 * Monthly Supabase storage cleanup.
 * Calls the run_monthly_cleanup() SQL function.
 * Falls back to direct DELETEs if the function doesn't exist yet.
 *
 * Triggered by:
 *  - Vercel cron: 1st of every month at 2 AM UTC (vercel.json schedule "0 2 1 * *").
 *    Vercel Cron always sends GET; the GET handler detects the cron via the
 *    x-vercel-cron-schedule header and delegates to the POST cleanup logic.
 *  - Manual: POST /api/admin/db-cleanup with Authorization: Bearer $CRON_SECRET
 *
 * Auth: Authorization: Bearer header ONLY (no query-string secrets).
 */

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers'

export const dynamic = 'force-dynamic'
export const maxDuration = 60



export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const startTime = Date.now()

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const results: Record<string, number> = {}
  let totalDeleted = 0

  try {
    // Try calling the SQL function first (fastest)
    const { data: fnResult, error: fnError } = await supabase
      .rpc('run_monthly_cleanup')

    if (!fnError && fnResult) {
      return NextResponse.json({
        success: true,
        method: 'sql_function',
        duration_ms: Date.now() - startTime,
        result: fnResult,
      })
    }

    // Fallback: direct DELETEs if function not created yet
    console.warn('[DBCleanup] SQL function failed, using direct DELETEs:', fnError?.message)

    // traffic_logs: keep 90 days
    const nintyDaysAgo = new Date(Date.now() - 90 * 86400000).toISOString()
    const { count: tc } = await supabase
      .from('traffic_logs')
      .delete({ count: 'exact' })
      .lt('created_at', nintyDaysAgo)
    results.traffic_logs = tc || 0
    totalDeleted += results.traffic_logs

    // trending_queries: keep 30 days
    const thirtyDaysAgo = new Date(Date.now() - 30 * 86400000).toISOString()
    const { count: tqc } = await supabase
      .from('trending_queries')
      .delete({ count: 'exact' })
      .lt('created_at', thirtyDaysAgo)
    results.trending_queries = tqc || 0
    totalDeleted += results.trending_queries

    // optimization_tasks: completed/failed older than 30 days
    const { count: otc } = await supabase
      .from('optimization_tasks')
      .delete({ count: 'exact' })
      .in('status', ['completed', 'failed'])
      .lt('created_at', thirtyDaysAgo)
    results.optimization_tasks = otc || 0
    totalDeleted += results.optimization_tasks

    // seo_optimized_pages: older than 60 days
    const sixtyDaysAgo = new Date(Date.now() - 60 * 86400000).toISOString()
    const { count: spc } = await supabase
      .from('seo_optimized_pages')
      .delete({ count: 'exact' })
      .lt('created_at', sixtyDaysAgo)
    results.seo_optimized_pages = spc || 0
    totalDeleted += results.seo_optimized_pages

    // seo_engine_logs: older than 90 days
    const { count: slc } = await supabase
      .from('seo_engine_logs')
      .delete({ count: 'exact' })
      .lt('created_at', nintyDaysAgo)
    results.seo_engine_logs = slc || 0
    totalDeleted += results.seo_engine_logs

    // not_found_logs: count=1 bots older than 30 days
    const { count: nfc } = await supabase
      .from('not_found_logs')
      .delete({ count: 'exact' })
      .eq('count', 1)
      .lt('created_at', thirtyDaysAgo)
    results.not_found_logs = nfc || 0
    totalDeleted += results.not_found_logs

    return NextResponse.json({
      success: true,
      method: 'direct_delete',
      duration_ms: Date.now() - startTime,
      total_deleted: totalDeleted,
      by_table: results,
      retention_policy: {
        traffic_logs: '90 days',
        trending_queries: '30 days',
        optimization_tasks: '30 days (completed/failed only)',
        seo_optimized_pages: '60 days',
        seo_engine_logs: '90 days',
        not_found_logs: '30 days (count=1 only)',
        blog_posts: 'NEVER deleted (permanent)',
      },
    })

  } catch (err) {
    return NextResponse.json({
      success: false,
      error: err instanceof Error ? err.message : String(err),
      duration_ms: Date.now() - startTime,
    }, { status: 500 })
  }
}

// GET — dual-purpose handler.
// Vercel Cron always sends GET (vercel.json has no method field) plus the
// headers `user-agent: vercel-cron/1.0` and `x-vercel-cron-schedule`.
//   • Cron call (x-vercel-cron-schedule present) → runs monthly cleanup.
//   • Manual call (no cron header, Bearer authed) → read-only table counts.
// This avoids accidental destructive GETs from manual callers while still
// letting the Vercel cron trigger cleanup. For an explicit manual cleanup,
// call POST /api/admin/db-cleanup.
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const isCronInvocation = !!req.headers.get('x-vercel-cron-schedule')
  if (isCronInvocation) {
    // Triggered by Vercel Cron — run the monthly cleanup via the POST handler.
    return POST(req)
  }

  // Manual call — return read-only table counts (safe, non-destructive).
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const tables = [
    'blog_posts', 'traffic_logs', 'not_found_logs',
    'seo_optimized_pages', 'optimization_tasks',
    'seo_engine_logs', 'trending_queries',
  ]

  const counts: Record<string, number> = {}

  for (const table of tables) {
    try {
      const { count } = await supabase
        .from(table)
        .select('*', { count: 'exact', head: true })
      counts[table] = count || 0
    } catch {
      counts[table] = -1
    }
  }

  const totalRows = Object.values(counts).filter(v => v > 0).reduce((a, b) => a + b, 0)

  return NextResponse.json({
    success: true,
    table_counts: counts,
    total_rows: totalRows,
    retention_policy: {
      traffic_logs: '90 days — biggest growth risk',
      trending_queries: '30 days — refreshed daily',
      optimization_tasks: '30 days (completed/failed)',
      seo_optimized_pages: '60 days',
      seo_engine_logs: '90 days (1 row/day)',
      not_found_logs: '30 days for count=1 bots',
      blog_posts: '♾️ PERMANENT — never deleted',
    },
    hint: 'To trigger cleanup manually, use POST /api/admin/db-cleanup. Vercel cron triggers cleanup automatically via GET (x-vercel-cron-schedule header).',
  })
}
