import { NextRequest, NextResponse } from 'next/server'

const CLIENT_ID = process.env.PINTEREST_APP_ID || '1561292'
const CLIENT_SECRET = process.env.PINTEREST_APP_SECRET!
const REDIRECT_URI = 'https://www.quicktoolify.com/api/pinterest-auth/callback'
const VERCEL_TOKEN = process.env.VERCEL_ACCESS_TOKEN
const VERCEL_PROJECT_ID = 'prj_aJVzNpLX84bZLQOPQZiIm0A7M0MZ'
const VERCEL_TEAM_ID = 'team_m94Jjz6pS6O4Zo5St8jI2Lgj'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const error = searchParams.get('error')

  if (error) {
    return new NextResponse(`<h2>❌ Pinterest auth failed: ${error}</h2>
      <a href="/api/pinterest-auth">Try again</a>`, 
      { headers: { 'Content-Type': 'text/html' } })
  }

  if (!code) {
    return new NextResponse('<h2>❌ No code received</h2>', 
      { headers: { 'Content-Type': 'text/html' } })
  }

  try {
    // Exchange code for access token
    const credentials = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64')
    
    const tokenRes = await fetch('https://api.pinterest.com/v5/oauth/token', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: REDIRECT_URI,
      }),
    })

    const tokens = await tokenRes.json() as {
      access_token?: string
      refresh_token?: string
      token_type?: string
      expires_in?: number
      error?: string
      message?: string
    }

    if (!tokens.access_token) {
      return new NextResponse(`
        <h2>❌ No access token received</h2>
        <p>Error: ${tokens.error || tokens.message || 'unknown'}</p>
        <a href="/api/pinterest-auth">Try again</a>
      `, { headers: { 'Content-Type': 'text/html' } })
    }

    // Save tokens to Vercel env
    let savedAccess = false
    let savedRefresh = false

    if (VERCEL_TOKEN) {
      const listRes = await fetch(
        `https://api.vercel.com/v10/projects/${VERCEL_PROJECT_ID}/env?teamId=${VERCEL_TEAM_ID}`,
        { headers: { Authorization: `Bearer ${VERCEL_TOKEN}` } }
      )
      const listData = await listRes.json() as { envs: Array<{ id: string; key: string }> }
      const envs = listData.envs || []

      // Update or create PINTEREST_ACCESS_TOKEN
      const existingAccess = envs.find(e => e.key === 'PINTEREST_ACCESS_TOKEN')
      if (existingAccess) {
        const r = await fetch(
          `https://api.vercel.com/v10/projects/${VERCEL_PROJECT_ID}/env/${existingAccess.id}?teamId=${VERCEL_TEAM_ID}`,
          {
            method: 'PATCH',
            headers: { Authorization: `Bearer ${VERCEL_TOKEN}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ value: tokens.access_token, type: 'sensitive', target: ['production', 'preview'] }),
          }
        )
        savedAccess = r.ok
      } else {
        const r = await fetch(
          `https://api.vercel.com/v10/projects/${VERCEL_PROJECT_ID}/env?teamId=${VERCEL_TEAM_ID}`,
          {
            method: 'POST',
            headers: { Authorization: `Bearer ${VERCEL_TOKEN}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ key: 'PINTEREST_ACCESS_TOKEN', value: tokens.access_token, type: 'sensitive', target: ['production', 'preview'] }),
          }
        )
        savedAccess = r.ok
      }

      // Save refresh token if present
      if (tokens.refresh_token) {
        const existingRefresh = envs.find(e => e.key === 'PINTEREST_REFRESH_TOKEN')
        if (existingRefresh) {
          const r = await fetch(
            `https://api.vercel.com/v10/projects/${VERCEL_PROJECT_ID}/env/${existingRefresh.id}?teamId=${VERCEL_TEAM_ID}`,
            {
              method: 'PATCH',
              headers: { Authorization: `Bearer ${VERCEL_TOKEN}`, 'Content-Type': 'application/json' },
              body: JSON.stringify({ value: tokens.refresh_token, type: 'sensitive', target: ['production', 'preview'] }),
            }
          )
          savedRefresh = r.ok
        } else {
          const r = await fetch(
            `https://api.vercel.com/v10/projects/${VERCEL_PROJECT_ID}/env?teamId=${VERCEL_TEAM_ID}`,
            {
              method: 'POST',
              headers: { Authorization: `Bearer ${VERCEL_TOKEN}`, 'Content-Type': 'application/json' },
              body: JSON.stringify({ key: 'PINTEREST_REFRESH_TOKEN', value: tokens.refresh_token, type: 'sensitive', target: ['production', 'preview'] }),
            }
          )
          savedRefresh = r.ok
        }
      }
    }

    // Test — get user profile
    const profileRes = await fetch('https://api.pinterest.com/v5/user_account', {
      headers: { Authorization: `Bearer ${tokens.access_token}` }
    })
    const profile = await profileRes.json() as { username?: string; business_name?: string }

    return new NextResponse(`
      <!DOCTYPE html>
      <html>
      <head><title>Pinterest OAuth Success</title>
      <style>
        body{font-family:sans-serif;max-width:600px;margin:40px auto;padding:20px}
        .ok{color:green;font-weight:bold}
        .token{background:#f0f0f0;padding:10px;word-break:break-all;font-size:11px;border-radius:6px;margin:8px 0}
        .box{border:2px solid #e60023;border-radius:8px;padding:20px;margin:10px 0}
        h1{color:#e60023}
      </style>
      </head>
      <body>
        <h1>✅ Pinterest OAuth Complete!</h1>
        <div class="box">
          <p class="ok">✅ Access token obtained!</p>
          <p class="${savedAccess ? 'ok' : ''}">${savedAccess ? '✅ Auto-saved to Vercel env' : '⚠️ Manual save needed'}</p>
          ${tokens.refresh_token ? `<p class="${savedRefresh ? 'ok' : ''}"> ${savedRefresh ? '✅ Refresh token saved' : '⚠️ Refresh token not saved'}</p>` : ''}
          ${profile.username ? `<p>Pinterest user: <strong>${profile.username}</strong></p>` : ''}
          <p><strong>Access Token:</strong></p>
          <div class="token">${tokens.access_token}</div>
          ${tokens.refresh_token ? `<p><strong>Refresh Token:</strong></p><div class="token">${tokens.refresh_token}</div>` : ''}
          <p><small>Expires in: ${tokens.expires_in ? Math.round(tokens.expires_in / 86400) + ' days' : 'unknown'}</small></p>
        </div>
        <p>🔄 <strong>Redeploy Vercel</strong> for the new token to take effect.</p>
        <p><a href="/qt-controller">← Back to Admin</a></p>
      </body>
      </html>
    `, { headers: { 'Content-Type': 'text/html' } })

  } catch (err: any) {
    return new NextResponse(`<h2>❌ Error: ${err.message}</h2>`, 
      { headers: { 'Content-Type': 'text/html' } })
  }
}
