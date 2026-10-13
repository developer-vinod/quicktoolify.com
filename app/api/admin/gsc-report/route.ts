/**
 * GET /api/admin/gsc-report
 *
 * Google Search Console API — fetch real data:
 * 1. Search performance (clicks, impressions, CTR, position)
 * 2. URL inspection — check index status of pages
 * 3. Submit URLs for indexing via Indexing API
 *
 * Auth: uses service account (quicktoolify@quicktoolify-472607.iam.gserviceaccount.com)
 * which has Owner access in Search Console.
 *
 * Usage:
 *   /api/admin/gsc-report?secret=quicktoolify2024autoindex
 *   /api/admin/gsc-report?secret=...&mode=performance&days=28
 *   /api/admin/gsc-report?secret=...&mode=inspect&url=/tools/image-compressor
 */

import { NextRequest, NextResponse } from 'next/server'

// Force dynamic — never cache this route
export const dynamic = 'force-dynamic'

const SITE_URL = 'sc-domain:quicktoolify.com' // Search Console property
const SITE = 'https://www.quicktoolify.com'

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  return (
    req.headers.get('authorization') === `Bearer ${secret}` ||
    req.nextUrl.searchParams.get('secret') === secret
  )
}

// ── Get Google OAuth token from service account ───────────────────────────────
async function getServiceAccountToken(scopes: string[]): Promise<string> {
  let clientEmail: string | undefined
  let privateKey: string | undefined

  // Try full JSON first
  const saJson = process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY
  if (saJson) {
    try {
      const sa = JSON.parse(saJson) as { client_email: string; private_key: string }
      clientEmail = sa.client_email
      privateKey = sa.private_key
    } catch { /* fall through */ }
  }

  // Fallback to individual env vars
  if (!clientEmail) clientEmail = process.env.GOOGLE_INDEXING_CLIENT_EMAIL
  if (!privateKey) {
    privateKey = process.env.GOOGLE_INDEXING_PRIVATE_KEY?.replace(/\\n/g, '\n')
  }

  if (!clientEmail || !privateKey) {
    throw new Error('Service account not configured. Set GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY or GOOGLE_INDEXING_CLIENT_EMAIL + GOOGLE_INDEXING_PRIVATE_KEY')
  }

  const crypto = await import('crypto')
  const now = Math.floor(Date.now() / 1000)
  const payload = {
    iss: clientEmail,
    scope: scopes.join(' '),
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  }

  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url')
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sigInput = `${header}.${body}`
  const sig = crypto.createSign('RSA-SHA256').update(sigInput).sign(privateKey, 'base64url')
  const jwt = `${sigInput}.${sig}`

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  })
  const data = await res.json() as { access_token?: string; error?: string; error_description?: string }
  if (!data.access_token) {
    throw new Error(`Token error: ${data.error} — ${data.error_description}`)
  }
  return data.access_token
}

// ── Search Performance (clicks, impressions, CTR, position) ──────────────────
async function getSearchPerformance(days = 28): Promise<unknown> {
  const token = await getServiceAccountToken([
    'https://www.googleapis.com/auth/webmasters.readonly'
  ])

  const endDate = new Date()
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - days)

  const fmt = (d: Date) => d.toISOString().split('T')[0]

  // Overall summary
  const summaryRes = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/searchAnalytics/query`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        startDate: fmt(startDate),
        endDate: fmt(endDate),
        dimensions: [],
        rowLimit: 1,
      }),
    }
  )
  const summary = await summaryRes.json() as {
    rows?: Array<{ clicks: number; impressions: number; ctr: number; position: number }>
    error?: { message: string }
  }

  // Top pages by clicks
  const pagesRes = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/searchAnalytics/query`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        startDate: fmt(startDate),
        endDate: fmt(endDate),
        dimensions: ['page'],
        rowLimit: 20,
        orderBy: [{ fieldName: 'clicks', sortOrder: 'DESCENDING' }],
      }),
    }
  )
  const pages = await pagesRes.json() as {
    rows?: Array<{ keys: string[]; clicks: number; impressions: number; ctr: number; position: number }>
  }

  // Top queries
  const queriesRes = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/searchAnalytics/query`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        startDate: fmt(startDate),
        endDate: fmt(endDate),
        dimensions: ['query'],
        rowLimit: 20,
        orderBy: [{ fieldName: 'impressions', sortOrder: 'DESCENDING' }],
      }),
    }
  )
  const queries = await queriesRes.json() as {
    rows?: Array<{ keys: string[]; clicks: number; impressions: number; ctr: number; position: number }>
  }

  // Top countries
  const countriesRes = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/searchAnalytics/query`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        startDate: fmt(startDate),
        endDate: fmt(endDate),
        dimensions: ['country'],
        rowLimit: 10,
        orderBy: [{ fieldName: 'clicks', sortOrder: 'DESCENDING' }],
      }),
    }
  )
  const countries = await countriesRes.json() as {
    rows?: Array<{ keys: string[]; clicks: number; impressions: number }>
  }

  const s = summary.rows?.[0]
  return {
    period: `${fmt(startDate)} to ${fmt(endDate)}`,
    summary: s ? {
      total_clicks: s.clicks,
      total_impressions: s.impressions,
      avg_ctr: `${(s.ctr * 100).toFixed(2)}%`,
      avg_position: s.position.toFixed(1),
    } : { error: summary.error?.message || 'No data yet' },
    top_pages: (pages.rows || []).map(r => ({
      url: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: `${(r.ctr * 100).toFixed(1)}%`,
      position: r.position.toFixed(1),
    })),
    top_queries: (queries.rows || []).map(r => ({
      query: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: `${(r.ctr * 100).toFixed(1)}%`,
      position: r.position.toFixed(1),
    })),
    top_countries: (countries.rows || []).map(r => ({
      country: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
    })),
  }
}

// ── URL Inspection — check if a URL is indexed ────────────────────────────────
async function inspectUrl(pageUrl: string): Promise<unknown> {
  const token = await getServiceAccountToken([
    'https://www.googleapis.com/auth/webmasters'
  ])

  const res = await fetch(
    'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inspectionUrl: pageUrl.startsWith('http') ? pageUrl : `${SITE}${pageUrl}`,
        siteUrl: SITE_URL,
      }),
    }
  )
  const data = await res.json() as {
    inspectionResult?: {
      indexStatusResult?: {
        verdict: string
        coverageState: string
        robotsTxtState: string
        indexingState: string
        lastCrawlTime?: string
        pageFetchState?: string
        googleCanonical?: string
        userCanonical?: string
        sitemap?: string[]
        referringUrls?: string[]
      }
      mobileUsabilityResult?: { verdict: string }
      richResultsResult?: { verdict: string }
    }
    error?: { message: string; status: string }
  }

  if (data.error) {
    return { error: data.error.message, status: data.error.status }
  }

  const r = data.inspectionResult?.indexStatusResult
  return {
    url: pageUrl,
    verdict: r?.verdict, // PASS, FAIL, NEUTRAL
    coverage_state: r?.coverageState,
    indexing_state: r?.indexingState,
    robots_txt: r?.robotsTxtState,
    last_crawled: r?.lastCrawlTime,
    page_fetch: r?.pageFetchState,
    canonical: r?.googleCanonical,
    in_sitemap: (r?.sitemap || []).length > 0,
    mobile: data.inspectionResult?.mobileUsabilityResult?.verdict,
  }
}

// ── Batch inspect top pages ───────────────────────────────────────────────────
async function batchInspectPages(slugs: string[]): Promise<unknown[]> {
  const results = []
  // Inspect max 10 at a time (API quota)
  for (const slug of slugs.slice(0, 10)) {
    try {
      const result = await inspectUrl(`${SITE}${slug}`)
      results.push(result)
      await new Promise(r => setTimeout(r, 200)) // rate limit
    } catch (err) {
      results.push({ url: slug, error: err instanceof Error ? err.message : String(err) })
    }
  }
  return results
}

// ── Main Handler ──────────────────────────────────────────────────────────────
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const mode = req.nextUrl.searchParams.get('mode') || 'performance'
  const days = parseInt(req.nextUrl.searchParams.get('days') || '28')
  const url = req.nextUrl.searchParams.get('url') || ''
  const startTime = Date.now()

  try {

    // ── SITEMAP FRESH — dynamic sitemap with today's date ──────────────────
    // Usage: /api/admin/gsc-report?mode=sitemap
    // Bypasses Vercel CDN cache (this route is never cached)
    if (mode === 'sitemap') {
      const { LIVE_TOOL_SLUGS, HIGH_PRIORITY_SLUGS } = await import('@/lib/sitemap-urls')
      const { categories } = await import('@/lib/categories')
      const { getAllBlogsFromSupabase } = await import('@/lib/blog-supabase')

      const today = new Date().toISOString().split('T')[0]
      const entries: string[] = []

      const u = (loc: string, lastmod: string, freq: string, priority: number) =>
        `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`

      // Static pages
      entries.push(u(SITE, today, 'daily', 1.0))
      entries.push(u(`${SITE}/tools`, today, 'daily', 0.9))
      entries.push(u(`${SITE}/blog`, today, 'daily', 0.9))
      entries.push(u(`${SITE}/faq`, today, 'weekly', 0.8))
      entries.push(u(`${SITE}/about`, today, 'monthly', 0.7))
      entries.push(u(`${SITE}/contact`, today, 'monthly', 0.7))
      entries.push(u(`${SITE}/privacy`, today, 'monthly', 0.6))
      entries.push(u(`${SITE}/terms`, today, 'monthly', 0.6))

      // Categories
      const seen = new Set<string>()
      for (const cat of categories) {
        if (seen.has(cat.slug)) continue
        seen.add(cat.slug)
        entries.push(u(`${SITE}/category/${cat.slug}`, today, 'weekly', 0.85))
      }

      // Tools
      for (const slug of LIVE_TOOL_SLUGS) {
        entries.push(u(`${SITE}/tools/${slug}`, today, 'weekly', HIGH_PRIORITY_SLUGS.has(slug) ? 0.95 : 0.85))
      }

      // Blogs
      try {
        const posts = await getAllBlogsFromSupabase()
        for (const post of posts) {
          const d = (post.published_at || post.publish_date || today).split('T')[0]
          entries.push(u(`${SITE}/blog/${post.slug}`, d, 'weekly', 0.8))
        }
      } catch { /* continue without blogs */ }

      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>`

      return new NextResponse(xml, {
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate',
          'X-Sitemap-Date': today,
          'X-Total-URLs': String(entries.length),
        },
      })
    }

    // Single URL inspection
    if (mode === 'inspect' && url) {
      const result = await inspectUrl(url)
      return NextResponse.json(
        { mode: 'inspect', url, result, duration_ms: Date.now() - startTime },
        { headers: { 'Cache-Control': 'no-store, no-cache' } }
      )
    }

    // Batch inspect key tool pages
    if (mode === 'batch-inspect') {
      const keyPages = [
        '/tools/image-compressor',
        '/tools/pdf-compressor',
        '/tools/image-background-remover',
        '/tools/merge-pdf',
        '/tools/qr-code-generator',
        '/tools/grammar-checker',
        '/tools/pdf-to-word-converter',
        '/tools/ai-image-generator',
        '/tools/video-compressor',
        '/tools/json-formatter',
      ]
      const results = await batchInspectPages(keyPages)
      return NextResponse.json(
        { mode: 'batch-inspect', pages_checked: results.length, results, duration_ms: Date.now() - startTime },
        { headers: { 'Cache-Control': 'no-store, no-cache' } }
      )
    }

    // Default: performance report
    const performance = await getSearchPerformance(days)
    return NextResponse.json(
      { mode: 'performance', source: 'Google Search Console API', duration_ms: Date.now() - startTime, data: performance },
      { headers: { 'Cache-Control': 'no-store, no-cache' } }
    )

  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    console.error('[GSC Report] Error:', msg)
    return NextResponse.json({
      error: msg,
      hint: 'Make sure service account has Owner permission in Search Console',
      duration_ms: Date.now() - startTime,
    }, { status: 500 })
  }
}
