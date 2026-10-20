/**
 * GET /api/cron/master
 *
 * Master cron — dispatches to the right task based on the current UTC time.
 * Vercel FREE plan allows only 2 cron jobs max, so this route consolidates
 * multiple scheduled tasks into one.
 *
 * vercel.json configures TWO cron jobs:
 *   1. /api/cron/master       — "0 3 * * *"  (daily at 03:00 UTC)
 *   2. /api/admin/db-cleanup  — "0 2 1 * *"  (1st of month at 02:00 UTC)
 *
 * Because the master schedule is daily at 03:00 UTC, only the `utcHour === 3`
 * branch below actually executes from the cron. The other branches
 * (Wed 02:00, Mon 07:00, 1st-of-month 02:00) are unreachable under the
 * current schedule and are retained only as documentation of intent in
 * case the schedule is later changed to hourly. The 1st-of-month 02:00
 * branch is a no-op because db-cleanup has its own dedicated Vercel cron
 * (note: Vercel Cron always sends GET; the db-cleanup GET detects cron
 * calls via the x-vercel-cron-schedule header and delegates to cleanup).
 *
 * 03:00 UTC branch fires:
 *   - SEO Engine full run (GSC analysis + AI fixes) via /api/cron/seo-engine
 *   - Blog generation via /api/admin/auto-index?mode=generate
 *
 * Everything runs within 10 seconds per task (Vercel Free plan limit).
 * Heavy tasks are fired async via fireBackground and continue after response.
 */

import { NextRequest, NextResponse } from 'next/server'
import { isAuthorizedHeader } from '@/lib/auth-helpers'

export const dynamic = 'force-dynamic'
// Keep at 10s max for Vercel Free plan compatibility
// Heavy work is done via waitUntil / background or chunked
export const maxDuration = 10

const SITE = 'https://www.quicktoolify.com'

// Fire-and-forget helper — starts the actual work in background
// Vercel edge waitUntil is not available on Free plan, so we use
// a self-call pattern: trigger the target route and return immediately
// NOTE: secret is sent ONLY via Authorization header, never in the URL.
async function fireBackground(path: string, secret: string): Promise<string> {
  // Strip any ?secret=... that callers may have in the path — never put it in URL
  const cleanPath = path.replace(/([?&])secret=[^&]*/g, '$1').replace(/[?&]$/, '')
  const url = `${SITE}${cleanPath}`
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
  if (!isAuthorizedHeader(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const secret = process.env.CRON_SECRET!
  const now = new Date()
  const utcHour = now.getUTCHours()
  const utcDay = now.getUTCDay() // 0=Sun, 1=Mon, ..., 3=Wed
  const utcDate = now.getUTCDate() // day of month

  let task = 'none'
  let result = 'skipped'

  // Route to the right task based on current UTC hour.
  // vercel.json runs this route daily at 03:00 UTC ("0 3 * * *").
  // Only the utcHour === 3 branch executes from that schedule.
  // The Wed 02:00, Mon 07:00, and 1st-of-month 02:00 branches below are
  // unreachable under the current schedule and are retained only as
  // documentation of intent in case the schedule is changed to hourly.
  if (utcHour === 3) {
    // 3 AM UTC — SEO Engine full run AND blog generation, fired in parallel.
    // Using Promise.allSettled so that a slow/failing SEO call does not
    // prevent the blog job from starting. Both get an 8-second window
    // within the 10-second Vercel Free limit. The 2-second serial delay
    // was removed — it consumed 20% of the budget before blog even started.
    task = 'seo-engine-and-blog'
    const [seoRes, blogRes] = await Promise.allSettled([
      fireBackground('/api/cron/seo-engine?mode=full', secret),
      fireBackground('/api/admin/auto-index?mode=generate', secret),
    ])
    const seoResult  = seoRes.status  === 'fulfilled' ? seoRes.value  : `❌ ${(seoRes as PromiseRejectedResult).reason}`
    const blogResult = blogRes.status === 'fulfilled' ? blogRes.value : `❌ ${(blogRes as PromiseRejectedResult).reason}`
    result = `seo=${seoResult} blog=${blogResult}`

  } else if (utcHour === 2 && utcDay === 3) {
    // Wednesday 2 AM UTC — Deep SEO analysis (UNREACHABLE under daily 03:00 schedule)
    task = 'seo-analyze'
    result = await fireBackground('/api/cron/seo-engine?mode=analyze', secret)

  } else if (utcHour === 7 && utcDay === 1) {
    // Monday 7 AM UTC — Weekly tool pages re-index (UNREACHABLE under daily 03:00 schedule)
    task = 'index-tools'
    result = await fireBackground('/api/cron/index-all?mode=tools', secret)

  } else if (utcHour === 2 && utcDate === 1) {
    // 1st of month 2 AM UTC — Monthly DB cleanup.
    // UNREACHABLE under the daily 03:00 master schedule AND a no-op anyway:
    // db-cleanup has its own dedicated Vercel cron (vercel.json "0 2 1 * *")
    // which sends GET to /api/admin/db-cleanup directly. Vercel Cron always
    // sends GET (never POST); the db-cleanup GET handler detects the cron
    // via x-vercel-cron-schedule header and delegates to the cleanup logic.
    task = 'db-cleanup-noop'
    result = 'skipped — db-cleanup has its own dedicated Vercel cron (GET with x-vercel-cron-schedule)'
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
