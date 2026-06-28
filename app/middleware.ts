import { NextRequest, NextResponse } from 'next/server'

// Redirect non-www to www and old .html/.php URLs to homepage
export function middleware(request: NextRequest) {
  const host = request.headers.get('host')
  const { pathname } = new URL(request.url)

  // 1. Non-www → www redirect
  if (host === 'quicktoolify.com') {
    const wwwUrl = new URL(request.url)
    wwwUrl.host = 'www.quicktoolify.com'
    return NextResponse.redirect(wwwUrl, 301) // 301 = permanent redirect
  }

  // 2. Old URLs with .html or .php extension → redirect to homepage
  if (pathname.endsWith('.html') || pathname.endsWith('.php')) {
    return NextResponse.redirect(new URL('/', request.url), 301)
  }

  // 3. Optional: Redirect any 404-like old URLs to homepage
  // (Add more patterns here if you remember specific old URLs)
  const oldPatterns = [
    '/old-',
    '/page-',
    // Add more patterns if you remember them
  ]
  if (oldPatterns.some(pattern => pathname.startsWith(pattern))) {
    return NextResponse.redirect(new URL('/', request.url), 301)
  }

  return NextResponse.next()
}

// Apply middleware to all routes
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}