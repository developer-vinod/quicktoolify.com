import { NextRequest, NextResponse } from 'next/server'

const CONSUMER_KEY    = process.env.TUMBLR_CONSUMER_KEY!
const CONSUMER_SECRET = process.env.TUMBLR_CONSUMER_SECRET!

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

async function saveToVercel(envName: string, value: string, accessToken: string, teamId?: string, projectId?: string) {
  try {
    const url = `https://api.vercel.com/v10/projects/${projectId ? projectId + '/' : ''}env/${encodeURIComponent(envName)}`
    const res = await fetch(url + (teamId ? `?teamId=${teamId}` : ''), {
      method: 'PATCH',
      headers: { 'Authorization': `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        value,
        type: 'encrypted',
        target: ['production', 'preview', 'development'],
      }),
    })
    return res.ok
  } catch {
    return false
  }
}

// Step 2 — Tumblr redirects user here with ?oauth_token=xxx&oauth_verifier=yyy
export async function GET(req: NextRequest) {
  const search = req.nextUrl.searchParams
  const error = search.get('error')
  const denied = search.get('denied')
  const oauthToken = search.get('oauth_token')
  const oauthVerifier = search.get('oauth_verifier')

  if (error || denied) {
    return new NextResponse(
      '<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:sans-serif;padding:2rem">'+
      '<h2>&#10060; Tumblr OAuth cancelled / error</h2>'+
      `<p>${error || 'User denied authorization'}</p>`+
      '<p><a href="/api/tumblr-auth">Try again</a> | <a href="/qt-controller">← Back to Admin</a></p>'+
      '</body></html>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    )
  }

  if (!oauthToken || !oauthVerifier) {
    return new NextResponse(
      '<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:sans-serif;padding:2rem">'+
      '<h2>&#10060; Invalid callback from Tumblr — missing oauth_token or oauth_verifier</h2>'+
      '<a href="/api/tumblr-auth">Try again</a></body></html>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    )
  }

  // Retrieve token_secret from cookie we stashed earlier
  let tokenSecret = ''
  try {
    const cookie = req.cookies.get('tumblr_oauth_secret')?.value || ''
    if (!cookie) throw new Error('Missing tumblr_oauth_secret cookie')
    const raw = JSON.parse(Buffer.from(cookie, 'base64url').toString('utf8'))
    if (raw.tok !== oauthToken) throw new Error('Stashed oauth_token mismatch')
    tokenSecret = raw.sec
  } catch (err: any) {
    return new NextResponse(
      `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:sans-serif;padding:2rem">`+
      `<h2>&#10060; Could not recover request secret (cookie expired?)</h2><pre>${err.message}</pre>`+
      `<p><a href="/api/tumblr-auth">Start over</a></p></body></html>`,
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
      oauth_token: oauthToken,
      oauth_verifier: oauthVerifier,
      oauth_version: '1.0',
    }

    const url = 'https://www.tumblr.com/oauth/access_token'
    const authHeader = buildOAuthHeader(oauthParams, 'POST', url, CONSUMER_SECRET, tokenSecret)

    const res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: authHeader },
      cache: 'no-store',
    })
    const body = await res.text()

    if (!res.ok) {
      return new NextResponse(
        `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:sans-serif;padding:2rem">`+
        `<h2>&#10060; Tumblr access_token failed (${res.status})</h2><pre>${body}</pre>`+
        `<p><a href="/api/tumblr-auth">Try again</a></p></body></html>`,
        { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
      )
    }

    const parsed = new Map<string, string>()
    for (const part of body.split('&')) {
      const [k, v] = part.split('=')
      if (k && v !== undefined) parsed.set(decodeURIComponent(k), decodeURIComponent(v))
    }
    const accessTok   = parsed.get('oauth_token')!
    const accessSec   = parsed.get('oauth_token_secret')!

    // Also auto-fetch default blog name for convenience
    let blogNameHint = ''
    try {
      const infoTs = Math.floor(Date.now() / 1000).toString()
      const infoNonce = crypto.randomBytes(16).toString('hex')
      const infoParams: Record<string, string> = {
        oauth_consumer_key: CONSUMER_KEY,
        oauth_nonce: infoNonce,
        oauth_signature_method: 'HMAC-SHA1',
        oauth_timestamp: infoTs,
        oauth_token: accessTok,
        oauth_version: '1.0',
      }
      const infoUrl = 'https://api.tumblr.com/v2/user/info'
      const infoHeader = buildOAuthHeader({...infoParams}, 'GET', infoUrl, CONSUMER_SECRET, accessSec)
      const infoRes = await fetch(infoUrl, { method: 'GET', headers: { Authorization: infoHeader }, cache: 'no-store' })
      const infoData = await infoRes.json() as any
      blogNameHint = infoData?.response?.user?.blogs?.[0]?.name || ''
    } catch {}

    // Try auto-save to Vercel if access token set
    let autoSaved = false
    const va = process.env.VERCEL_ACCESS_TOKEN || process.env.VERCEL_TOKEN
    const vProjectId = process.env.VERCEL_PROJECT_ID
    const vTeamId = process.env.VERCEL_TEAM_ID
    if (va && vProjectId) {
      const r1 = await saveToVercel('TUMBLR_ACCESS_TOKEN',   accessTok,   va, vTeamId, vProjectId)
      const r2 = await saveToVercel('TUMBLR_ACCESS_SECRET', accessSec,   va, vTeamId, vProjectId)
      if (blogNameHint) await saveToVercel('TUMBLR_BLOG_NAME', blogNameHint, va, vTeamId, vProjectId)
      autoSaved = r1 && r2
    }

    return new NextResponse(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tumblr OAuth Complete</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
         max-width: 720px; margin: 3rem auto; padding: 1.5rem;
         background: #0f172a; color: #e2e8f0; line-height: 1.5; }
  .card { background: #064e3b; border: 2px solid #10b981; border-radius: 16px; padding: 2rem; margin-bottom: 2rem; }
  h1 { color: #10b981; margin: 0 0 0.5rem; font-size: 1.6rem; }
  h2 { color: #fcd34d; margin: 0 0 1rem; font-size: 1.1rem; }
  pre { background: #000; padding: 1rem; border-radius: 8px;
        overflow-x: auto; color: #a7f3d0; word-break: break-all; white-space: pre-wrap; }
  .step { background: #1e293b; padding: 1rem 1.25rem; border-radius: 12px; margin-bottom: 1rem; border-left: 4px solid #6366f1; }
  .success { border-left-color: #10b981; background: #052e22; }
  .warn { border-left-color: #f59e0b; background: #292524; }
  a { color: #7dd3fc; }
  code { background: #1e293b; padding: 2px 6px; border-radius: 4px; color: #fcd34d; }
  button { margin-top: 0.75rem; padding: 0.5rem 1rem; background: #6366f1; color: white;
           border: none; border-radius: 8px; cursor: pointer; font-weight: 600; }
</style>
</head>
<body>
  <div class="card success">
    <h1>&#9989; Tumblr OAuth Complete!</h1>
    <p>Tumblr tokens obtained successfully. Copy & save the below 3 values to Vercel Environment Variables.</p>
    ${autoSaved ? '<h2>&#128190; Auto-saved to Vercel (VERCEL_ACCESS_TOKEN found)! Redeploy now...</h2>' : '<h2>&#9888;&#65039; Manual save required (VERCEL_ACCESS_TOKEN not set)</h2>'}
  </div>

  <div class="step success">
    <strong>TUMBLR_ACCESS_TOKEN</strong> (30min non-expiring user access token):
    <pre id="tok">${accessTok}</pre>
  </div>

  <div class="step success">
    <strong>TUMBLR_ACCESS_SECRET</strong> (OAuth1 secret — pair with above):
    <pre id="sec">${accessSec}</pre>
  </div>

  ${blogNameHint ? `<div class="step warn">
    <strong>&#128221; TUMBLR_BLOG_NAME (auto-detected first blog)</strong>:
    <pre id="bn">${blogNameHint}</pre>
    <p style="margin:0.5rem 0 0">If this is not the blog you want to post to, replace with the correct blog name (without .tumblr.com).</p>
  </div>` : ''}

  <div class="step warn">
    <h2>&#128073; Next Steps</h2>
    <ol style="padding-left:1.25rem">
      <li>Copy above 3 (or 2) values into <code>Vercel → Project Settings → Environment Variables</code></li>
      <li>Set each one with Production + Preview + Development ticked</li>
      <li>After saving, go to <strong>Deployments → Latest → Redeploy</strong> — <em>uncheck "Use existing Build Cache"</em></li>
      <li>Once redeployed, any new blog publish will auto-post to Tumblr!</li>
    </ol>
    <p>Note: Already set in local <code>.env</code> file with current consumer key/secret. Just paste Access Token & Secret.</p>
  </div>

  <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:1.5rem">
    <a href="/qt-controller"><button style="background:#10b981">&#8592; Back to Admin</button></a>
    <a href="/api/tumblr-auth"><button style="background:#475569">Re-authorize</button></a>
  </div>
</body>
</html>`.trim(),
    {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Set-Cookie': 'tumblr_oauth_secret=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0',
      },
    },
  )
  } catch (err: any) {
    return new NextResponse(
      `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:sans-serif;padding:2rem;background:#0f172a;color:#e2e8f0">`+
      `<h2 style="color:#f87171">&#10060; Tumblr OAuth Error</h2><pre>${err.stack || err.message}</pre>`+
      `<a href="/api/tumblr-auth">Start over</a></body></html>`,
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    )
  }
}
