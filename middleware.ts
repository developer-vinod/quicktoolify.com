/**
 * middleware.ts — must live at the project root to be loaded by Next.js.
 */
import { NextRequest, NextResponse } from 'next/server'

const ADMIN_ALLOWED_IPS = [
  '103.58.152.43',   // original IP
  '223.236.96.140',  // current IP (Dec 2026)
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

  // 2. Return 404 (not 401) for admin routes from non-admin IPs
  // This prevents 401s from inflating Vercel error rate
  if (pathname.startsWith('/api/admin/') || pathname.startsWith('/api/cron/')) {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      request.headers.get('x-real-ip') ??
      '0.0.0.0'
    // Allow Vercel cron (no IP), allowed admin IPs, localhost
    const isVercelCron = request.headers.get('x-vercel-cron') === '1'
    const isAllowedIP = ADMIN_ALLOWED_IPS.includes(ip) || ip === '::1' || ip === '127.0.0.1'
    const hasAuth = request.headers.get('authorization')?.startsWith('Bearer ')
    // Allow if: has Bearer token (cron/API calls) OR allowed IP OR Vercel cron
    if (!hasAuth && !isAllowedIP && !isVercelCron) {
      // Return 404 instead of 401 — bots get confused, Vercel doesn't count as error
      return new NextResponse(null, { status: 404 })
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
  matcher: ['/api/:path*', '/qt-controller/:path*', '/((?!_next/static|_next/image|favicon\\.ico).*)'],
}
