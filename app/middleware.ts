import { NextRequest, NextResponse } from 'next/server'

// Allowed IPs for the admin panel (/qt-controller)
const ADMIN_ALLOWED_IPS = ['103.58.152.43']

// Redirect non-www to www and old .html/.php URLs to homepage
export function middleware(request: NextRequest) {
  const host = request.headers.get('host')
  const { pathname } = new URL(request.url)

  // 0. IP whitelist for admin panel — block all other IPs with 404
  if (pathname.startsWith('/qt-controller')) {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      '0.0.0.0'

    if (!ADMIN_ALLOWED_IPS.includes(ip)) {
      return new NextResponse(null, { status: 404 })
    }
  }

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