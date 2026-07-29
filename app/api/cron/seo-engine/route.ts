/**
 * GET /api/cron/seo-engine
 *
 * Master Autonomous SEO Engine — runs daily via Vercel cron.
 * Also callable manually: GET /api/cron/seo-engine?secret=...&mode=...
 *
 * Modes:
 *   ?mode=full      — Full run: GSC analysis + AI fixes + blog + index (default)
 *   ?mode=blog      — Blog generation + index only
 *   ?mode=index     — Index URLs only (no blog, no fixes)
 *   ?mode=analyze   — Analysis + fixes only (no blog generation)
 *
 * Vercel cron schedule: daily at 3 AM UTC (8:30 AM IST)
 * Manual: https://www.quicktoolify.com/api/cron/seo-engine?secret=YOUR_CRON_SECRET
 */

import { NextRequest, NextResponse } from 'next/server'
import { runSEOEngine } from '@/lib/seo-engine'

export const dynamic = 'force-dynamic'
// 10s max — Vercel Free plan limit.
// The actual work (blog gen, GSC calls etc.) is handled by lib/seo-engine.ts
// which is called synchronously. For Free plan, tasks must complete within 10s.
// The master cron fires this and moves on — long ops continue until response.
export const maxDuration = 10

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

  const mode = req.nextUrl.searchParams.get('mode') || 'full'

  const options = {
    generateBlog: mode === 'full' || mode === 'blog',
    applyFixes: mode === 'full' || mode === 'analyze',
    indexUrls: mode === 'full' || mode === 'blog' || mode === 'index',
    daysBack: 28,
  }

  console.log(`[SEOEngine Cron] Starting in mode: ${mode}`)

  try {
    const result = await runSEOEngine(options)

    return NextResponse.json({
      success: result.success,
      mode,
      duration_ms: result.duration_ms,
      timestamp: new Date().toISOString(),

      gsc: {
        available: result.gsc_available,
        rows_analyzed: result.gsc_rows,
        note: result.gsc_available
          ? '✅ Live GSC data used'
          : '⚠️ No GSC credentials — set GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY to enable',
      },

      opportunities: {
        found: result.opportunities.length,
        top_pages: result.opportunities.slice(0, 5).map(o => ({
          page: o.page,
          query: o.topQuery,
          position: o.avgPosition,
          impressions: o.totalImpressions,
          opportunity_score: o.opportunityScore,
        })),
      },

      ai_fixes: {
        generated: result.fixes.length,
        applied: result.fixes_applied,
        fixes: result.fixes.slice(0, 3).map(f => ({
          page: f.page,
          query: f.query,
          issues: f.issues,
          new_title: f.newTitle,
          expected: f.estimatedPositionImprovement,
        })),
      },

      blog: {
        generated: result.blog_generated,
        title: result.blog_title,
        url: result.blog_url,
        note: result.blog_generated
          ? `✅ Published and indexed`
          : '⚠️ Not generated this run',
      },

      indexing: {
        urls_submitted: result.urls_indexed,
        note: result.urls_indexed > 0
          ? `✅ ${result.urls_indexed} URLs pinged to Google + Bing`
          : '⚠️ No URLs indexed (check INDEXNOW_KEY)',
      },

      missing_topics: result.missing_topics,

      summary: result.summary,
    }, { headers: { 'Cache-Control': 'no-store' } })

  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[SEOEngine Cron] Fatal error:', message)
    return NextResponse.json({
      success: false,
      mode,
      error: message,
      timestamp: new Date().toISOString(),
    }, { status: 500 })
  }
}
