import { NextRequest, NextResponse } from 'next/server'

const CLIENT_ID     = process.env.GOOGLE_ADSENSE_CLIENT_ID!
const CLIENT_SECRET = process.env.GOOGLE_ADSENSE_CLIENT_SECRET!
const REDIRECT_URI  = `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.quicktoolify.com'}/api/adsense/callback`

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const code  = searchParams.get('code')
  const error = searchParams.get('error')

  if (error || !code) {
    return NextResponse.redirect(
      new URL(`/admin/adsense?error=${encodeURIComponent(error || 'no_code')}`, req.url)
    )
  }

  try {
    // Exchange code for tokens
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id:     CLIENT_ID,
        client_secret: CLIENT_SECRET,
        redirect_uri:  REDIRECT_URI,
        grant_type:    'authorization_code',
      }),
    })

    const tokens = await tokenRes.json()

    if (!tokenRes.ok || !tokens.access_token) {
      throw new Error(tokens.error_description || 'Token exchange failed')
    }

    // Store tokens in cookies (httpOnly, secure)
    const response = NextResponse.redirect(
      new URL('/admin/adsense?connected=true', req.url)
    )

    response.cookies.set('adsense_access_token',  tokens.access_token,  {
      httpOnly: true,
      secure:   process.env.NODE_ENV === 'production',
      maxAge:   tokens.expires_in || 3600,
      path:     '/',
    })

    if (tokens.refresh_token) {
      response.cookies.set('adsense_refresh_token', tokens.refresh_token, {
        httpOnly: true,
        secure:   process.env.NODE_ENV === 'production',
        maxAge:   60 * 60 * 24 * 30, // 30 days
        path:     '/',
      })
    }

    return response
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    return NextResponse.redirect(
      new URL(`/admin/adsense?error=${encodeURIComponent(msg)}`, req.url)
    )
  }
}
