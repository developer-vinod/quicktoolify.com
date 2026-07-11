/**
 * GET /api/admin/analytics
 * 
 * Returns comprehensive analytics:
 * - Traffic sources (where users come from)
 * - Cross-platform blog post URLs (Blogger, LinkedIn, Bluesky etc.)
 * - Blog indexing status
 * - Top pages
 * 
 * Usage:
 *   https://www.quicktoolify.com/api/admin/analytics?secret=quicktoolify2024autoindex
 *   Add ?days=30 for last 30 days (default: 7)
 */

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  const auth = req.headers.get('authorization')
  const query = req.nextUrl.searchParams.get('secret')
  return auth === `Bearer ${secret}` || query === secret
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const days = parseInt(req.nextUrl.searchParams.get('days') || '7')
  const since = new Date()
  since.setDate(since.getDate() - days)
  const sinceISO = since.toISOString()

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  // ── Parallel fetch all data ──────────────────────────────────────────────
  const [trafficRes, crossPostRes, blogRes] = await Promise.allSettled([

    // Traffic logs — last N days
    supabase
      .from('traffic_logs')
      .select('path,referer,utm_source,utm_medium,utm_campaign,country,device_type,created_at,ip')
      .gte('created_at', sinceISO)
      .order('created_at', { ascending: false })
      .limit(5000),

    // Cross-platform post logs — all time
    supabase
      .from('cross_post_logs')
      .select('blog_slug,platform,success,url,created_at')
      .order('created_at', { ascending: false })
      .limit(1000),

    // Blog posts — indexing status
    supabase
      .from('blog_posts')
      .select('slug,title,category,word_count,indexed_at,publish_date')
      .order('publish_date', { ascending: false })
      .limit(100),
  ])

  const traffic = trafficRes.status === 'fulfilled' ? (trafficRes.value.data || []) : []
  const crossPosts = crossPostRes.status === 'fulfilled' ? (crossPostRes.value.data || []) : []
  const blogs = blogRes.status === 'fulfilled' ? (blogRes.value.data || []) : []

  // ── Process traffic data ──────────────────────────────────────────────────

  type CountMap = Record<string, number>

  const bySource: CountMap = {}
  const byMedium: CountMap = {}
  const byCampaign: CountMap = {}
  const byCountry: CountMap = {}
  const byDevice: CountMap = {}
  const byPage: CountMap = {}
  const byRefererDomain: CountMap = {}
  const byHour: CountMap = {}

  for (const log of traffic) {
    // UTM source
    const src = log.utm_source || (log.referer ? 'referral' : 'direct')
    bySource[src] = (bySource[src] || 0) + 1

    // UTM medium
    const med = log.utm_medium || 'none'
    byMedium[med] = (byMedium[med] || 0) + 1

    // UTM campaign
    if (log.utm_campaign) {
      byCampaign[log.utm_campaign] = (byCampaign[log.utm_campaign] || 0) + 1
    }

    // Country
    const country = log.country || 'Unknown'
    byCountry[country] = (byCountry[country] || 0) + 1

    // Device
    const device = log.device_type || 'unknown'
    byDevice[device] = (byDevice[device] || 0) + 1

    // Page path
    const page = log.path || '/'
    byPage[page] = (byPage[page] || 0) + 1

    // Referer domain
    if (log.referer) {
      try {
        const domain = new URL(log.referer).hostname.replace('www.', '')
        byRefererDomain[domain] = (byRefererDomain[domain] || 0) + 1
      } catch { /* ignore */ }
    }

    // Hour of day (UTC)
    if (log.created_at) {
      const hour = new Date(log.created_at).getUTCHours().toString()
      byHour[hour] = (byHour[hour] || 0) + 1
    }
  }

  // Sort helpers
  const topN = (obj: CountMap, n = 10) =>
    Object.entries(obj)
      .sort((a, b) => b[1] - a[1])
      .slice(0, n)
      .map(([key, count]) => ({ key, count }))

  // ── Process cross-platform data ───────────────────────────────────────────

  type PlatformStat = { total: number; success: number; urls: string[] }
  const byPlatform: Record<string, PlatformStat> = {}
  for (const log of crossPosts) {
    const p = log.platform || 'unknown'
    if (!byPlatform[p]) byPlatform[p] = { total: 0, success: 0, urls: [] }
    byPlatform[p].total++
    if (log.success) {
      byPlatform[p].success++
      if (log.url) byPlatform[p].urls.push(log.url)
    }
  }

  // Cross-post URLs for each blog slug
  type SlugMap = Record<string, Array<{ platform: string; url: string }>>
  const blogCrossPosts: SlugMap = {}
  for (const log of crossPosts) {
    if (log.success && log.url) {
      if (!blogCrossPosts[log.blog_slug]) blogCrossPosts[log.blog_slug] = []
      blogCrossPosts[log.blog_slug].push({ platform: log.platform, url: log.url })
    }
  }

  // ── Blog indexing stats ───────────────────────────────────────────────────
  const indexed = blogs.filter((b: { indexed_at: string | null }) => b.indexed_at).length
  const notIndexed = blogs.length - indexed

  return NextResponse.json({
    period: `Last ${days} days`,
    generated_at: new Date().toISOString(),

    // ── Traffic Summary ────────────────────────────────────────────────────
    traffic: {
      total_visits: traffic.length,
      unique_ips: new Set(traffic.map((t: { ip: string }) => t.ip).filter(Boolean)).size,

      top_sources: topN(bySource, 10),        // direct, google, facebook etc.
      top_mediums: topN(byMedium, 8),         // organic, cpc, referral etc.
      top_campaigns: topN(byCampaign, 8),     // UTM campaign names
      top_countries: topN(byCountry, 10),     // IN, US, UK etc.
      top_devices: topN(byDevice, 5),         // desktop, mobile, tablet
      top_pages: topN(byPage, 15),            // most visited pages
      top_referers: topN(byRefererDomain, 10),// referring domains
      peak_hours: topN(byHour, 5),            // UTC hours with most traffic
    },

    // ── Cross-Platform Publishing ──────────────────────────────────────────
    cross_platform: {
      total_posts: crossPosts.length,
      by_platform: Object.entries(byPlatform)
        .sort((a, b) => b[1].success - a[1].success)
        .map(([platform, stats]) => ({
          platform,
          total: stats.total,
          success: stats.success,
          success_rate: `${Math.round((stats.success / stats.total) * 100)}%`,
          latest_urls: stats.urls.slice(0, 3),
        })),
      blog_cross_posts: Object.entries(blogCrossPosts)
        .slice(0, 20)
        .map(([slug, platforms]) => ({
          slug,
          quicktoolify_url: `https://www.quicktoolify.com/blog/${slug}`,
          published_to: platforms,
          total_platforms: platforms.length,
        })),
    },

    // ── Blog Indexing ──────────────────────────────────────────────────────
    indexing: {
      total_blogs: blogs.length,
      indexed,
      not_indexed: notIndexed,
      index_rate: `${Math.round((indexed / Math.max(blogs.length, 1)) * 100)}%`,
      recent_blogs: blogs.slice(0, 10).map((b: {
        slug: string; title: string; category: string;
        word_count: number; indexed_at: string | null; publish_date: string
      }) => ({
        slug: b.slug,
        title: b.title,
        category: b.category,
        word_count: b.word_count,
        indexed: !!b.indexed_at,
        indexed_at: b.indexed_at,
        published: b.publish_date,
        url: `https://www.quicktoolify.com/blog/${b.slug}`,
      })),
    },
  })
}
