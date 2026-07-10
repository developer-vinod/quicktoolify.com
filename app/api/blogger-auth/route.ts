import { NextRequest, NextResponse } from 'next/server'

const CLIENT_ID = process.env.BLOGGER_CLIENT_ID!
const CLIENT_SECRET = process.env.BLOGGER_CLIENT_SECRET!
const REDIRECT_URI = 'https://www.quicktoolify.com/api/blogger-auth/callback'

// Step 1 — GET /api/blogger-auth → redirects to Google consent screen
export async function GET() {
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    response_type: 'code',
    scope: 'https://www.googleapis.com/auth/blogger',
    access_type: 'offline',
    prompt: 'consent',  // force refresh token every time
  })

  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params}`
  return NextResponse.redirect(authUrl)
}
