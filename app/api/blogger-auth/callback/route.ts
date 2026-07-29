import { NextRequest, NextResponse } from 'next/server'

const CLIENT_ID = process.env.BLOGGER_CLIENT_ID!
const CLIENT_SECRET = process.env.BLOGGER_CLIENT_SECRET!
const REDIRECT_URI = 'https://www.quicktoolify.com/api/blogger-auth/callback'
const VERCEL_TOKEN = process.env.VERCEL_ACCESS_TOKEN
const VERCEL_PROJECT_ID = 'prj_aJVzNpLX84bZLQOPQZiIm0A7M0MZ'
const VERCEL_TEAM_ID = 'team_m94Jjz6pS6O4Zo5St8jI2Lgj'

// Step 2 — GET /api/blogger-auth/callback?code=xxx
// Exchanges code for tokens, saves refresh token to Vercel env
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const error = searchParams.get('error')

  if (error) {
    return new NextResponse(`
      <!DOCTYPE html><html><head><meta charset="UTF-8"></head><body>
      <h2>&#10060; Authorization failed</h2>
      <p>Error: ${error}</p>
      <a href="/api/blogger-auth">Try again</a>
      </body></html>
    `, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
  }

  if (!code) {
    return new NextResponse('<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body><h2>&#10060; No authorization code received</h2></body></html>', {
      headers: { 'Content-Type': 'text/html; charset=utf-8' }
    })
  }

  try {
    // Exchange code for tokens
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        redirect_uri: REDIRECT_URI,
        grant_type: 'authorization_code',
      }),
    })

    const tokens = await tokenRes.json() as {
      access_token?: string
      refresh_token?: string
      error?: string
      error_description?: string
    }

    if (!tokens.refresh_token) {
      return new NextResponse(`
        <!DOCTYPE html><html><head><meta charset="UTF-8"></head><body>
        <h2>&#10060; No refresh token received</h2>
        <p>Error: ${tokens.error || 'unknown'} — ${tokens.error_description || ''}</p>
        <p>Try visiting <a href="/api/blogger-auth">/api/blogger-auth</a> again</p>
        </body></html>
      `, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
    }

    // Save refresh token to Vercel env (update existing BLOGGER_REFRESH_TOKEN)
    let savedToVercel = false
    if (VERCEL_TOKEN) {
      // Get existing env var ID
      const listRes = await fetch(
        `https://api.vercel.com/v10/projects/${VERCEL_PROJECT_ID}/env?teamId=${VERCEL_TEAM_ID}`,
        { headers: { Authorization: `Bearer ${VERCEL_TOKEN}` } }
      )
      const listData = await listRes.json() as { envs: Array<{ id: string; key: string }> }
      const existing = listData.envs?.find(e => e.key === 'BLOGGER_REFRESH_TOKEN')

      if (existing) {
        const updateRes = await fetch(
          `https://api.vercel.com/v10/projects/${VERCEL_PROJECT_ID}/env/${existing.id}?teamId=${VERCEL_TEAM_ID}`,
          {
            method: 'PATCH',
            headers: {
              Authorization: `Bearer ${VERCEL_TOKEN}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              value: tokens.refresh_token,
              type: 'sensitive',
              target: ['production', 'preview'],
            }),
          }
        )
        savedToVercel = updateRes.ok
      }
    }

    // Also test the token works
    const testRes = await fetch('https://www.googleapis.com/blogger/v3/blogs/self/posts', {
      headers: { Authorization: `Bearer ${tokens.access_token}` }
    })

    return new NextResponse(`
      <!DOCTYPE html>
      <html>
      <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Blogger OAuth Success</title>
      <style>body{font-family:sans-serif;max-width:600px;margin:40px auto;padding:20px}
      .ok{color:green;font-weight:bold}.token{background:#f0f0f0;padding:10px;word-break:break-all;font-size:12px;border-radius:6px}
      .box{border:2px solid green;border-radius:8px;padding:20px;margin:10px 0}</style>
      </head>
      <body>
        <h1>✅ Blogger OAuth Complete!</h1>
        <div class="box">
          <p class="ok">✅ Refresh token obtained successfully!</p>
          <p class="ok">${savedToVercel ? '✅ Auto-saved to Vercel env' : '⚠️ Manual save required (VERCEL_ACCESS_TOKEN not set)'}</p>
          <p><strong>Refresh Token:</strong></p>
          <div class="token">${tokens.refresh_token}</div>
        </div>
        <p>🔄 <strong>Redeploy Vercel</strong> for the new token to take effect.</p>
        <p><a href="/qt-controller">← Back to Admin</a></p>
      </body>
      </html>
    `, { headers: { 'Content-Type': 'text/html' } })

  } catch (err: any) {
    return new NextResponse(`<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body><h2>&#10060; Error: ${err.message}</h2></body></html>`, {
      headers: { 'Content-Type': 'text/html; charset=utf-8' }
    })
  }
}
