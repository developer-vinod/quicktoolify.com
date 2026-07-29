/**
 * POST /api/admin/auto-index
 * Submits ALL site URLs (tools + blog + pages) to Google & IndexNow
 * 
 * Usage:
 *   curl -X POST https://www.quicktoolify.com/api/admin/auto-index \
 *     -H "Authorization: Bearer <CRON_SECRET>"
 * 
 * Optional body: { "urls": ["https://..."] }  — to index specific URLs only
 */

import { NextRequest, NextResponse } from 'next/server'
import { submitUrlsToAllEngines, getAllSiteUrls } from '@/lib/auto-indexer'

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  // Authorization header (Vercel cron + curl)
  if (req.headers.get('authorization') === `Bearer ${secret}`) return true
  // Query param (admin panel manual trigger)
  if (req.nextUrl.searchParams.get('secret') === secret) return true
  return false
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const startTime = Date.now()

  try {
    const body = await req.json().catch(() => ({})) as { urls?: string[] }

    let urls: string[]

    if (body.urls && Array.isArray(body.urls) && body.urls.length > 0) {
      // Index specific URLs provided in body
      urls = body.urls
      console.log(`[AutoIndex] Indexing ${urls.length} specific URLs...`)
    } else {
      // Index ALL site URLs from sitemap + Supabase blog
      console.log('[AutoIndex] Fetching all site URLs...')
      urls = await getAllSiteUrls()
    }

    if (urls.length === 0) {
      return NextResponse.json({ success: false, error: 'No URLs found to index' }, { status: 400 })
    }

    const result = await submitUrlsToAllEngines(urls)

    return NextResponse.json({
      success: true,
      duration: `${((Date.now() - startTime) / 1000).toFixed(1)}s`,
      totalUrls: result.totalUrls,
      engines: result.results,
    })
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      error: err.message,
      duration: `${((Date.now() - startTime) / 1000).toFixed(1)}s`,
    }, { status: 500 })
  }
}

// GET — index only recent blog posts (last 7 days)
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const startTime = Date.now()

  try {
    const { createClient } = await import('@supabase/supabase-js')
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    const { data } = await supabase
      .from('blog_posts')
      .select('slug')
      .eq('status', 'published')
      .gte('created_at', sevenDaysAgo)

    const urls = (data || []).map(p => `https://www.quicktoolify.com/blog/${p.slug}`)

    if (urls.length === 0) {
      return NextResponse.json({ success: true, message: 'No new posts in last 7 days', urls: [] })
    }

    const result = await submitUrlsToAllEngines(urls)

    return NextResponse.json({
      success: true,
      duration: `${((Date.now() - startTime) / 1000).toFixed(1)}s`,
      totalUrls: result.totalUrls,
      engines: result.results,
    })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
