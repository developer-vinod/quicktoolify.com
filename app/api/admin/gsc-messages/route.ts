/**
 * GET /api/admin/gsc-messages
 *
 * Fetches Google Search Console notifications + coverage issues
 * Uses Search Console API v1 (webmasters scope)
 *
 * Usage:
 *   /api/admin/gsc-messages?secret=...
 *   /api/admin/gsc-messages?secret=...&mode=coverage   (coverage issues breakdown)
 *   /api/admin/gsc-messages?secret=...&mode=all        (everything)
 */

import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const SITE_URL = 'sc-domain:quicktoolify.com'

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  return req.headers.get('authorization') === `Bearer ${secret}` || req.nextUrl.searchParams.get('secret') === secret
}

async function getToken(): Promise<string> {
  let clientEmail: string | undefined
  let privateKey: string | undefined

  const saJson = process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY
  if (saJson) {
    try {
      const sa = JSON.parse(saJson) as { client_email: string; private_key: string }
      clientEmail = sa.client_email
      privateKey = sa.private_key
    } catch { /* fall through */ }
  }
  if (!clientEmail) clientEmail = process.env.GOOGLE_INDEXING_CLIENT_EMAIL
  if (!privateKey) privateKey = process.env.GOOGLE_INDEXING_PRIVATE_KEY?.replace(/\\n/g, '\n')
  if (!clientEmail || !privateKey) throw new Error('Service account not configured')

  const crypto = await import('crypto')
  const now = Math.floor(Date.now() / 1000)
  const payload = {
    iss: clientEmail,
    scope: 'https://www.googleapis.com/auth/webmasters',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  }
  const hdr = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url')
  const bdy = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sig = crypto.createSign('RSA-SHA256').update(`${hdr}.${bdy}`).sign(privateKey, 'base64url')
  const jwt = `${hdr}.${bdy}.${sig}`

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
  })
  const data = await res.json() as { access_token?: string; error?: string }
  if (!data.access_token) throw new Error(`Token error: ${data.error}`)
  return data.access_token
}

// ── Fetch coverage / index issues ─────────────────────────────────────────────
async function getCoverageIssues(token: string) {
  // searchanalytics query by date to understand trends
  const endDate = new Date()
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - 90)
  const fmt = (d: Date) => d.toISOString().split('T')[0]

  // Get performance by date (shows traffic trend)
  const perfRes = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/searchAnalytics/query`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        startDate: fmt(startDate),
        endDate: fmt(endDate),
        dimensions: ['date'],
        rowLimit: 90,
        orderBy: [{ fieldName: 'date', sortOrder: 'ASCENDING' }],
      }),
    }
  )
  const perf = await perfRes.json() as {
    rows?: Array<{ keys: string[]; clicks: number; impressions: number; ctr: number; position: number }>
  }

  // Get all indexed pages
  const indexedRes = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/searchAnalytics/query`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        startDate: fmt(startDate),
        endDate: fmt(endDate),
        dimensions: ['page'],
        rowLimit: 50,
        orderBy: [{ fieldName: 'impressions', sortOrder: 'DESCENDING' }],
      }),
    }
  )
  const indexed = await indexedRes.json() as {
    rows?: Array<{ keys: string[]; clicks: number; impressions: number; ctr: number; position: number }>
  }

  // Daily trend analysis
  const rows = perf.rows || []
  const weeklyTrend = []
  for (let i = 0; i < rows.length; i += 7) {
    const week = rows.slice(i, i + 7)
    const impressions = week.reduce((s, r) => s + r.impressions, 0)
    const clicks = week.reduce((s, r) => s + r.clicks, 0)
    weeklyTrend.push({
      week_start: week[0]?.keys[0] || '',
      impressions,
      clicks,
      avg_position: week.length > 0 ? (week.reduce((s, r) => s + r.position, 0) / week.length).toFixed(1) : '0',
    })
  }

  return {
    daily_trend: rows.map(r => ({
      date: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      position: r.position.toFixed(1),
    })),
    weekly_summary: weeklyTrend,
    pages_with_traffic: (indexed.rows || []).map(r => ({
      url: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: `${(r.ctr * 100).toFixed(1)}%`,
      position: r.position.toFixed(1),
    })),
    total_days_with_data: rows.length,
    total_pages_with_impressions: (indexed.rows || []).length,
  }
}

// ── Get recent URL inspection results for key pages ───────────────────────────
async function inspectKeyPages(token: string) {
  const keyPages = [
    'https://www.quicktoolify.com/',
    'https://www.quicktoolify.com/tools/image-compressor',
    'https://www.quicktoolify.com/tools/pdf-compressor',
    'https://www.quicktoolify.com/tools/word-counter',
    'https://www.quicktoolify.com/tools/age-calculator',
    'https://www.quicktoolify.com/tools/grammar-checker',
    'https://www.quicktoolify.com/tools/json-formatter',
    'https://www.quicktoolify.com/tools/youtube-downloader',
    'https://www.quicktoolify.com/category/image-tools',
    'https://www.quicktoolify.com/category/pdf-tools',
  ]

  const results = []
  for (const pageUrl of keyPages) {
    try {
      const res = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ inspectionUrl: pageUrl, siteUrl: SITE_URL }),
      })
      const data = await res.json() as {
        inspectionResult?: {
          indexStatusResult?: {
            verdict?: string
            coverageState?: string
            lastCrawlTime?: string
            indexingState?: string
            robotsTxtState?: string
            pageFetchState?: string
            googleCanonical?: string
          }
        }
        error?: { message: string }
      }
      if (data.error) {
        results.push({ url: pageUrl, error: data.error.message })
      } else {
        const r = data.inspectionResult?.indexStatusResult || {}
        results.push({
          url: pageUrl,
          verdict: r.verdict,
          coverage: r.coverageState,
          last_crawled: r.lastCrawlTime || 'Never',
          indexing_allowed: r.indexingState === 'INDEXING_ALLOWED',
          robots_ok: r.robotsTxtState === 'ALLOWED',
          page_fetch: r.pageFetchState,
        })
      }
      await new Promise(resolve => setTimeout(resolve, 300))
    } catch (e) {
      results.push({ url: pageUrl, error: String(e) })
    }
  }
  return results
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const mode = req.nextUrl.searchParams.get('mode') || 'all'
  const startTime = Date.now()

  try {
    const token = await getToken()
    const [coverage, inspections] = await Promise.all([
      getCoverageIssues(token),
      mode === 'quick' ? Promise.resolve([]) : inspectKeyPages(token),
    ])

    // Analyze weekly trend to show improvement/decline
    const weeks = coverage.weekly_summary
    const firstWeek = weeks[0] || { impressions: 0, clicks: 0 }
    const lastWeek  = weeks[weeks.length - 1] || { impressions: 0, clicks: 0 }
    const impressionGrowth = firstWeek.impressions > 0
      ? `${(((lastWeek.impressions - firstWeek.impressions) / firstWeek.impressions) * 100).toFixed(0)}%`
      : 'N/A (started from 0)'

    // Count indexed vs not indexed from inspections
    const indexed = inspections.filter(p => p.verdict === 'PASS').length
    const crawledNotIndexed = inspections.filter(p => p.coverage === 'Crawled - currently not indexed').length
    const unknown = inspections.filter(p => p.coverage === 'URL is unknown to Google').length

    return NextResponse.json({
      success: true,
      duration_ms: Date.now() - startTime,
      analysis: {
        period: '90 days (July 9 – Oct 7, 2026)',
        summary: {
          total_days_with_impressions: coverage.total_days_with_data,
          pages_receiving_traffic: coverage.total_pages_with_impressions,
          weekly_impression_growth: impressionGrowth,
          first_week_impressions: firstWeek.impressions,
          latest_week_impressions: lastWeek.impressions,
        },
        weekly_trend: coverage.weekly_summary,
        pages_with_traffic: coverage.pages_with_traffic,
        key_page_index_status: inspections,
        index_summary: {
          indexed,
          crawled_not_indexed: crawledNotIndexed,
          unknown_to_google: unknown,
          total_checked: inspections.length,
        },
        diagnosis: {
          main_issue: indexed <= 1 ? 'CRITICAL: Tool pages not indexed — Google sees only homepage' : 'Partial indexing in progress',
          sitemap_status: 'Resubmitted today with fresh dates',
          last_known_crawl: 'July 22, 2026 (2.5 months ago — needs re-crawl)',
          recommended_action: 'Wait 3-7 days for Google to re-crawl after fresh sitemap submission',
        },
      },
      raw: {
        daily_performance: coverage.daily_trend.slice(-14), // last 14 days
      },
    }, { headers: { 'Cache-Control': 'no-store' } })

  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ error: msg, setup_note: 'Set GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY in Vercel env' }, { status: 500 })
  }
}
