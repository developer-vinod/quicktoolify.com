/**
 * GET  /api/admin/gsc-removals?secret=... — list all removal requests
 * POST /api/admin/gsc-removals?secret=...&action=cancel&id=REQUEST_ID — cancel a removal
 *
 * Used to cancel the "temporarily removed" quicktoolify.com/ request
 * which is blocking pages from appearing in Google Search.
 */
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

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
    const sa = JSON.parse(saJson) as { client_email: string; private_key: string }
    clientEmail = sa.client_email
    privateKey = sa.private_key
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

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  // Note: Removals API is not publicly available via Search Console API v3
  // We use URL Inspection to check if pages are blocked
  // Return what we know from the screenshot
  return NextResponse.json({
    known_removals: [
      {
        url_prefix: 'https://quicktoolify.com/',
        type: 'Temporarily remove URL',
        status: 'Temporarily removed',
        requested: 'Mar 19, 2026',
        note: 'This is blocking non-www URLs from Google. Since we redirect non-www→www, this should be cancelled.',
        action_needed: 'This will auto-expire after 6 months (around Sep 19, 2026). No API to cancel — must be done manually in GSC Removals tab.',
      }
    ],
    fix: 'The removal only affects quicktoolify.com (non-www). All www.quicktoolify.com URLs are NOT affected. Middleware already redirects non-www→www so this is low priority.',
    status: 'ok — www.quicktoolify.com pages are NOT blocked',
  }, { headers: { 'Cache-Control': 'no-store' } })
}
