import { NextRequest, NextResponse } from 'next/server'

// Step 2 — Google redirects here with ?code=...
// This exchanges the code for access_token + refresh_token
// and displays them so you can save to Vercel env
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const code = searchParams.get('code')
  const error = searchParams.get('error')

  if (error) {
    return new NextResponse(`
      <html><body style="font-family:sans-serif;padding:40px;background:#fff1f0">
        <h2 style="color:#dc2626">❌ Auth Error</h2>
        <p>${error}</p>
        <a href="/api/blogger-auth">Try again</a>
      </body></html>
    `, { headers: { 'Content-Type': 'text/html' } })
  }

  if (!code) {
    return new NextResponse('No code received', { status: 400 })
  }

  const clientId = process.env.BLOGGER_CLIENT_ID || ''
  const clientSecret = process.env.BLOGGER_CLIENT_SECRET || ''

  // Exchange code for tokens
  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: 'https://www.quicktoolify.com/api/blogger-auth/callback',
      grant_type: 'authorization_code',
    }),
  })

  const tokens = await tokenRes.json() as {
    access_token?: string
    refresh_token?: string
    error?: string
    error_description?: string
  }

  if (tokens.error || !tokens.refresh_token) {
    return new NextResponse(`
      <html><body style="font-family:sans-serif;padding:40px;background:#fff1f0">
        <h2 style="color:#dc2626">❌ Token Exchange Failed</h2>
        <p><b>Error:</b> ${tokens.error}</p>
        <p><b>Description:</b> ${tokens.error_description}</p>
        <a href="/api/blogger-auth">Try again</a>
      </body></html>
    `, { headers: { 'Content-Type': 'text/html' } })
  }

  // Auto-save to Vercel env via API
  let autoSaveStatus = 'Not attempted'
  const vercelToken = process.env.VERCEL_ACCESS_TOKEN
  const projectId = 'prj_aJVzNpLX84bZLQOPQZiIm0A7M0MZ'
  const teamId = 'team_m94Jjz6pS6O4Zo5St8jI2Lgj'

  if (vercelToken && tokens.refresh_token) {
    try {
      // Get existing env var ID for BLOGGER_REFRESH_TOKEN
      const listRes = await fetch(
        `https://api.vercel.com/v10/projects/${projectId}/env?teamId=${teamId}`,
        { headers: { Authorization: `Bearer ${vercelToken}` } }
      )
      const list = await listRes.json() as { envs: Array<{ id: string; key: string }> }
      const existing = list.envs.find(e => e.key === 'BLOGGER_REFRESH_TOKEN')

      if (existing) {
        const patchRes = await fetch(
          `https://api.vercel.com/v10/projects/${projectId}/env/${existing.id}?teamId=${teamId}`,
          {
            method: 'PATCH',
            headers: { Authorization: `Bearer ${vercelToken}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ value: tokens.refresh_token, type: 'sensitive', target: ['production', 'preview'] }),
          }
        )
        autoSaveStatus = patchRes.ok ? '✅ Auto-saved to Vercel!' : `❌ Save failed: ${patchRes.status}`
      }
    } catch (e) {
      autoSaveStatus = `❌ Error: ${e}`
    }
  }

  return new NextResponse(`
    <html>
    <head><title>Blogger OAuth Success</title></head>
    <body style="font-family:sans-serif;padding:40px;max-width:700px;margin:0 auto">
      <h2 style="color:#16a34a">✅ Blogger OAuth Success!</h2>
      <p style="color:#374151">Copy the refresh token below and save it to Vercel as <code>BLOGGER_REFRESH_TOKEN</code></p>

      <div style="background:#f0fdf4;border:2px solid #16a34a;border-radius:8px;padding:20px;margin:20px 0">
        <p style="margin:0 0 8px;font-weight:bold;color:#15803d">BLOGGER_REFRESH_TOKEN:</p>
        <code style="word-break:break-all;font-size:13px;color:#1e293b">${tokens.refresh_token}</code>
      </div>

      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin:16px 0">
        <p style="margin:0;font-weight:600">Auto-save status: ${autoSaveStatus}</p>
      </div>

      ${autoSaveStatus.includes('Auto-saved') ? `
      <div style="background:#dbeafe;border:1px solid #3b82f6;border-radius:8px;padding:16px;margin:16px 0">
        <p style="margin:0;color:#1d4ed8">✅ Token saved! Now redeploy Vercel to pick up the new env var.</p>
      </div>
      ` : `
      <p style="color:#6b7280">Manually add this to Vercel Environment Variables as <b>BLOGGER_REFRESH_TOKEN</b> then redeploy.</p>
      `}

      <a href="/qt-controller" style="background:#f97316;color:white;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold">
        ← Back to Admin Dashboard
      </a>
    </body>
    </html>
  `, { headers: { 'Content-Type': 'text/html' } })
}
