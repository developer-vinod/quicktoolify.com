import { NextRequest, NextResponse } from 'next/server'

// Redirect non-www to www for canonicalization and better SEO
export function middleware(request: NextRequest) {
  const host = request.headers.get('host')

  if (host === 'quicktoolify.com') {
    const wwwUrl = new URL(request.url)
    wwwUrl.host = 'www.quicktoolify.com'
    return NextResponse.redirect(wwwUrl, 301) // 301 = permanent redirect
  }

  return NextResponse.next()
}

// Apply middleware to all routes
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}