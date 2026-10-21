/**
 * GET /api/admin/seo-agent
 *
 * Gemini-powered SEO Indexing Agent — handles ALL indexing automatically:
 *
 * 1. Fetches all live URLs from sitemap.xml (tools + categories + blogs + static)
 * 2. Submits ALL to IndexNow (Bing + Yandex + Seznam) in one batch
 * 3. Submits to Google Indexing API (50/run, 200/day quota)
 * 4. Checks for 404 pages in sitemap and removes them from Supabase
 * 5. Uses Gemini to generate a smart indexing report with recommendations
 * 6. Updates indexed_at in Supabase for blog posts
 *
 * Cron: runs daily at 6 AM UTC
 * Manual (Bearer header — query secrets are not accepted because
 * URLs are logged in Vercel access logs and browser history):
 *   curl -H "Authorization: Bearer $CRON_SECRET" \
 *        https://www.quicktoolify.com/api/admin/seo-agent
 *
 * Query params:
 *   ?mode=full     — submit all URLs (default: only new/changed)
 *   ?mode=blogs    — only blog posts
 *   ?mode=tools    — only tool pages
 *   ?mode=check    — only check 404s, don't submit
 */

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export const maxDuration = 10
import { submitToIndexNow, submitToGoogle } from '@/lib/auto-indexer'
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers'

const SITE = 'https://www.quicktoolify.com'



// ── Fetch all sitemap URLs ────────────────────────────────────────────────────
async function getSitemapUrls(): Promise<string[]> {
  try {
    const res = await fetch(`${SITE}/sitemap.xml`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    })
    const xml = await res.text()
    const matches = [...xml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)]
    return matches.map(m => m[1].trim())
  } catch (err) {
    console.error('[SEOAgent] Failed to fetch sitemap:', err)
    return []
  }
}

// ── Check URL status ──────────────────────────────────────────────────────────
async function checkUrlStatus(url: string): Promise<{ url: string; status: number; ok: boolean }> {
  try {
    // Use GET (not HEAD) — some Next.js pages return 301 on HEAD requests
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'manual',
      signal: AbortSignal.timeout(8000),
      headers: { 'User-Agent': 'QuickToolify-SEOBot/1.0' },
    })
    // 200 = ok, 3xx = redirect issue, 4xx = error
    const ok = res.status === 200
    return { url, status: res.status, ok }
  } catch {
    return { url, status: 0, ok: false }
  }
}

// ── Gemini SEO Report ─────────────────────────────────────────────────────────
async function generateSeoReport(data: {
  totalUrls: number
  indexNowSubmitted: number
  googleSubmitted: number
  issues404: string[]
  issuesRedirect: string[]
}): Promise<string> {
  // Build keys array — try all available Gemini keys
  const keys: string[] = []
  if (process.env.GOOGLE_GEMINI_API_KEY) keys.push(process.env.GOOGLE_GEMINI_API_KEY)
  if (process.env.GOOGLE_AI_API_KEY) keys.push(process.env.GOOGLE_AI_API_KEY)
  if (process.env.GOOGLE_API_KEY_1) keys.push(process.env.GOOGLE_API_KEY_1)
  if (process.env.GOOGLE_API_KEY_2) keys.push(process.env.GOOGLE_API_KEY_2)
  if (process.env.GOOGLE_API_KEY_3) keys.push(process.env.GOOGLE_API_KEY_3)
  if (keys.length === 0) return 'Gemini not configured — add GOOGLE_GEMINI_API_KEY'

  const prompt = `You are an SEO expert. Analyze this indexing report for quicktoolify.com and provide 3 specific actionable recommendations in 100 words:

- Total URLs in sitemap: ${data.totalUrls}
- Submitted to IndexNow (Bing/Yandex): ${data.indexNowSubmitted}
- Submitted to Google: ${data.googleSubmitted}
- 404 errors found: ${data.issues404.length} pages
- Redirect issues: ${data.issuesRedirect.length} pages
${data.issues404.length > 0 ? `- Sample 404s: ${data.issues404.slice(0, 3).join(', ')}` : ''}

Be concise and specific. Focus on what needs immediate attention.`

  for (const key of keys.slice(0, 5)) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: { maxOutputTokens: 200, temperature: 0.3 },
          }),
          signal: AbortSignal.timeout(15000),
        }
      )
      if (res.status === 429) { console.warn('[SEOAgent] Gemini 429 quota'); continue }
      if (!res.ok) { console.warn(`[SEOAgent] Gemini ${res.status}`); continue }
      const data_r = await res.json() as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>
        error?: { message: string }
      }
      if (data_r.error) { console.warn('[SEOAgent] Gemini error:', data_r.error.message); continue }
      const text = data_r.candidates?.[0]?.content?.parts?.[0]?.text
      if (text) return text.trim()
    } catch (e) { console.warn('[SEOAgent] Gemini fetch error:', e); continue }
  }
  return 'Gemini report unavailable — all keys tried'
}

// ── Main Handler ──────────────────────────────────────────────────────────────
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const mode = req.nextUrl.searchParams.get('mode') || 'full'
  const startTime = Date.now()

  console.log(`[SEOAgent] Starting in mode: ${mode}`)

  // 1. Get all URLs from sitemap
  const allUrls = await getSitemapUrls()
  if (allUrls.length === 0) {
    return NextResponse.json({ error: 'Could not fetch sitemap.xml' }, { status: 500 })
  }
  console.log(`[SEOAgent] Found ${allUrls.length} URLs in sitemap`)

  // 2. Filter by mode
  let urlsToProcess = allUrls
  if (mode === 'blogs') urlsToProcess = allUrls.filter(u => u.includes('/blog/'))
  if (mode === 'tools') urlsToProcess = allUrls.filter(u => u.includes('/tools/'))

  // 3. Check for 404s in sample (check first 50 to stay fast)
  const sampleToCheck = urlsToProcess.slice(0, 50)
  const statusChecks = await Promise.all(sampleToCheck.map(checkUrlStatus))
  const issues404 = statusChecks.filter(s => s.status === 404).map(s => s.url)
  const issuesRedirect = statusChecks.filter(s => s.status === 301 || s.status === 302).map(s => s.url)

  console.log(`[SEOAgent] 404s found: ${issues404.length} | Redirects: ${issuesRedirect.length}`)

  // 4. Remove 404 blog pages from Supabase
  let removed404Count = 0
  if (issues404.length > 0) {
    try {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )
      for (const url404 of issues404) {
        if (url404.includes('/blog/')) {
          const slug = url404.split('/blog/')[1]?.replace(/\/$/, '')
          if (slug) {
            const { error } = await supabase.from('blog_posts').delete().eq('slug', slug)
            if (!error) removed404Count++
          }
        }
      }
    } catch (err) {
      console.error('[SEOAgent] Failed to clean 404s from Supabase:', err)
    }
  }

  if (mode === 'check') {
    return NextResponse.json({
      mode: 'check',
      total_urls: allUrls.length,
      sample_checked: sampleToCheck.length,
      issues_404: issues404,
      issues_redirect: issuesRedirect,
      removed_from_db: removed404Count,
      duration_ms: Date.now() - startTime,
    })
  }

  // 5. Submit to IndexNow — ALL urls in one batch
  const indexNowResults = await submitToIndexNow(urlsToProcess).catch(err => [{
    success: false, engine: 'IndexNow', submitted: 0,
    error: err instanceof Error ? err.message : String(err),
  }])
  const indexNowOk = indexNowResults.some((r: { success: boolean }) => r.success)
  const indexNowCount = indexNowResults.reduce(
    (sum: number, r: { submitted: number }) => sum + (r.submitted || 0), 0
  )

  // 6. Submit to Google Indexing API — 50 at a time
  const googleBatch = urlsToProcess.slice(0, 50)
  const googleResult = await submitToGoogle(googleBatch).catch(err => ({
    success: false, engine: 'Google', submitted: 0,
    failed: googleBatch.length,
    errors: [err instanceof Error ? err.message : String(err)],
  }))

  // 7. Mark blog posts as indexed in Supabase
  let markedCount = 0
  if (indexNowOk) {
    try {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )
      const blogUrls = urlsToProcess.filter(u => u.includes('/blog/'))
      if (blogUrls.length > 0) {
        const { data: posts } = await supabase
          .from('blog_posts')
          .select('id, slug')
          .is('indexed_at', null)
          .limit(200)

        if (posts && posts.length > 0) {
          const now = new Date().toISOString()
          const ids = posts.map((p: { id: string }) => p.id)
          for (let i = 0; i < ids.length; i += 20) {
            const { error } = await supabase
              .from('blog_posts')
              .update({ indexed_at: now })
              .in('id', ids.slice(i, i + 20))
            if (!error) markedCount += Math.min(20, ids.length - i)
          }
        }
      }
    } catch (err) {
      console.error('[SEOAgent] Supabase update error:', err)
    }
  }

  // 8. Generate Gemini SEO report
  const seoReport = await generateSeoReport({
    totalUrls: allUrls.length,
    indexNowSubmitted: indexNowCount,
    googleSubmitted: googleResult.submitted,
    issues404,
    issuesRedirect,
  })

  const duration = Date.now() - startTime
  console.log(`[SEOAgent] Done in ${duration}ms`)

  return NextResponse.json({
    success: true,
    mode,
    duration_ms: duration,
    timestamp: new Date().toISOString(),

    sitemap: {
      total_urls: allUrls.length,
      urls_processed: urlsToProcess.length,
      breakdown: {
        tools: allUrls.filter(u => u.includes('/tools/')).length,
        blogs: allUrls.filter(u => u.includes('/blog/')).length,
        categories: allUrls.filter(u => u.includes('/category/')).length,
        other: allUrls.filter(u => !u.includes('/tools/') && !u.includes('/blog/') && !u.includes('/category/')).length,
      },
    },

    indexing: {
      indexnow: {
        success: indexNowOk,
        submitted: indexNowCount,
        engines: 'Bing + Yandex + Seznam + Naver',
        note: indexNowOk ? '✅ All URLs submitted' : '❌ Failed',
      },
      google: {
        success: googleResult.success,
        submitted: googleResult.submitted,
        failed: googleResult.failed,
        remaining: Math.max(0, urlsToProcess.length - 50),
        note: urlsToProcess.length > 50
          ? `⚠️ Only first 50 sent (200/day quota). Run again for remaining ${urlsToProcess.length - 50}.`
          : '✅ All sent to Google',
        errors: googleResult.errors?.slice(0, 3) || [],
      },
      blog_posts_marked_indexed: markedCount,
    },

    issues: {
      checked: sampleToCheck.length,
      found_404: issues404.length,
      found_redirects: issuesRedirect.length,
      removed_from_db: removed404Count,
      pages_404: issues404.slice(0, 10),
      pages_redirecting: issuesRedirect.slice(0, 10),
    },

    gemini_seo_report: seoReport,
  })
}
