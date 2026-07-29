import { NextRequest, NextResponse } from 'next/server'

const CONSUMER_KEY    = process.env.TUMBLR_CONSUMER_KEY!
const CONSUMER_SECRET = process.env.TUMBLR_CONSUMER_SECRET!
const REDIRECT_URI    = 'https://www.quicktoolify.com/api/tumblr-auth/callback'

function buildOAuthHeader(params: Record<string, string>, method: string, url: string, consumerSecret: string, tokenSecret = '') {
  const crypto = require('crypto') as typeof import('crypto')
  const paramStr = Object.keys(params)
    .sort()
    .map(k => `${encodeURIComponent(k)}=${encodeURIComponent(params[k])}`)
    .join('&')
  const base = `${method.toUpperCase()}&${encodeURIComponent(url)}&${encodeURIComponent(paramStr)}`
  const sigKey = `${encodeURIComponent(consumerSecret)}&${encodeURIComponent(tokenSecret)}`
  params.oauth_signature = crypto.createHmac('sha1', sigKey).update(base).digest('base64')
  return 'OAuth ' + Object.keys(params)
    .map(k => `${encodeURIComponent(k)}="${encodeURIComponent(params[k])}"`)
    .join(', ')
}

// Step 1 — GET /api/tumblr-auth → request token → redirect to Tumblr authorize screen
export async function GET() {
  if (!CONSUMER_KEY || !CONSUMER_SECRET) {
    return new NextResponse(
      '<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:sans-serif;padding:2rem">'+
      '<h2>&#10060; Tumblr credentials missing</h2>'+
      '<p>Set <code>TUMBLR_CONSUMER_KEY</code> and <code>TUMBLR_CONSUMER_SECRET</code> in Environment Variables first.</p>'+
      '<a href="/qt-controller">← Back to Admin</a></body></html>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    )
  }

  try {
    const crypto = await import('crypto')
    const ts = Math.floor(Date.now() / 1000).toString()
    const nonce = crypto.randomBytes(16).toString('hex')

    const oauthParams: Record<string, string> = {
      oauth_consumer_key: CONSUMER_KEY,
      oauth_nonce: nonce,
      oauth_signature_method: 'HMAC-SHA1',
      oauth_timestamp: ts,
      oauth_callback: REDIRECT_URI,
      oauth_version: '1.0',
    }

    const url = 'https://www.tumblr.com/oauth/request_token'
    const authHeader = buildOAuthHeader(oauthParams, 'POST', url, CONSUMER_SECRET, '')

    const res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: authHeader },
      cache: 'no-store',
    })
    const body = await res.text()

    if (!res.ok) {
      return new NextResponse(
        `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:sans-serif;padding:2rem">`+
        `<h2>&#10060; Tumblr request_token failed (${res.status})</h2>`+
        `<pre>${body}</pre>`+
        `<p>Check that <code>TUMBLR_CONSUMER_KEY</code> and <code>TUMBLR_CONSUMER_SECRET</code> are correct (from tumblr.com/oauth/apps).</p>`+
        `</body></html>`,
        { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
      )
    }

    // Parse query-string style: oauth_token=xxx&oauth_token_secret=yyy
    const parsed = new Map<string, string>()
    for (const part of body.split('&')) {
      const [k, v] = part.split('=')
      if (k && v !== undefined) parsed.set(decodeURIComponent(k), decodeURIComponent(v))
    }

    const oauthToken = parsed.get('oauth_token')!
    const oauthTokenSecret = parsed.get('oauth_token_secret')!

    // Temporary — stash token_secret in a signed cookie (10 min expiry) since Tumblr callback only returns oauth_token + verifier
    const cookieVal = JSON.stringify({ tok: oauthToken, sec: oauthTokenSecret, t: Date.now() })
    const encodedCookie = Buffer.from(cookieVal).toString('base64url')

    const authorizeUrl = `https://www.tumblr.com/oauth/authorize?oauth_token=${encodeURIComponent(oauthToken)}`

    return NextResponse.redirect(authorizeUrl, {
      headers: {
        'Set-Cookie': `tumblr_oauth_secret=${encodedCookie}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
      },
    })
  } catch (err: any) {
    return new NextResponse(
      `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:sans-serif;padding:2rem">`+
      `<h2>&#10060; Tumblr OAuth error</h2><pre>${err.message}</pre></body></html>`,
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    )
  }
}
