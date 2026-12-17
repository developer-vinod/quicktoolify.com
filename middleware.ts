/**
 * middleware.ts — must live at the project root to be loaded by Next.js.
 */
import { NextRequest, NextResponse } from 'next/server'

const ADMIN_ALLOWED_IPS = [
  '103.58.152.43',   // original IP
  '223.236.96.140',  // desktop IP
  '223.236.96.136',  // mobile IP
  '223.236.96.0/24', // full range (same ISP)
]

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

  // 2. Return 404 (not 401) for admin API routes from unknown IPs without Bearer token
  // This prevents 401s from random bots inflating Vercel error rate
  if (pathname.startsWith('/api/admin/') || pathname.startsWith('/api/cron/')) {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      request.headers.get('x-real-ip') ??
      '0.0.0.0'
    const isVercelCron  = request.headers.get('x-vercel-cron') === '1'
    const isAllowedIP   = ADMIN_ALLOWED_IPS.includes(ip) || ip === '::1' || ip === '127.0.0.1'
    const hasBearer     = request.headers.get('authorization')?.startsWith('Bearer ')
    const hasAdminCookie = request.cookies.get('qt_admin_session')?.value

    // Block if: no auth at all AND unknown IP AND not Vercel cron
    if (!hasBearer && !hasAdminCookie && !isAllowedIP && !isVercelCron) {
      return new NextResponse(null, { status: 404 })
    }
  }

  // 2. IP whitelist for admin panel
  if (pathname.startsWith('/qt-controller')) {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      request.headers.get('x-real-ip') ??
      '0.0.0.0'
    // Check exact IP or /24 subnet match
    const allowed = ADMIN_ALLOWED_IPS.some(allowed => {
      if (allowed.endsWith('/24')) {
        const subnet = allowed.replace('/24', '').split('.').slice(0,3).join('.')
        return ip.startsWith(subnet + '.')
      }
      return ip === allowed
    })
    if (!allowed) {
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
  matcher: ['/api/:path*', '/qt-controller/:path*', '/((?!_next/static|_next/image|favicon\\.ico).*)'],
}
