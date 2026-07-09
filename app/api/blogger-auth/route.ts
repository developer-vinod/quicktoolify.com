import { NextRequest, NextResponse } from 'next/server'

// Step 1 — Redirect to Google OAuth consent screen
// Visit: https://www.quicktoolify.com/api/blogger-auth
export async function GET(req: NextRequest) {
  const clientId = process.env.BLOGGER_CLIENT_ID
  if (!clientId) {
    return NextResponse.json({ error: 'BLOGGER_CLIENT_ID not set' }, { status: 500 })
  }

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: 'https://www.quicktoolify.com/api/blogger-auth/callback',
    response_type: 'code',
    scope: 'https://www.googleapis.com/auth/blogger',
    access_type: 'offline',
    prompt: 'consent', // force new refresh token every time
  })

  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
  return NextResponse.redirect(authUrl)
}
