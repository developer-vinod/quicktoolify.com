import { NextResponse } from 'next/server'
import { logTrafficToSupabase } from '@/lib/blog-supabase'

// ── CPU Throttle ──────────────────────────────────────────────────────────────
// Log only 1-in-5 real user visits to cut Vercel serverless invocations by ~80%.
// Analytics trends stay accurate; individual counts are sampled.
// Increase SAMPLE_RATE back to 1 if you need exact counts (and are on Pro plan).
const SAMPLE_RATE = 5 // log 1 in every N requests

// ── Bot / Crawler User-Agent patterns to block ────────────────────────────────
// These are known bots, scrapers, headless browsers and datacenter crawlers.
// Blocking them keeps analytics clean and protects AdSense CPM quality score.
const BOT_UA_PATTERNS = [
  // Search engine bots (should NOT be logged in analytics)
  'googlebot', 'bingbot', 'slurp', 'duckduckbot', 'baiduspider',
  'yandexbot', 'yandex', 'sogou', 'exabot', 'facebot', 'ia_archiver',
  // Generic bot/crawler identifiers
  'bot', 'crawler', 'spider', 'crawl', 'scraper', 'fetcher',
  // Headless browsers (automation)
  'headlesschrome', 'phantomjs', 'selenium', 'puppeteer', 'playwright',
  'nightwatch', 'webdriver', 'cypress',
  // Monitoring / uptime tools
  'uptimerobot', 'pingdom', 'gtmetrix', 'pagespeed', 'lighthouse',
  'checkly', 'statuscake', 'freshping', 'hetrixtools',
  // SEO / audit tools
  'semrush', 'ahrefsbot', 'mj12bot', 'dotbot', 'rogerbot', 'seznambot',
  'sistrix', 'seokicks', 'linkresearchtools', 'serendeputybot',
  // Security scanners
  'nmap', 'nikto', 'masscan', 'nuclei', 'sqlmap', 'acunetix',
  // Feed readers
  'feedfetcher', 'feedburner', 'rss', 'feedly',
  // Archive / wayback
  'archive.org', 'wayback', 'commoncrawl',
  // Empty / no UA
  '',
]

// ── Known datacenter/hosting IP ranges pattern (simplified) ──────────────────
// Singapore (SG) has been flagged as 99%+ bot traffic on quicktoolify.
// These are common cloud provider IP patterns from that region.
const BOT_COUNTRIES = new Set(['SG', 'CN', 'KP', 'CU', 'IR', 'SY'])

// ── Suspicious referer patterns ───────────────────────────────────────────────
const BOT_REFERER_PATTERNS = ['semrush', 'ahrefs', 'moz.com', 'majestic', 'similarweb']

function isBotRequest(
  userAgent: string,
  country: string,
  referer: string,
  screenWidth: number | undefined,
): boolean {
  const ua = userAgent.toLowerCase()

  // 1. Check UA against known bot patterns
  if (BOT_UA_PATTERNS.some(pattern => pattern && ua.includes(pattern))) return true

  // 2. Completely empty or suspicious short UAs
  if (userAgent.length < 10) return true

  // 3. Block known 100% bot countries (SG, CN etc.)
  if (country && BOT_COUNTRIES.has(country.toUpperCase())) return true

  // 4. Check referer for SEO tool bots
  if (referer && BOT_REFERER_PATTERNS.some(p => referer.toLowerCase().includes(p))) return true

  // 5. No screen width = no browser (headless/curl/script)
  if (screenWidth === 0 || screenWidth === undefined) return true

  // 6. Extremely large or zero screen widths = non-browser
  if (screenWidth > 7680 || screenWidth < 200) return true

  return false
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const path = body.path || '/'

    // Skip logging admin pages
    if (path.startsWith('/qt-controller') || path.startsWith('/admin')) {
      return NextResponse.json({ success: true, skipped: 'admin path' })
    }

    // Skip API routes logging themselves
    if (path.startsWith('/api/')) {
      return NextResponse.json({ success: true, skipped: 'api path' })
    }

    // Get client IP from headers
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
               request.headers.get('x-real-ip') ||
               'unknown'

    // Get user agent
    const userAgent = request.headers.get('user-agent') || ''

    // Detect country (Vercel header — most reliable)
    const country = request.headers.get('x-vercel-ip-country') ||
                    request.headers.get('cf-ipcountry') ||
                    'unknown'

    const referer = body.referer || request.headers.get('referer') || 'direct'
    const screenWidth = body.screen_width ? Number(body.screen_width) : undefined

    // ── Bot Check — silently drop bot requests ────────────────────────────────
    if (isBotRequest(userAgent, country, referer, screenWidth)) {
      return NextResponse.json({ success: true, skipped: 'bot' })
    }

    // ── Sample Rate — log only 1-in-N to reduce Vercel CPU invocations ───────
    if (Math.random() * SAMPLE_RATE >= 1) {
      return NextResponse.json({ success: true, skipped: 'sampled' })
    }

    // Detect device type
    const ua = userAgent.toLowerCase()
    let deviceType = 'desktop'
    if (ua.includes('mobile') || ua.includes('android') || ua.includes('iphone')) {
      deviceType = 'mobile'
    } else if (ua.includes('tablet') || ua.includes('ipad')) {
      deviceType = 'tablet'
    }

    // Get URL params
    const url = new URL(request.url)
    const utmSource = body.utm_source || url.searchParams.get('utm_source') || 'direct'
    const utmMedium = body.utm_medium || url.searchParams.get('utm_medium') || 'direct'
    const utmCampaign = body.utm_campaign || url.searchParams.get('utm_campaign') || null

    // Log to Supabase — don't fail the request if logging fails
    try {
      await logTrafficToSupabase({
        path,
        referer,
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
        utm_term: body.utm_term || null,
        utm_content: body.utm_content || null,
        screen_width: body.screen_width,
        screen_height: body.screen_height,
        user_agent: userAgent,
        ip,
        country,
        device_type: deviceType,
        ...(body.visitor_id ? { visitor_id: body.visitor_id } : {}),
      })
    } catch (logError) {
      console.error('[Traffic] Supabase log failed:', logError)
    }

    return NextResponse.json({ success: true })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}
