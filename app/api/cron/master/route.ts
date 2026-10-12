/**
 * GET /api/cron/master
 *
 * Single master cron — replaces all 9 individual crons.
 * Vercel FREE plan allows only 2 cron jobs max.
 * This one cron does everything based on the current hour/day.
 *
 * Schedule 1: "0 * * * *"  — runs every hour, picks the right task
 * Schedule 2: "0 2 1 * *"  — 1st of month cleanup (kept separate for clarity)
 *
 * Task routing by UTC hour:
 *   03:00 → SEO Engine full run (GSC analysis + AI fixes + blog + index)
 *   04:00 → Blog generation #1 (IST morning)
 *   06:00 → IndexNow ping for recent posts
 *   08:00 → Full site re-index
 *   10:00 → Blog generation #2 (USA morning)
 *   16:00 → Blog generation #3 (USA afternoon)
 *   Wednesday 02:00 → Deep SEO analysis
 *   Monday 07:00 → Tool pages re-index
 *
 * Everything runs within 10 seconds per task (Vercel Free limit).
 * Heavy tasks (SEO engine) are fired async and continue after response.
 */

import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'
// Keep at 10s max for Vercel Free plan compatibility
// Heavy work is done via waitUntil / background or chunked
export const maxDuration = 10

const SITE = 'https://www.quicktoolify.com'

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  return (
    req.headers.get('authorization') === `Bearer ${secret}` ||
    req.nextUrl.searchParams.get('secret') === secret
  )
}

// Fire-and-forget helper — starts the actual work in background
// Vercel edge waitUntil is not available on Free plan, so we use
// a self-call pattern: trigger the target route and return immediately
async function fireBackground(path: string, secret: string): Promise<string> {
  const url = `${SITE}${path}${path.includes('?') ? '&' : '?'}secret=${secret}`
  try {
    // Use AbortSignal with 8s timeout — Vercel Free has 10s limit
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000)

    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${secret}`,
        'User-Agent': 'QuickToolify-Cron/1.0',
      },
      signal: controller.signal,
    })
    clearTimeout(timeout)
    return res.ok ? `✅ ${res.status}` : `⚠️ ${res.status}`
  } catch (err) {
    // AbortError = task started but exceeded 8s = that's fine, it continues on the server
    if (err instanceof Error && err.name === 'AbortError') return '⏳ started (long-running)'
    return `❌ ${err instanceof Error ? err.message : String(err)}`
  }
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const secret = process.env.CRON_SECRET!
  const now = new Date()
  const utcHour = now.getUTCHours()
  const utcDay = now.getUTCDay() // 0=Sun, 1=Mon, ..., 3=Wed
  const utcDate = now.getUTCDate() // day of month

  let task = 'none'
  let result = 'skipped'

  // Route to the right task based on current UTC hour
  if (utcHour === 3) {
    // 3 AM UTC — Full SEO Engine (most important daily task)
    task = 'seo-engine-full'
    result = await fireBackground('/api/cron/seo-engine?mode=full', secret)

  } else if (utcHour === 4) {
    // 4 AM UTC — Blog generation #1
    task = 'blog-cron-1'
    result = await fireBackground('/api/admin/generate?topic=auto&publish=true', secret)

  } else if (utcHour === 6) {
    // 6 AM UTC — IndexNow ping for recent posts
    task = 'index-recent'
    result = await fireBackground('/api/cron/seo-engine?mode=index', secret)

  } else if (utcHour === 8) {
    // 8 AM UTC — Bulk index ALL tools + categories
    task = 'bulk-index-all'
    result = await fireBackground('/api/admin/bulk-index', secret)

  } else if (utcHour === 10) {
    // 10 AM UTC — Blog generation #2 (USA morning peak)
    task = 'blog-cron-2'
    result = await fireBackground('/api/admin/generate?topic=auto&publish=true', secret)

  } else if (utcHour === 14) {
    // 2 PM UTC — Blog generation #3 (India afternoon / USA morning)
    task = 'blog-cron-3'
    result = await fireBackground('/api/admin/generate?topic=auto&publish=true', secret)

  } else if (utcHour === 16) {
    // 4 PM UTC — Blog generation #4 (USA afternoon peak)
    task = 'blog-cron-4'
    result = await fireBackground('/api/admin/generate?topic=auto&publish=true', secret)

  } else if (utcHour === 2 && utcDay === 3) {
    // Wednesday 2 AM UTC — Deep SEO analysis
    task = 'seo-analyze'
    result = await fireBackground('/api/cron/seo-engine?mode=analyze', secret)

  } else if (utcHour === 7 && utcDay === 1) {
    // Monday 7 AM UTC — Weekly tool pages re-index
    task = 'index-tools'
    result = await fireBackground('/api/cron/index-all?mode=tools', secret)

  } else if (utcHour === 2 && utcDate === 1) {
    // 1st of month 2 AM UTC — Monthly DB cleanup
    task = 'db-cleanup'
    result = await fireBackground('/api/admin/db-cleanup', secret)
  }

  return NextResponse.json({
    success: true,
    utc_time: now.toISOString(),
    utc_hour: utcHour,
    utc_day: utcDay,
    task,
    result,
  })
}
