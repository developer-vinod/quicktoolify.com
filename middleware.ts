/**
 * middleware.ts — must live at the project root to be loaded by Next.js.
 */
import { NextRequest, NextResponse } from 'next/server'

const ADMIN_ALLOWED_IPS = ['103.58.152.43']

// Known bot UA patterns — block at edge before they hit serverless functions
const BOT_UA_PATTERNS = [
  'AhrefsBot','SemrushBot','MJ12bot','DotBot','Bytespider',
  'GPTBot','CCBot','PetalBot','DataForSeo','serpstatbot',
  'BLEXBot','Yandex','bingpreview','YandexBot','rogerbot',
]

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') ?? ''
  const { pathname } = new URL(request.url)
  const ua = request.headers.get('user-agent') ?? ''

  // 1. Block bad bots from hitting /api/ routes — reduces error rate + saves function invocations
  if (pathname.startsWith('/api/')) {
    const isBot = BOT_UA_PATTERNS.some(p => ua.includes(p))
    if (isBot) {
      return new NextResponse(null, { status: 403 })
    }
  }

  // 2. IP whitelist for admin panel
  if (pathname.startsWith('/qt-controller')) {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      request.headers.get('x-real-ip') ??
      '0.0.0.0'
    if (!ADMIN_ALLOWED_IPS.includes(ip)) {
      return new NextResponse(null, { status: 404 })
    }
  }

  // 3. Non-www → www redirect
  if (host === 'quicktoolify.com') {
    const wwwUrl = new URL(request.url)
    wwwUrl.host = 'www.quicktoolify.com'
    return NextResponse.redirect(wwwUrl, 301)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/api/:path*', '/qt-controller/:path*', '/:path*'],
}

export const config = {
  // Run on all routes except static assets and API routes.
  matcher: ['/((?!api|_next/static|_next/image|favicon\\.ico).*)'],
}
