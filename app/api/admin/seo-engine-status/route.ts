/**
 * GET /api/admin/seo-engine-status
 *
 * Returns the last N SEO engine run reports from Supabase.
 * Used by the admin panel to show SEO health.
 *
 * POST /api/admin/seo-engine-status — triggers a manual SEO engine run
 *   Body: { mode: 'full' | 'blog' | 'index' | 'analyze' }
 */

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { runSEOEngine } from '@/lib/seo-engine'

export const dynamic = 'force-dynamic'
export const maxDuration = 10

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  return (
    req.headers.get('authorization') === `Bearer ${secret}` ||
    req.nextUrl.searchParams.get('secret') === secret
  )
}

// GET — return recent SEO engine logs
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    const limit = parseInt(req.nextUrl.searchParams.get('limit') || '10')

    const { data: logs, error } = await supabase
      .from('seo_engine_logs')
      .select('*')
      .order('run_date', { ascending: false })
      .limit(limit)

    if (error) {
      // Table doesn't exist yet — return helpful message
      if (error.code === '42P01') {
        return NextResponse.json({
          success: false,
          message: 'seo_engine_logs table not created yet. Run the SQL migration in supabase/migrations/20260729_seo_engine_logs.sql',
          logs: [],
        })
      }
      throw error
    }

    // Summary stats
    const totalRuns = logs?.length || 0
    const totalBlogsGenerated = logs?.filter(l => l.blog_generated).length || 0
    const totalUrlsIndexed = logs?.reduce((s, l) => s + (l.urls_indexed || 0), 0) || 0
    const totalFixesApplied = logs?.reduce((s, l) => s + (l.fixes_applied || 0), 0) || 0
    const lastRun = logs?.[0]?.run_date || null
    const gscConnected = logs?.some(l => l.gsc_available) || false

    return NextResponse.json({
      success: true,
      stats: {
        total_runs: totalRuns,
        blogs_generated: totalBlogsGenerated,
        urls_indexed: totalUrlsIndexed,
        fixes_applied: totalFixesApplied,
        last_run: lastRun,
        gsc_connected: gscConnected,
      },
      logs: logs || [],
    })

  } catch (err) {
    return NextResponse.json({
      success: false,
      error: err instanceof Error ? err.message : String(err),
    }, { status: 500 })
  }
}

// POST — trigger a manual SEO engine run
export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json().catch(() => ({})) as { mode?: string }
  const mode = body.mode || 'full'

  const options = {
    generateBlog: mode === 'full' || mode === 'blog',
    applyFixes: mode === 'full' || mode === 'analyze',
    indexUrls: mode === 'full' || mode === 'blog' || mode === 'index',
    daysBack: 28,
  }

  try {
    const result = await runSEOEngine(options)
    return NextResponse.json({ success: true, mode, result })
  } catch (err) {
    return NextResponse.json({
      success: false,
      error: err instanceof Error ? err.message : String(err),
    }, { status: 500 })
  }
}
