import { NextResponse } from 'next/server'

const CLIENT_ID = process.env.PINTEREST_APP_ID || '1561292'
const REDIRECT_URI = 'https://www.quicktoolify.com/api/pinterest-auth/callback'

// GET /api/pinterest-auth → redirects to Pinterest OAuth consent screen
export async function GET() {
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    response_type: 'code',
    scope: 'boards:read,boards:write,pins:read,pins:write',
  })

  const authUrl = `https://www.pinterest.com/oauth/?${params}`
  return NextResponse.redirect(authUrl)
}
