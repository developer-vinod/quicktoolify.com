/**
 * GET /api/admin/gsc-index-status
 *
 * Checks Google Search Console Indexing Status for your site URLs.
 * Uses the Google Search Console URL Inspection API to get per-URL index status.
 *
 * Returns:
 *   - List of indexed / not-indexed / excluded pages
 *   - Reasons for non-indexing (crawled not indexed, redirect, etc.)
 *   - Last crawl date per URL
 *
 * Usage:
 *   GET /api/admin/gsc-index-status?secret=<CRON_SECRET>
 *   GET /api/admin/gsc-index-status?secret=<CRON_SECRET>&limit=50
 *   GET /api/admin/gsc-index-status?secret=<CRON_SECRET>&type=not-indexed
 *
 * Requires: GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY (same service account as indexing)
 *   The service account must be added as Owner in GSC Settings → Users & Permissions.
 */

import { NextRequest, NextResponse } from 'next/server'
import { LIVE_TOOL_SLUGS } from '@/lib/sitemap-urls'

const SITE = 'https://www.quicktoolify.com'
const SITE_URL = 'sc-domain:quicktoolify.com'

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  if (req.headers.get('authorization') === `Bearer ${secret}`) return true
  if (req.nextUrl.searchParams.get('secret') === secret) return true
  return false
}

async function getGSCToken(): Promise<string> {
  let clientEmail: string | undefined
  let privateKey: string | undefined

  // Try full JSON service account first
  const serviceAccountJson = process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY
  if (serviceAccountJson) {
    try {
      const sa = JSON.parse(serviceAccountJson) as { client_email: string; private_key: string }
      clientEmail = sa.client_email
      privateKey = sa.private_key
    } catch {
      throw new Error('GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY is not valid JSON')
    }
  }

  if (!clientEmail) clientEmail = process.env.GOOGLE_INDEXING_CLIENT_EMAIL
  if (!privateKey)  privateKey = process.env.GOOGLE_INDEXING_PRIVATE_KEY?.replace(/\\n/g, '\n')

  if (!clientEmail || !privateKey) {
    throw new Error('Missing Google service account credentials. Set GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY in env vars.')
  }

  const crypto = await import('crypto')
  const now = Math.floor(Date.now() / 1000)
  const payload = {
    iss: clientEmail,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  }

  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url')
  const body   = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sigInput  = `${header}.${body}`
  const signature = crypto.createSign('RSA-SHA256').update(sigInput).sign(privateKey, 'base64url')
  const jwt = `${sigInput}.${signature}`

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  })

  const tokenData = await tokenRes.json() as { access_token?: string; error?: string; error_description?: string }
  if (!tokenData.access_token) {
    throw new Error(`GSC token error: ${tokenData.error} — ${tokenData.error_description}`)
  }
  return tokenData.access_token
}

interface UrlInspectionResult {
  url: string
  indexingState: string
  lastCrawlTime?: string
  coverageState?: string
  crawledAs?: string
  verdict?: string
  robotsTxtState?: string
  indexingAllowed?: boolean
}

async function inspectUrl(token: string, url: string): Promise<UrlInspectionResult> {
  try {
    const res = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inspectionUrl: url,
        siteUrl: SITE_URL,
      }),
    })

    if (!res.ok) {
      const err = await res.json().catch(() => ({})) as { error?: { message: string } }
      return {
        url,
        indexingState: 'API_ERROR',
        coverageState: err.error?.message || `HTTP ${res.status}`,
      }
    }

    const data = await res.json() as {
      inspectionResult?: {
        indexStatusResult?: {
          verdict?: string
          coverageState?: string
          robotsTxtState?: string
          indexingState?: string
          lastCrawlTime?: string
          pageFetchState?: string
          crawledAs?: string
        }
      }
    }

    const result = data.inspectionResult?.indexStatusResult || {}
    return {
      url,
      indexingState: result.verdict || 'UNKNOWN',
      lastCrawlTime: result.lastCrawlTime,
      coverageState: result.coverageState,
      crawledAs: result.crawledAs,
      verdict: result.verdict,
      robotsTxtState: result.robotsTxtState,
      indexingAllowed: result.indexingState === 'INDEXING_ALLOWED',
    }
  } catch (err) {
    return {
      url,
      indexingState: 'FETCH_ERROR',
      coverageState: err instanceof Error ? err.message : String(err),
    }
  }
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const limit  = parseInt(req.nextUrl.searchParams.get('limit') || '20')
  const filter = req.nextUrl.searchParams.get('type') || 'all' // 'all' | 'indexed' | 'not-indexed'
  const startTime = Date.now()

  try {
    const token = await getGSCToken()

    // Check high-priority URLs first: homepage, key tools, categories
    const priorityUrls: string[] = [
      SITE,
      `${SITE}/tools`,
      `${SITE}/tools/image-compressor`,
      `${SITE}/tools/image-background-remover`,
      `${SITE}/tools/pdf-compressor`,
      `${SITE}/tools/grammar-checker`,
      `${SITE}/tools/word-counter`,
      `${SITE}/tools/age-calculator`,
      `${SITE}/tools/json-formatter`,
      `${SITE}/tools/text-to-speech`,
      `${SITE}/tools/youtube-downloader`,
      `${SITE}/tools/ai-image-generator`,
      `${SITE}/category/image-tools`,
      `${SITE}/category/pdf-tools`,
      `${SITE}/category/seo-tools`,
      `${SITE}/category/text-tools`,
      `${SITE}/category/developer-tools`,
    ]

    // Add more tool URLs from LIVE_TOOL_SLUGS
    const additionalUrls = LIVE_TOOL_SLUGS
      .filter(s => !priorityUrls.includes(`${SITE}/tools/${s}`))
      .slice(0, Math.max(0, limit - priorityUrls.length))
      .map(s => `${SITE}/tools/${s}`)

    const urlsToCheck = [...priorityUrls, ...additionalUrls].slice(0, limit)

    // GSC URL Inspection API: 2,000 queries/day free
    // Process with small delay to avoid rate limits
    const results: UrlInspectionResult[] = []
    for (const url of urlsToCheck) {
      const result = await inspectUrl(token, url)
      results.push(result)
      // Small delay to respect rate limits
      await new Promise(r => setTimeout(r, 100))
    }

    // Filter results based on type
    const filtered = filter === 'indexed'
      ? results.filter(r => r.verdict === 'PASS')
      : filter === 'not-indexed'
        ? results.filter(r => r.verdict !== 'PASS')
        : results

    // Summarize
    const indexed     = results.filter(r => r.verdict === 'PASS').length
    const notIndexed  = results.filter(r => r.verdict !== 'PASS' && r.indexingState !== 'API_ERROR').length
    const errors      = results.filter(r => r.indexingState === 'API_ERROR' || r.indexingState === 'FETCH_ERROR').length

    // Group not-indexed by reason
    const notIndexedReasons: Record<string, number> = {}
    results
      .filter(r => r.verdict !== 'PASS' && r.coverageState)
      .forEach(r => {
        const reason = r.coverageState || 'Unknown'
        notIndexedReasons[reason] = (notIndexedReasons[reason] || 0) + 1
      })

    return NextResponse.json({
      success: true,
      duration: `${((Date.now() - startTime) / 1000).toFixed(1)}s`,
      checked: results.length,
      summary: {
        indexed,
        not_indexed: notIndexed,
        api_errors: errors,
        index_rate: `${((indexed / Math.max(results.length - errors, 1)) * 100).toFixed(0)}%`,
        not_indexed_reasons: notIndexedReasons,
      },
      urls: filtered,
      note: 'GSC URL Inspection API checks up to 2,000 URLs/day. Check limit: ' + limit,
      timestamp: new Date().toISOString(),
    })

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[GSCIndexStatus] Error:', message)

    if (message.includes('credentials') || message.includes('token')) {
      return NextResponse.json({
        success: false,
        error: message,
        setup_required: true,
        setup_guide: [
          '1. Go to https://console.cloud.google.com',
          '2. Enable "Google Search Console API" and "Web Search Indexing API"',
          '3. Create a Service Account (IAM & Admin → Service Accounts)',
          '4. Download the JSON key file',
          '5. Set GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY=<full JSON content> in Vercel env vars',
          '6. In GSC → Settings → Users & Permissions → Add User with the service account email as Owner',
        ],
      }, { status: 500 })
    }

    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}
