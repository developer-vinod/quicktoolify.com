import { NextRequest, NextResponse } from 'next/server'

/**
 * Google Business Profile OAuth 2.0 Flow
 *
 * Step 1: Visit  GET /api/admin/gmb-auth
 *         → redirects to Google consent screen
 *
 * Step 2: Google redirects back to  /api/admin/gmb-auth?code=xxx
 *         → exchanges code for tokens
 *         → fetches your GMB accounts + locations
 *         → displays everything you need to copy into Vercel env vars
 *
 * Env vars needed BEFORE running this flow:
 *   GMB_CLIENT_ID     — from Google Cloud Console (can reuse Blogger client)
 *   GMB_CLIENT_SECRET — from Google Cloud Console (can reuse Blogger client)
 *
 * Env vars this flow produces (copy to Vercel):
 *   GMB_REFRESH_TOKEN
 *   GMB_ACCOUNT_ID
 *   GMB_LOCATION_ID
 */

const SCOPES = 'https://www.googleapis.com/auth/business.manage'
const REDIRECT_URI = 'https://www.quicktoolify.com/api/admin/gmb-auth'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const code  = searchParams.get('code')
  const error = searchParams.get('error')
  // Google may append ?iss= parameter — safe to ignore

  // Try all possible sources for the OAuth credentials
  const clientId     = process.env.GMB_CLIENT_ID
                    || process.env.GOOGLE_CLIENT_ID
                    || process.env.BLOGGER_CLIENT_ID
  const clientSecret = process.env.GMB_CLIENT_SECRET
                    || process.env.GOOGLE_CLIENT_SECRET
                    || process.env.BLOGGER_CLIENT_SECRET

  // ── Not configured ───────────────────────────────────────────────────────
  if (!clientId || !clientSecret) {
    return new NextResponse(htmlPage('⚙️ GMB Setup Required', `
      <div class="section">
        <h2 style="color:#f59e0b">⚙️ Setup Required — 2 Steps</h2>

        <h3>Step 1 — Get Client Secret from Google Cloud</h3>
        <ol style="line-height:2">
          <li>Go to <a href="https://console.cloud.google.com/auth/clients?project=quicktoolify-472607" target="_blank" style="color:#a855f7">Google Cloud Console → Credentials</a></li>
          <li>Click your OAuth client <strong>quicktoolify-blogger</strong></li>
          <li>Under "Client secrets" → click <strong>+ Add secret</strong></li>
          <li>Copy the new secret value</li>
        </ol>

        <h3>Step 2 — Add to Vercel</h3>
        <ol style="line-height:2">
          <li>Go to <a href="https://vercel.com/dashboard" target="_blank" style="color:#a855f7">Vercel → quicktoolify-com → Settings → Environment Variables</a></li>
          <li>Add: <code style="background:#0d0d1a;padding:2px 6px;border-radius:4px">GMB_CLIENT_SECRET</code> = (paste the secret from Step 1)</li>
          <li>Click Save → then <strong>Redeploy</strong></li>
          <li>Come back to this page</li>
        </ol>

        <div class="warn-box">
          ✅ GMB_CLIENT_ID is already set. Only GMB_CLIENT_SECRET is missing.
        </div>
      </div>
    `), { headers: { 'Content-Type': 'text/html' } })
  }

  // ── Step 2: Callback — exchange code for tokens ──────────────────────────
  if (code) {
    if (error) {
      return new NextResponse(htmlPage('❌ OAuth Error', `
        <div class="error-box">
          <h2>❌ OAuth Error</h2>
          <p>${error}</p>
        </div>
      `), { headers: { 'Content-Type': 'text/html' } })
    }

    try {
      // Exchange auth code for tokens
      const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          code,
          client_id:     clientId,
          client_secret: clientSecret,
          redirect_uri:  REDIRECT_URI,
          grant_type:    'authorization_code',
        }),
      })

      const tokenText = await tokenRes.text()
      let tokens: { access_token?: string; refresh_token?: string; error?: string; error_description?: string }
      try {
        tokens = JSON.parse(tokenText)
      } catch {
        return new NextResponse(htmlPage('❌ Token Parse Error', `
          <div class="error-box">
            <h2>❌ Token Response Parse Failed</h2>
            <pre style="font-size:12px;overflow:auto;color:#f87171">${tokenText.slice(0, 500)}</pre>
          </div>
        `), { headers: { 'Content-Type': 'text/html' } })
      }

      if (tokens.error || !tokens.access_token) {
        return new NextResponse(htmlPage('❌ Token Error', `
          <div class="error-box">
            <h2>❌ Token Exchange Failed</h2>
            <p><strong>${tokens.error}</strong>: ${tokens.error_description || ''}</p>
          </div>
        `), { headers: { 'Content-Type': 'text/html' } })
      }

      // Fetch GMB accounts
      const accountsRes = await fetch(
        'https://mybusiness.googleapis.com/v4/accounts',
        { headers: { Authorization: `Bearer ${tokens.access_token}` } }
      )
      const accountsData = await accountsRes.json() as {
        accounts?: Array<{ name: string; accountName: string; type: string }>
      }
      const accounts = accountsData.accounts || []

      // Fetch locations for first account
      let locations: Array<{ name: string; locationName: string; storeCode?: string }> = []
      if (accounts.length > 0) {
        const firstAccountName = accounts[0].name // e.g. "accounts/12345"
        const locRes = await fetch(
          `https://mybusiness.googleapis.com/v4/${firstAccountName}/locations`,
          { headers: { Authorization: `Bearer ${tokens.access_token}` } }
        )
        const locData = await locRes.json() as {
          locations?: Array<{ name: string; locationName: string; storeCode?: string }>
        }
        locations = locData.locations || []
      }

      // Parse IDs
      const firstAccount  = accounts[0]
      const firstLocation = locations[0]
      const accountId  = firstAccount?.name?.split('/').pop()  || ''
      const locationId = firstLocation?.name?.split('/').pop() || ''

      // Build accounts table HTML
      const accountsTable = accounts.map(a => `
        <tr>
          <td>${a.accountName}</td>
          <td style="font-family:monospace;color:#10b981">${a.name.split('/').pop()}</td>
          <td>${a.type}</td>
        </tr>
      `).join('')

      const locationsTable = locations.map(l => `
        <tr>
          <td>${l.locationName}</td>
          <td style="font-family:monospace;color:#10b981;cursor:pointer"
              onclick="copy('${l.name.split('/').pop()}')"
              title="Click to copy">${l.name.split('/').pop()}</td>
        </tr>
      `).join('')

      return new NextResponse(htmlPage('✅ GMB Auth Success', `
        <div class="success-box">
          <h2 style="color:#10b981;margin-top:0">✅ Google Business Profile — Auth Successful!</h2>
          <p>Copy the values below into your Vercel environment variables.</p>
        </div>

        <div class="section">
          <h3>📋 Copy these 3 values to Vercel → Settings → Environment Variables</h3>

          <div class="env-row">
            <div class="env-key">GMB_REFRESH_TOKEN</div>
            <div class="env-val" onclick="copy(this.innerText)" title="Click to copy">
              ${tokens.refresh_token || '⚠️ No refresh token returned — re-run the flow (refresh tokens are only returned on first authorization)'}
            </div>
          </div>

          <div class="env-row">
            <div class="env-key">GMB_ACCOUNT_ID</div>
            <div class="env-val" onclick="copy('${accountId}')" title="Click to copy">
              ${accountId || '(not found)'}
            </div>
          </div>

          <div class="env-row">
            <div class="env-key">GMB_LOCATION_ID</div>
            <div class="env-val" onclick="copy('${locationId}')" title="Click to copy">
              ${locationId || '(not found — see locations table below)'}
            </div>
          </div>
        </div>

        ${accounts.length > 0 ? `
        <div class="section">
          <h3>📍 Your GMB Accounts</h3>
          <table>
            <thead><tr><th>Name</th><th>Account ID</th><th>Type</th></tr></thead>
            <tbody>${accountsTable}</tbody>
          </table>
        </div>` : ''}

        ${locations.length > 0 ? `
        <div class="section">
          <h3>📍 Locations (click Location ID to copy)</h3>
          <table>
            <thead><tr><th>Business Name</th><th>Location ID</th></tr></thead>
            <tbody>${locationsTable}</tbody>
          </table>
        </div>` : `
        <div class="section">
          <p style="color:#f59e0b">⚠️ No locations found for the first account. Make sure your Google account has a verified Google Business Profile.</p>
        </div>`}

        <div class="warn-box">
          ⚠️ After adding all 3 env vars to Vercel, go to <strong>Deployments → Redeploy</strong> to apply them.
          Then each blog publish will automatically post to Google Search &amp; Maps.
        </div>

        <div id="toast" style="display:none;position:fixed;bottom:2rem;right:2rem;background:#10b981;color:#fff;padding:1rem 1.5rem;border-radius:8px;font-weight:bold">
          ✅ Copied!
        </div>
        <script>
          function copy(val) {
            navigator.clipboard.writeText(val).then(() => {
              const t = document.getElementById('toast')
              t.style.display = 'block'
              setTimeout(() => t.style.display = 'none', 2000)
            })
          }
          // Auto-copy refresh token
          ${tokens.refresh_token ? `copy('${tokens.refresh_token}')` : ''}
        </script>
      `), { headers: { 'Content-Type': 'text/html' } })

    } catch (err) {
      return new NextResponse(`<pre>Error: ${err}</pre>`, {
        status: 500,
        headers: { 'Content-Type': 'text/html' },
      })
    }
  }

  // ── Step 1: Redirect to Google consent screen ────────────────────────────
  const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth')
  authUrl.searchParams.set('client_id',     clientId)
  authUrl.searchParams.set('redirect_uri',  REDIRECT_URI)
  authUrl.searchParams.set('response_type', 'code')
  authUrl.searchParams.set('scope',         SCOPES)
  authUrl.searchParams.set('access_type',   'offline')
  authUrl.searchParams.set('prompt',        'consent') // always returns refresh_token

  return NextResponse.redirect(authUrl.toString())
}

// ── Shared HTML wrapper ──────────────────────────────────────────────────────
function htmlPage(title: string, body: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <title>${title}</title>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <style>
    * { box-sizing: border-box; }
    body { font-family: -apple-system, sans-serif; padding: 2rem; background: #0d0d1a; color: #e5e7eb; max-width: 800px; margin: 0 auto; }
    h3 { color: #a855f7; }
    .success-box { background: #10b98120; border: 2px solid #10b981; border-radius: 12px; padding: 1.5rem; margin-bottom: 1.5rem; }
    .error-box   { background: #ef444420; border: 2px solid #ef4444; border-radius: 12px; padding: 1.5rem; margin-bottom: 1.5rem; }
    .warn-box    { background: #f59e0b20; border: 1px solid #f59e0b; border-radius: 8px; padding: 1rem; margin-top: 1.5rem; color: #f59e0b; font-size: 14px; }
    .section     { background: #1e1e2e; border-radius: 12px; padding: 1.5rem; margin-bottom: 1.5rem; }
    .env-row     { background: #0d0d1a; border: 1px solid #333; border-radius: 8px; padding: 1rem; margin: 0.75rem 0; }
    .env-key     { color: #f59e0b; font-family: monospace; font-size: 13px; margin-bottom: 6px; }
    .env-val     { color: #10b981; font-family: monospace; font-size: 13px; word-break: break-all; cursor: pointer; padding: 4px; border-radius: 4px; }
    .env-val:hover { background: #10b98120; }
    table        { width: 100%; border-collapse: collapse; font-size: 14px; }
    th           { background: #1e293b; padding: 10px; text-align: left; color: #a855f7; }
    td           { padding: 10px; border-bottom: 1px solid #333; }
  </style>
</head>
<body>
  ${body}
</body>
</html>`
}
