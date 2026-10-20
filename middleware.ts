/**
 * middleware.ts — must live at the project root to be loaded by Next.js.
 *
 * Previously this file was at app/middleware.ts which Next.js never loads.
 * Moved here so the admin IP-whitelist and non-www redirect are active.
 *
 * Note: the non-www → www redirect is also handled in next.config.mjs
 * (via the host-based redirect). Both are harmless if both run.
 */
import { NextRequest, NextResponse } from 'next/server'

// Allowed IPs for the admin panel (/qt-controller).
// Update this list when your office/home IP changes.
const ADMIN_ALLOWED_IPS = ['103.58.152.43']

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') ?? ''
  const { pathname } = new URL(request.url)

  // 1. IP whitelist for admin panel — return 404 for all other IPs.
  if (pathname.startsWith('/qt-controller')) {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      request.headers.get('x-real-ip') ??
      '0.0.0.0'

    if (!ADMIN_ALLOWED_IPS.includes(ip)) {
      return new NextResponse(null, { status: 404 })
    }
  }

  // 2. Non-www → www canonical redirect (belt-and-braces alongside next.config.mjs).
  if (host === 'quicktoolify.com') {
    const wwwUrl = new URL(request.url)
    wwwUrl.host = 'www.quicktoolify.com'
    return NextResponse.redirect(wwwUrl, 301)
  }

  return NextResponse.next()
}

export const config = {
  // Run on all routes except static assets and API routes.
  matcher: ['/((?!api|_next/static|_next/image|favicon\\.ico).*)'],
}
