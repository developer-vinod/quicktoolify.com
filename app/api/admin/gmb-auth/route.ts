import { NextRequest, NextResponse } from 'next/server'

const SCOPES = 'https://www.googleapis.com/auth/business.manage'
const REDIRECT_URI = 'https://www.quicktoolify.com/api/admin/gmb-auth'

function html(content: string): Response {
  return new Response(content, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const code  = searchParams.get('code')
  const error = searchParams.get('error')

  const clientId     = process.env.GMB_CLIENT_ID     || process.env.GOOGLE_CLIENT_ID     || process.env.BLOGGER_CLIENT_ID     || ''
  const clientSecret = process.env.GMB_CLIENT_SECRET || process.env.GOOGLE_CLIENT_SECRET || process.env.BLOGGER_CLIENT_SECRET || ''

  if (!clientId || !clientSecret) {
    return html(`<!DOCTYPE html><html><body style="font-family:sans-serif;padding:2rem;background:#0d0d1a;color:#fff">
      <h2 style="color:#f59e0b">⚙️ GMB Setup Required</h2>
      <p>Set <code>GMB_CLIENT_ID</code> and <code>GMB_CLIENT_SECRET</code> in Vercel environment variables, then redeploy.</p>
    </body></html>`)
  }

  // ── Step 2: Google redirected back with code ─────────────────────────────
  if (code) {
    if (error) {
      return html(`<!DOCTYPE html><html><body style="font-family:sans-serif;padding:2rem;background:#0d0d1a;color:#fff">
        <h2 style="color:#ef4444">❌ OAuth Error: ${error}</h2>
      </body></html>`)
    }

    try {
      // Exchange code → tokens
      const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ code, client_id: clientId, client_secret: clientSecret, redirect_uri: REDIRECT_URI, grant_type: 'authorization_code' }),
      })

      const tokenText = await tokenRes.text()
      let tokens: { access_token?: string; refresh_token?: string; error?: string; error_description?: string }
      try { tokens = JSON.parse(tokenText) } catch { return html(`<!DOCTYPE html><html><body style="background:#0d0d1a;color:#fff;padding:2rem;font-family:sans-serif"><h2 style="color:#ef4444">❌ Parse Error</h2><pre>${tokenText.slice(0,300)}</pre></body></html>`) }

      if (!tokens.access_token) {
        return html(`<!DOCTYPE html><html><body style="background:#0d0d1a;color:#fff;padding:2rem;font-family:sans-serif">
          <h2 style="color:#ef4444">❌ Token Error: ${tokens.error || 'unknown'}</h2>
          <p>${tokens.error_description || ''}</p>
          <p style="color:#9ca3af;font-size:13px">Raw: ${tokenText.slice(0,200)}</p>
        </body></html>`)
      }

      // Fetch GMB accounts
      const accRes  = await fetch('https://mybusiness.googleapis.com/v4/accounts', { headers: { Authorization: `Bearer ${tokens.access_token}` } })
      const accData = await accRes.json() as { accounts?: Array<{ name: string; accountName: string }> }
      const accounts = accData.accounts || []

      // Fetch locations for first account
      let locations: Array<{ name: string; locationName: string }> = []
      if (accounts[0]) {
        const locRes  = await fetch(`https://mybusiness.googleapis.com/v4/${accounts[0].name}/locations`, { headers: { Authorization: `Bearer ${tokens.access_token}` } })
        const locData = await locRes.json() as { locations?: Array<{ name: string; locationName: string }> }
        locations = locData.locations || []
      }

      const accountId  = accounts[0]?.name?.split('/').pop()  || 'NOT FOUND'
      const locationId = locations[0]?.name?.split('/').pop() || 'NOT FOUND'
      const refreshToken = tokens.refresh_token || 'NOT RETURNED — re-run the flow'

      return html(`<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>GMB Auth Success</title>
<style>
  body{font-family:-apple-system,sans-serif;background:#0d0d1a;color:#e5e7eb;padding:2rem;max-width:700px;margin:0 auto}
  h2{color:#10b981} h3{color:#a855f7}
  .box{background:#1e1e2e;border-radius:10px;padding:1.2rem;margin:1rem 0}
  .key{color:#f59e0b;font-family:monospace;font-size:13px;margin-bottom:5px}
  .val{color:#10b981;font-family:monospace;font-size:13px;word-break:break-all;cursor:pointer;padding:6px;border-radius:4px;border:1px solid #333}
  .val:hover{background:#10b98120}
  .warn{background:#f59e0b20;border:1px solid #f59e0b;border-radius:8px;padding:1rem;margin-top:1.5rem;color:#f59e0b;font-size:14px}
  #toast{display:none;position:fixed;bottom:1.5rem;right:1.5rem;background:#10b981;color:#fff;padding:.8rem 1.2rem;border-radius:8px;font-weight:bold}
</style>
</head>
<body>
  <h2>✅ Google Business Profile — Auth Successful!</h2>
  <p>Copy these 3 values to <strong>Vercel → Settings → Environment Variables</strong> then Redeploy.</p>

  <div class="box">
    <div class="key">GMB_REFRESH_TOKEN</div>
    <div class="val" onclick="copy(this.innerText)">${refreshToken}</div>
  </div>
  <div class="box">
    <div class="key">GMB_ACCOUNT_ID</div>
    <div class="val" onclick="copy(this.innerText)">${accountId}</div>
  </div>
  <div class="box">
    <div class="key">GMB_LOCATION_ID</div>
    <div class="val" onclick="copy(this.innerText)">${locationId}</div>
  </div>

  ${accounts.length > 0 ? `<div class="box"><h3>📍 Accounts Found</h3>${accounts.map(a=>`<div style="padding:4px 0;font-size:14px">${a.accountName} — ID: <b style="color:#10b981">${a.name.split('/').pop()}</b></div>`).join('')}</div>` : ''}
  ${locations.length > 0 ? `<div class="box"><h3>📍 Locations Found</h3>${locations.map(l=>`<div style="padding:4px 0;font-size:14px">${l.locationName} — ID: <b style="color:#10b981;cursor:pointer" onclick="copy('${l.name.split('/').pop()}')">${l.name.split('/').pop()}</b></div>`).join('')}</div>` : '<p style="color:#f59e0b">⚠️ No locations found. Make sure this Google account has a verified Google Business Profile.</p>'}

  <div class="warn">⚠️ After adding all 3 values to Vercel → Redeploy → next blog publish will auto-post to Google Search &amp; Maps.</div>

  <div id="toast">✅ Copied!</div>
  <script>
    function copy(v){navigator.clipboard.writeText(v).then(()=>{var t=document.getElementById('toast');t.style.display='block';setTimeout(()=>t.style.display='none',2000)})}
    // auto copy refresh token
    if('${refreshToken}' && '${refreshToken}' !== 'NOT RETURNED — re-run the flow'){copy('${refreshToken}')}
  </script>
</body></html>`)

    } catch (err) {
      return html(`<!DOCTYPE html><html><body style="background:#0d0d1a;color:#fff;padding:2rem;font-family:sans-serif">
        <h2 style="color:#ef4444">❌ Server Error</h2><pre>${String(err)}</pre>
      </body></html>`)
    }
  }

  // ── Step 1: Redirect to Google consent ──────────────────────────────────
  const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth')
  authUrl.searchParams.set('client_id',     clientId)
  authUrl.searchParams.set('redirect_uri',  REDIRECT_URI)
  authUrl.searchParams.set('response_type', 'code')
  authUrl.searchParams.set('scope',         SCOPES)
  authUrl.searchParams.set('access_type',   'offline')
  authUrl.searchParams.set('prompt',        'consent')
  return NextResponse.redirect(authUrl.toString())
}
