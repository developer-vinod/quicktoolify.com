/**
 * GET  /api/admin/gsc-sitemaps?secret=... — list all sitemaps
 * POST /api/admin/gsc-sitemaps?secret=...&action=delete&sitemap=URL — delete sitemap
 * POST /api/admin/gsc-sitemaps?secret=...&action=submit&sitemap=URL — submit sitemap
 */
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const SITE_URL = 'sc-domain:quicktoolify.com'
const SITE = 'https://www.quicktoolify.com'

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
    const sa = JSON.parse(saJson) as { client_email: string; private_key: string }
    clientEmail = sa.client_email
    privateKey = sa.private_key
  }
  if (!clientEmail) clientEmail = process.env.GOOGLE_INDEXING_CLIENT_EMAIL
  if (!privateKey) privateKey = process.env.GOOGLE_INDEXING_PRIVATE_KEY?.replace(/\\n/g, '\n')
  if (!clientEmail || !privateKey) throw new Error('Service account not configured')

  const crypto = await import('crypto')
  const now = Math.floor(Date.now() / 1000)
  const payload = { iss: clientEmail, scope: 'https://www.googleapis.com/auth/webmasters', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }
  const hdr = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url')
  const bdy = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sig = crypto.createSign('RSA-SHA256').update(`${hdr}.${bdy}`).sign(privateKey, 'base64url')
  const jwt = `${hdr}.${bdy}.${sig}`
  const res = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }) })
  const data = await res.json() as { access_token?: string; error?: string }
  if (!data.access_token) throw new Error(`Token error: ${data.error}`)
  return data.access_token
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const token = await getToken()
    const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/sitemaps`, { headers: { Authorization: `Bearer ${token}` } })
    const data = await r.json() as { sitemap?: Array<{ path: string; lastSubmitted?: string; lastDownloaded?: string; isPending?: boolean; isSitemapsIndex?: boolean; contents?: Array<{ type: string; submitted: number; indexed: number }> }> }
    return NextResponse.json({ sitemaps: data.sitemap || [], total: (data.sitemap || []).length }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const action = req.nextUrl.searchParams.get('action') // 'delete' or 'submit'
  const sitemapParam = req.nextUrl.searchParams.get('sitemap') || 'sitemap.xml'
  const sitemapUrl = sitemapParam.startsWith('http') ? sitemapParam : `${SITE}/${sitemapParam}`

  try {
    const token = await getToken()
    const encodedSite = encodeURIComponent(SITE_URL)
    const encodedSitemap = encodeURIComponent(sitemapUrl)

    if (action === 'delete') {
      const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/sitemaps/${encodedSitemap}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
      return NextResponse.json({ action: 'delete', sitemap: sitemapUrl, status: r.status, success: r.status === 204 || r.status === 200 }, { headers: { 'Cache-Control': 'no-store' } })
    }

    if (action === 'submit') {
      const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/sitemaps/${encodedSitemap}`, { method: 'PUT', headers: { Authorization: `Bearer ${token}` } })
      return NextResponse.json({ action: 'submit', sitemap: sitemapUrl, status: r.status, success: r.status === 204 || r.status === 200 }, { headers: { 'Cache-Control': 'no-store' } })
    }

    return NextResponse.json({ error: 'Invalid action. Use action=delete or action=submit' }, { status: 400 })
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 })
  }
}
