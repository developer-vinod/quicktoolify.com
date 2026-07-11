/**
 * GET /api/admin/gsc-audit?secret=...
 *
 * Complete Google Search Console audit — checks everything:
 * 1. Sitemaps status
 * 2. Key pages index status (10 important pages)
 * 3. Performance summary
 * 4. Known issues + recommended fixes
 *
 * Run this to get a full picture of GSC health.
 */
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const SITE = 'https://www.quicktoolify.com'
const SITE_URL = 'sc-domain:quicktoolify.com'

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  return req.headers.get('authorization') === `Bearer ${secret}` || req.nextUrl.searchParams.get('secret') === secret
}

async function getToken(scope: string): Promise<string> {
  let clientEmail: string | undefined
  let privateKey: string | undefined
  const saJson = process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY
  if (saJson) {
    try {
      const sa = JSON.parse(saJson) as { client_email: string; private_key: string }
      clientEmail = sa.client_email
      privateKey = sa.private_key
    } catch { /* fallthrough */ }
  }
  if (!clientEmail) clientEmail = process.env.GOOGLE_INDEXING_CLIENT_EMAIL
  if (!privateKey) privateKey = process.env.GOOGLE_INDEXING_PRIVATE_KEY?.replace(/\\n/g, '\n')
  if (!clientEmail || !privateKey) throw new Error('Service account not configured')

  const crypto = await import('crypto')
  const now = Math.floor(Date.now() / 1000)
  const payload = { iss: clientEmail, scope, aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }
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
  if (!data.access_token) throw new Error(`Token: ${data.error}`)
  return data.access_token
}

async function inspectUrl(token: string, path: string) {
  const url = path.startsWith('http') ? path : `${SITE}${path}`
  const res = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ inspectionUrl: url, siteUrl: SITE_URL }),
    signal: AbortSignal.timeout(10000),
  })
  const data = await res.json() as {
    inspectionResult?: {
      indexStatusResult?: {
        verdict: string
        coverageState: string
        lastCrawlTime?: string
        indexingState: string
        robotsTxtState: string
        sitemap?: string[]
        googleCanonical?: string
      }
      mobileUsabilityResult?: { verdict: string }
    }
    error?: { message: string }
  }
  const r = data.inspectionResult?.indexStatusResult
  return {
    url: path,
    verdict: r?.verdict || 'UNKNOWN',
    coverage: r?.coverageState || data.error?.message || 'Error',
    last_crawled: r?.lastCrawlTime?.split('T')[0] || 'Never',
    in_sitemap: (r?.sitemap?.length || 0) > 0,
    indexing: r?.indexingState,
    robots: r?.robotsTxtState,
    mobile: data.inspectionResult?.mobileUsabilityResult?.verdict,
    canonical: r?.googleCanonical,
  }
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const startTime = Date.now()

  try {
    const token = await getToken('https://www.googleapis.com/auth/webmasters')

    // 1. Sitemaps
    const smRes = await fetch(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/sitemaps`,
      { headers: { Authorization: `Bearer ${token}` } }
    )
    const smData = await smRes.json() as {
      sitemap?: Array<{
        path: string; isPending?: boolean; lastSubmitted?: string; lastDownloaded?: string
        contents?: Array<{ type: string; submitted: number; indexed: number }>
        errors?: number; warnings?: number
      }>
    }
    const sitemaps = (smData.sitemap || []).map(s => ({
      url: s.path,
      submitted: s.contents?.reduce((a, c) => a + (c.submitted || 0), 0) || 0,
      indexed: s.contents?.reduce((a, c) => a + (c.indexed || 0), 0) || 0,
      pending: s.isPending,
      last_read: s.lastDownloaded?.split('T')[0],
      errors: s.errors || 0,
      warnings: s.warnings || 0,
    }))

    // 2. Performance (last 28 days)
    const perfRes = await fetch(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/searchAnalytics/query`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          startDate: new Date(Date.now() - 28 * 86400000).toISOString().split('T')[0],
          endDate: new Date().toISOString().split('T')[0],
          dimensions: ['query'],
          rowLimit: 25,
          orderBy: [{ fieldName: 'impressions', sortOrder: 'DESCENDING' }],
        }),
      }
    )
    const perfData = await perfRes.json() as {
      rows?: Array<{ keys: string[]; clicks: number; impressions: number; ctr: number; position: number }>
    }

    // 3. Inspect key pages — run in parallel with concurrency limit
    const keyPages = [
      '/', '/tools/image-compressor', '/tools/pdf-compressor',
      '/tools/merge-pdf', '/tools/qr-code-generator',
      '/blog', '/tools/image-background-remover',
      '/tools/text-summarizer', '/tools/video-compressor', '/tools/grammar-checker',
    ]

    // Inspect 5 at a time to stay within timeout
    const inspections: Awaited<ReturnType<typeof inspectUrl>>[] = []
    for (let i = 0; i < keyPages.length; i += 5) {
      const batch = keyPages.slice(i, i + 5)
      const batchResults = await Promise.allSettled(batch.map(p => inspectUrl(token, p)))
      for (const r of batchResults) {
        if (r.status === 'fulfilled') inspections.push(r.value)
        else inspections.push({ url: '', verdict: 'ERROR', coverage: String(r.reason), last_crawled: '', in_sitemap: false, indexing: '', robots: '', mobile: '', canonical: '' })
      }
    }

    const indexed = inspections.filter(i => i.verdict === 'PASS').length
    const crawledNotIndexed = inspections.filter(i => i.coverage?.includes('Crawled')).length
    const unknownToGoogle = inspections.filter(i => i.coverage?.includes('unknown')).length

    // 4. Issues analysis
    const issues = []
    if (sitemaps.some(s => s.errors > 0)) issues.push({ severity: 'HIGH', issue: 'Sitemap has errors', fix: 'Fix date format in sitemap — already deployed in latest commit' })
    if (unknownToGoogle > 5) issues.push({ severity: 'HIGH', issue: `${unknownToGoogle} key pages unknown to Google`, fix: 'Wait 48-72h for new sitemap to be crawled. URLs submitted via IndexNow already.' })
    if (crawledNotIndexed > 0) issues.push({ severity: 'MEDIUM', issue: `${crawledNotIndexed} pages crawled but not indexed`, fix: 'Add more unique content. Google finds content thin or similar to other pages.' })
    issues.push({ severity: 'INFO', issue: 'Temporary removal: quicktoolify.com (non-www)', fix: 'Auto-expires Sep 2026. Does NOT affect www.quicktoolify.com pages.' })
    if ((perfData.rows || []).length === 0) issues.push({ severity: 'HIGH', issue: 'Zero impressions in GSC', fix: 'Normal for new sites. Once Google crawls sitemap (48-72h), impressions will start appearing.' })

    // 5. Action plan
    const actionPlan = [
      { priority: 1, status: 'DONE ✅', action: 'Fix sitemap date format (76 errors)', done: true },
      { priority: 2, status: 'DONE ✅', action: 'Remove 9 bad/old sitemaps', done: true },
      { priority: 3, status: 'DONE ✅', action: 'Submit fresh sitemap with 339 URLs', done: true },
      { priority: 4, status: 'DONE ✅', action: 'Submit all URLs to IndexNow (Bing/Yandex)', done: true },
      { priority: 5, status: 'DONE ✅', action: 'Submit 50 URLs to Google Indexing API', done: true },
      { priority: 6, status: 'WAITING ⏳', action: 'Google crawls new sitemap (48-72 hours)', done: false },
      { priority: 7, status: 'WAITING ⏳', action: 'Pages start appearing in Google Search (1-2 weeks)', done: false },
      { priority: 8, status: 'TODO 🔧', action: 'Cancel non-www temporary removal in GSC manually', done: false },
    ]

    return NextResponse.json({
      audit_date: new Date().toISOString().split('T')[0],
      duration_ms: Date.now() - startTime,
      overall_health: indexed > 3 ? 'GOOD' : crawledNotIndexed > 0 ? 'IMPROVING' : 'NEEDS_ATTENTION',

      sitemaps: {
        count: sitemaps.length,
        list: sitemaps,
        status: sitemaps.length === 1 && sitemaps[0].errors === 0 ? '✅ Clean — 1 sitemap, no errors' : `⚠️ ${sitemaps.length} sitemaps, check errors`,
      },

      page_indexing: {
        checked: inspections.length,
        fully_indexed: indexed,
        crawled_not_indexed: crawledNotIndexed,
        unknown_to_google: unknownToGoogle,
        pages: inspections,
      },

      search_performance: {
        period: 'Last 28 days',
        status: (perfData.rows?.length || 0) > 0 ? 'Has data' : 'No data yet — pages not indexed',
        top_queries: (perfData.rows || []).slice(0, 10).map(r => ({
          query: r.keys[0],
          impressions: r.impressions,
          clicks: r.clicks,
          position: r.position.toFixed(1),
        })),
      },

      issues,
      action_plan: actionPlan,

      summary: `${indexed}/10 key pages indexed. Sitemap: ${sitemaps[0]?.submitted || 0} URLs submitted. Next step: wait 48-72h for Google to crawl fresh sitemap.`,
    }, { headers: { 'Cache-Control': 'no-store' } })

  } catch (err) {
    return NextResponse.json({
      error: err instanceof Error ? err.message : String(err),
      duration_ms: Date.now() - startTime,
    }, { status: 500 })
  }
}
