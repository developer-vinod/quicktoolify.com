import { NextResponse } from 'next/server'
import { logTrafficToSupabase } from '@/lib/blog-supabase'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const path = body.path || '/'

    // Skip logging admin pages
    if (path.startsWith('/qt-controller')) {
      return NextResponse.json({ success: true, skipped: 'admin path' })
    }
    
    // Get client IP from headers
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 
               request.headers.get('x-real-ip') || 
               'unknown'
    
    // Get user agent
    const userAgent = request.headers.get('user-agent') || 'unknown'
    
    // Try to detect country from Cloudflare headers
    const country = request.headers.get('cf-ipcountry') || 
                    request.headers.get('x-vercel-ip-country') || 
                    'unknown'
    
    // Detect device type
    let deviceType = 'unknown'
    if (userAgent.toLowerCase().includes('mobile')) deviceType = 'mobile'
    else if (userAgent.toLowerCase().includes('tablet')) deviceType = 'tablet'
    else if (userAgent.toLowerCase().includes('windows') || 
             userAgent.toLowerCase().includes('mac') || 
             userAgent.toLowerCase().includes('linux')) deviceType = 'desktop'
    
    // Get URL params
    const url = new URL(request.url)
    const utmSource = body.utm_source || url.searchParams.get('utm_source')
    const utmMedium = body.utm_medium || url.searchParams.get('utm_medium')
    const utmCampaign = body.utm_campaign || url.searchParams.get('utm_campaign')
    
    // Log to Supabase - don't fail the request even if logging fails
    try {
      await logTrafficToSupabase({
        path: path,
        referer: body.referer || request.headers.get('referer') || 'direct',
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
        utm_term: body.utm_term,
        utm_content: body.utm_content,
        screen_width: body.screen_width,
        screen_height: body.screen_height,
        user_agent: userAgent,
        ip: ip,
        country: country,
        device_type: deviceType
      })
    } catch (logError) {
      console.error('Traffic logging failed:', logError)
    }
    
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
