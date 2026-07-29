/**
 * seo-engine.ts
 *
 * Master Autonomous SEO Engine for QuickToolify
 * Runs 24/7 via Vercel cron jobs. Zero manual input needed.
 *
 * What it does every day:
 * 1. Pulls live GSC performance data (queries, clicks, impressions, positions)
 * 2. Finds underperforming pages (pos 5–20 — "low-hanging fruit" for ranking)
 * 3. Uses Gemini AI to analyze WHY they're underperforming and generates fixes
 * 4. Updates blog meta/content in Supabase if needed
 * 5. Checks which pages are unindexed and pings Google + IndexNow
 * 6. Generates a blog post on a trending/missing keyword topic
 * 7. Saves a daily SEO report to Supabase for the admin panel
 *
 * AI stack: Gemini 2.5 Flash (30-key rotation) → Groq fallback
 * Data stack: GSC API + Supabase
 * Indexing: IndexNow (Bing/Yandex) + Google Indexing API
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { generateAndSave } from './blog-generator'
import { publishToAll } from './blog-publisher'
import { submitToIndexNow, submitToGoogle } from './auto-indexer'

const SITE = 'https://www.quicktoolify.com'

// ─── Supabase Client ──────────────────────────────────────────────────────────

function getSupabase(): SupabaseClient {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

// ─── Gemini AI Call (30-key rotation + Groq fallback) ────────────────────────

async function callGeminiAI(prompt: string, maxTokens = 2048): Promise<string> {
  // Build key list from all available env vars
  const keys: string[] = []
  if (process.env.GOOGLE_GEMINI_API_KEY) keys.push(process.env.GOOGLE_GEMINI_API_KEY)
  if (process.env.GOOGLE_AI_API_KEY) keys.push(process.env.GOOGLE_AI_API_KEY)
  for (let i = 1; i <= 30; i++) {
    const k = process.env[`GOOGLE_API_KEY_${i}`]
    if (k?.trim()) keys.push(k.trim())
  }

  // Try each key until one succeeds
  for (const key of keys) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.4, maxOutputTokens: maxTokens },
          }),
          signal: AbortSignal.timeout(30000),
        }
      )
      if (res.status === 429) continue
      if (!res.ok) continue
      const data = await res.json() as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>
      }
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text
      if (text?.trim()) return text.trim()
    } catch { continue }
  }

  // Groq fallback
  const groqKeys: string[] = []
  if (process.env.GROQ_API_KEY) groqKeys.push(process.env.GROQ_API_KEY)
  for (let i = 2; i <= 10; i++) {
    const k = process.env[`GROQ_API_KEY_${i}`]
    if (k?.trim()) groqKeys.push(k.trim())
  }

  for (const key of groqKeys) {
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.4,
          max_tokens: maxTokens,
        }),
        signal: AbortSignal.timeout(30000),
      })
      if (res.status === 429) continue
      if (!res.ok) continue
      const data = await res.json() as { choices?: Array<{ message?: { content?: string } }> }
      const text = data.choices?.[0]?.message?.content
      if (text?.trim()) return text.trim()
    } catch { continue }
  }

  throw new Error('All AI keys exhausted')
}

// ─── GSC Token ───────────────────────────────────────────────────────────────

async function getGSCToken(): Promise<string | null> {
  let clientEmail: string | undefined
  let privateKey: string | undefined

  // Support both JSON format and individual env vars
  const saJson = process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY || process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT
  if (saJson) {
    try {
      const sa = JSON.parse(saJson) as { client_email: string; private_key: string }
      clientEmail = sa.client_email
      privateKey = sa.private_key
    } catch { /* fallthrough */ }
  }
  if (!clientEmail) clientEmail = process.env.GOOGLE_INDEXING_CLIENT_EMAIL
  if (!privateKey) privateKey = process.env.GOOGLE_INDEXING_PRIVATE_KEY?.replace(/\\n/g, '\n')
  if (!clientEmail || !privateKey) return null

  try {
    const crypto = await import('crypto')
    const now = Math.floor(Date.now() / 1000)
    const hdr = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url')
    const bdy = Buffer.from(JSON.stringify({
      iss: clientEmail,
      scope: 'https://www.googleapis.com/auth/webmasters.readonly https://www.googleapis.com/auth/indexing',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now, exp: now + 3600,
    })).toString('base64url')
    const sig = crypto.createSign('RSA-SHA256').update(`${hdr}.${bdy}`).sign(privateKey, 'base64url')
    const jwt = `${hdr}.${bdy}.${sig}`

    const res = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: jwt,
      }),
      signal: AbortSignal.timeout(10000),
    })
    const data = await res.json() as { access_token?: string; error?: string }
    return data.access_token || null
  } catch {
    return null
  }
}

// ─── GSC Performance Data ─────────────────────────────────────────────────────

export interface GSCRow {
  page: string
  query: string
  clicks: number
  impressions: number
  ctr: number
  position: number
}

async function getGSCPerformance(token: string, days = 28): Promise<GSCRow[]> {
  const siteUrl = 'sc-domain:quicktoolify.com'
  const endDate = new Date().toISOString().split('T')[0]
  const startDate = new Date(Date.now() - days * 86400000).toISOString().split('T')[0]

  try {
    const res = await fetch(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          startDate,
          endDate,
          dimensions: ['page', 'query'],
          rowLimit: 500,
          orderBy: [{ fieldName: 'impressions', sortOrder: 'DESCENDING' }],
        }),
        signal: AbortSignal.timeout(20000),
      }
    )
    if (!res.ok) return []
    const data = await res.json() as {
      rows?: Array<{ keys: string[]; clicks: number; impressions: number; ctr: number; position: number }>
    }
    return (data.rows || []).map(r => ({
      page: r.keys[0],
      query: r.keys[1],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    }))
  } catch {
    return []
  }
}

// ─── Identify Opportunity Pages (Pos 5–20, Low CTR) ──────────────────────────

interface OpportunityPage {
  page: string
  topQuery: string
  avgPosition: number
  totalImpressions: number
  totalClicks: number
  avgCtr: number
  estimatedClicksIfRanked: number
  opportunityScore: number
}

function findOpportunityPages(rows: GSCRow[]): OpportunityPage[] {
  // Group by page
  const pageMap = new Map<string, GSCRow[]>()
  for (const row of rows) {
    const existing = pageMap.get(row.page) || []
    existing.push(row)
    pageMap.set(row.page, existing)
  }

  const opportunities: OpportunityPage[] = []

  for (const [page, pageRows] of pageMap.entries()) {
    const totalImpressions = pageRows.reduce((s, r) => s + r.impressions, 0)
    const totalClicks = pageRows.reduce((s, r) => s + r.clicks, 0)
    const avgPosition = pageRows.reduce((s, r) => s + r.position * r.impressions, 0) / Math.max(1, totalImpressions)
    const avgCtr = totalImpressions > 0 ? totalClicks / totalImpressions : 0

    // Only care about pages with real impressions in position 5–25
    if (totalImpressions < 50) continue
    if (avgPosition < 5 || avgPosition > 25) continue

    const topQuery = pageRows.sort((a, b) => b.impressions - a.impressions)[0]?.query || ''

    // How many clicks would we get at position 3? (avg CTR ~10%)
    const estimatedClicksIfRanked = Math.round(totalImpressions * 0.1)
    const potentialClickGain = estimatedClicksIfRanked - totalClicks

    // Score: higher = more worth optimizing
    const opportunityScore = Math.round(
      (totalImpressions * 0.4) +
      (potentialClickGain * 0.4) +
      ((25 - avgPosition) * totalImpressions * 0.02)
    )

    opportunities.push({
      page,
      topQuery,
      avgPosition: parseFloat(avgPosition.toFixed(1)),
      totalImpressions,
      totalClicks,
      avgCtr: parseFloat((avgCtr * 100).toFixed(2)),
      estimatedClicksIfRanked,
      opportunityScore,
    })
  }

  // Sort by opportunity score, return top 10
  return opportunities
    .sort((a, b) => b.opportunityScore - a.opportunityScore)
    .slice(0, 10)
}

// ─── AI: Generate SEO Improvement Suggestions ────────────────────────────────

interface SEOFix {
  page: string
  query: string
  currentPosition: number
  issues: string[]
  newTitle?: string
  newMetaDescription?: string
  contentRecommendations: string[]
  internalLinksToAdd: string[]
  estimatedPositionImprovement: string
}

async function generateSEOFixes(opportunities: OpportunityPage[]): Promise<SEOFix[]> {
  if (opportunities.length === 0) return []

  const pageList = opportunities.slice(0, 5).map((p, i) =>
    `${i + 1}. Page: ${p.page}\n   Top query: "${p.topQuery}"\n   Avg position: ${p.avgPosition}\n   Impressions: ${p.totalImpressions} | Clicks: ${p.totalClicks} | CTR: ${p.avgCtr}%`
  ).join('\n\n')

  const prompt = `You are a senior SEO expert for QuickToolify (quicktoolify.com) — a 100% free online tools platform (240+ tools: PDF, Image, Video, Audio, SEO, AI, Developer).

Key strengths: 100% free, no signup, no watermark, browser-based (files never uploaded), instant results.

Here are the top underperforming pages that need optimization (currently ranking position 5–25 but not getting enough clicks):

${pageList}

For EACH page, provide a JSON array of SEO fixes. Respond ONLY with valid JSON:
[
  {
    "page": "full page URL",
    "query": "the top query",
    "currentPosition": number,
    "issues": ["specific issue 1", "specific issue 2"],
    "newTitle": "improved title (50-60 chars, keyword first)",
    "newMetaDescription": "improved meta (150-160 chars, includes 'free', CTA, differentiator)",
    "contentRecommendations": ["add FAQ section targeting: ...", "add comparison table vs ...", "add H2: How to ..."],
    "internalLinksToAdd": ["link to /tools/related-tool"],
    "estimatedPositionImprovement": "pos 8 → pos 3-5 expected"
  }
]

Focus on: title/meta click-through improvement, missing FAQ schema, thin content, missing comparison sections, low E-E-A-T signals. Be specific and actionable.`

  try {
    const raw = await callGeminiAI(prompt, 3000)
    const jsonMatch = raw.match(/\[[\s\S]*\]/)
    if (!jsonMatch) return []
    return JSON.parse(jsonMatch[0]) as SEOFix[]
  } catch {
    return []
  }
}

// ─── Apply SEO Fix to Blog Post in Supabase ───────────────────────────────────

async function applyBlogSEOFix(supabase: SupabaseClient, fix: SEOFix): Promise<boolean> {
  // Only apply to blog pages
  if (!fix.page.includes('/blog/')) return false
  const slug = fix.page.split('/blog/')[1]?.replace(/\/$/, '')
  if (!slug) return false

  const updates: Record<string, string> = {}
  if (fix.newTitle) {
    updates.seo_title = fix.newTitle.slice(0, 70)
    updates.title = fix.newTitle.slice(0, 70)
  }
  if (fix.newMetaDescription) {
    updates.seo_description = fix.newMetaDescription.slice(0, 165)
    updates.meta_description = fix.newMetaDescription.slice(0, 165)
  }

  if (Object.keys(updates).length === 0) return false

  try {
    const { error } = await supabase
      .from('blog_posts')
      .update(updates)
      .eq('slug', slug)
    return !error
  } catch {
    return false
  }
}

// ─── Find Missing Content Topics ─────────────────────────────────────────────
// Looks at GSC queries with impressions but no blog post targeting them

async function findMissingTopics(gscRows: GSCRow[], supabase: SupabaseClient): Promise<string[]> {
  // Get existing blog slugs/keywords
  const { data: existingBlogs } = await supabase
    .from('blog_posts')
    .select('title, target_keyword, viral_keywords')
    .limit(500)

  const existingKeywords = new Set<string>()
  for (const b of (existingBlogs || [])) {
    if (b.target_keyword) existingKeywords.add(b.target_keyword.toLowerCase())
    for (const kw of (b.viral_keywords || [])) {
      existingKeywords.add(kw.toLowerCase())
    }
    // Extract keywords from title
    const titleWords = b.title?.toLowerCase()
    if (titleWords) existingKeywords.add(titleWords)
  }

  // Find queries with 100+ impressions but no click-generating page and no blog
  const missingTopics: string[] = []
  const queryImpressions = new Map<string, number>()

  for (const row of gscRows) {
    const current = queryImpressions.get(row.query) || 0
    queryImpressions.set(row.query, current + row.impressions)
  }

  for (const [query, impressions] of queryImpressions.entries()) {
    if (impressions < 100) continue // minimum threshold
    if (existingKeywords.has(query.toLowerCase())) continue
    // Skip branded queries
    if (query.toLowerCase().includes('quicktoolify')) continue
    missingTopics.push(query)
  }

  // Return top 5 by impressions
  return missingTopics
    .sort((a, b) => (queryImpressions.get(b) || 0) - (queryImpressions.get(a) || 0))
    .slice(0, 5)
}

// ─── Save Daily SEO Report ────────────────────────────────────────────────────

interface DailySEOReport {
  run_date: string
  gsc_available: boolean
  total_gsc_rows: number
  opportunities_found: number
  fixes_generated: number
  fixes_applied: number
  blog_generated: boolean
  blog_title: string
  urls_indexed: number
  missing_topics: string[]
  top_opportunities: OpportunityPage[]
  ai_fixes: SEOFix[]
  summary: string
  duration_ms: number
}

async function saveSEOReport(supabase: SupabaseClient, report: DailySEOReport): Promise<void> {
  try {
    await supabase.from('seo_engine_logs').insert({
      run_date: report.run_date,
      gsc_available: report.gsc_available,
      total_gsc_rows: report.total_gsc_rows,
      opportunities_found: report.opportunities_found,
      fixes_generated: report.fixes_generated,
      fixes_applied: report.fixes_applied,
      blog_generated: report.blog_generated,
      blog_title: report.blog_title,
      urls_indexed: report.urls_indexed,
      missing_topics: report.missing_topics,
      top_opportunities: report.top_opportunities,
      ai_fixes: report.ai_fixes,
      summary: report.summary,
      duration_ms: report.duration_ms,
      created_at: new Date().toISOString(),
    })
  } catch {
    // Table may not exist yet — non-fatal
    console.warn('[SEOEngine] Could not save report to seo_engine_logs (table may not exist)')
  }
}

// ─── Main Engine Run ──────────────────────────────────────────────────────────

export interface SEOEngineResult {
  success: boolean
  duration_ms: number
  gsc_available: boolean
  gsc_rows: number
  opportunities: OpportunityPage[]
  fixes: SEOFix[]
  fixes_applied: number
  blog_generated: boolean
  blog_title: string
  blog_url: string
  urls_indexed: number
  missing_topics: string[]
  summary: string
  error?: string
}

export async function runSEOEngine(options: {
  generateBlog?: boolean
  applyFixes?: boolean
  indexUrls?: boolean
  daysBack?: number
} = {}): Promise<SEOEngineResult> {
  const {
    generateBlog = true,
    applyFixes = true,
    indexUrls = true,
    daysBack = 28,
  } = options

  const startTime = Date.now()
  const runDate = new Date().toISOString().split('T')[0]
  const supabase = getSupabase()

  let gscAvailable = false
  let gscRows: GSCRow[] = []
  let opportunities: OpportunityPage[] = []
  let fixes: SEOFix[] = []
  let fixesApplied = 0
  let blogGenerated = false
  let blogTitle = ''
  let blogUrl = ''
  let urlsIndexed = 0
  let missingTopics: string[] = []

  console.log('[SEOEngine] 🚀 Starting autonomous SEO run...')

  // ── Step 1: Fetch GSC Performance Data ──────────────────────────────────
  try {
    const token = await getGSCToken()
    if (token) {
      console.log('[SEOEngine] ✅ GSC token obtained')
      gscRows = await getGSCPerformance(token, daysBack)
      gscAvailable = gscRows.length > 0
      console.log(`[SEOEngine] 📊 GSC data: ${gscRows.length} rows`)
    } else {
      console.warn('[SEOEngine] ⚠️ No GSC credentials — running without performance data')
    }
  } catch (err) {
    console.warn('[SEOEngine] ⚠️ GSC fetch failed:', err instanceof Error ? err.message : String(err))
  }

  // ── Step 2: Find Opportunity Pages ──────────────────────────────────────
  if (gscRows.length > 0) {
    opportunities = findOpportunityPages(gscRows)
    console.log(`[SEOEngine] 🎯 Found ${opportunities.length} opportunity pages`)
  }

  // ── Step 3: Generate AI SEO Fixes ────────────────────────────────────────
  if (opportunities.length > 0) {
    try {
      fixes = await generateSEOFixes(opportunities)
      console.log(`[SEOEngine] 🤖 Generated ${fixes.length} AI fixes`)
    } catch (err) {
      console.warn('[SEOEngine] AI fix generation failed:', err instanceof Error ? err.message : String(err))
    }
  }

  // ── Step 4: Apply Fixes to Supabase ──────────────────────────────────────
  if (applyFixes && fixes.length > 0) {
    for (const fix of fixes) {
      const applied = await applyBlogSEOFix(supabase, fix)
      if (applied) {
        fixesApplied++
        console.log(`[SEOEngine] ✅ Applied fix to: ${fix.page}`)
      }
    }
  }

  // ── Step 5: Find Missing Topics from GSC ─────────────────────────────────
  if (gscRows.length > 0) {
    try {
      missingTopics = await findMissingTopics(gscRows, supabase)
      console.log(`[SEOEngine] 🔍 Missing topics: ${missingTopics.length}`)
    } catch { /* non-fatal */ }
  }

  // ── Step 6: Generate New Blog Post ───────────────────────────────────────
  if (generateBlog) {
    try {
      // Use a missing topic if available, otherwise let blog-generator pick best topic
      const topicToGenerate = missingTopics.length > 0 ? missingTopics[0] : undefined
      console.log(`[SEOEngine] 📝 Generating blog${topicToGenerate ? ` on: "${topicToGenerate}"` : ' (auto-topic)'}...`)

      const result = await generateAndSave(topicToGenerate)
      if (result.success && result.post) {
        blogGenerated = true
        blogTitle = result.post.title
        blogUrl = `${SITE}/blog/${result.post.slug}`
        console.log(`[SEOEngine] ✅ Blog generated: ${blogTitle}`)

        // Publish to all platforms
        await publishToAll(result.post).catch(err =>
          console.warn('[SEOEngine] Publish failed (non-critical):', err instanceof Error ? err.message : String(err))
        )
      }
    } catch (err) {
      console.warn('[SEOEngine] Blog generation failed:', err instanceof Error ? err.message : String(err))
    }
  }

  // ── Step 7: Index URLs ────────────────────────────────────────────────────
  if (indexUrls) {
    try {
      // Collect URLs to ping: new blog + recently modified pages + unindexed blogs
      const urlsToIndex: string[] = []

      // New blog
      if (blogUrl) urlsToIndex.push(blogUrl)

      // Recently published unindexed blogs (last 48h)
      const twoDaysAgo = new Date(Date.now() - 2 * 86400000).toISOString()
      const { data: recentPosts } = await supabase
        .from('blog_posts')
        .select('slug')
        .gte('created_at', twoDaysAgo)
        .limit(20)

      for (const post of (recentPosts || [])) {
        const url = `${SITE}/blog/${post.slug}`
        if (!urlsToIndex.includes(url)) urlsToIndex.push(url)
      }

      // Opportunity pages that got fixes
      for (const fix of fixes) {
        if (fix.page.startsWith('http')) urlsToIndex.push(fix.page)
      }

      if (urlsToIndex.length > 0) {
        const [indexNowRes, googleRes] = await Promise.allSettled([
          submitToIndexNow(urlsToIndex),
          submitToGoogle(urlsToIndex.slice(0, 50)),
        ])

        const inCount = indexNowRes.status === 'fulfilled'
          ? indexNowRes.value.reduce((s, r) => s + (r.submitted || 0), 0)
          : 0
        const gCount = googleRes.status === 'fulfilled' ? googleRes.value.submitted : 0
        urlsIndexed = Math.max(inCount, gCount)

        console.log(`[SEOEngine] 📡 Indexed ${urlsIndexed} URLs (IndexNow: ${inCount}, Google: ${gCount})`)
      }
    } catch (err) {
      console.warn('[SEOEngine] Indexing failed (non-critical):', err instanceof Error ? err.message : String(err))
    }
  }

  // ── Step 8: Generate AI Summary ───────────────────────────────────────────
  const duration = Date.now() - startTime
  let summary = `SEO Engine run on ${runDate}: `
  summary += gscAvailable ? `${gscRows.length} GSC rows analyzed, ` : 'No GSC data, '
  summary += `${opportunities.length} opportunities found, ${fixesApplied} fixes applied, `
  summary += blogGenerated ? `blog published: "${blogTitle}", ` : 'no blog generated, '
  summary += `${urlsIndexed} URLs indexed. Duration: ${(duration / 1000).toFixed(1)}s`

  // ── Step 9: Save Report ───────────────────────────────────────────────────
  await saveSEOReport(supabase, {
    run_date: runDate,
    gsc_available: gscAvailable,
    total_gsc_rows: gscRows.length,
    opportunities_found: opportunities.length,
    fixes_generated: fixes.length,
    fixes_applied: fixesApplied,
    blog_generated: blogGenerated,
    blog_title: blogTitle,
    urls_indexed: urlsIndexed,
    missing_topics: missingTopics,
    top_opportunities: opportunities.slice(0, 5),
    ai_fixes: fixes.slice(0, 5),
    summary,
    duration_ms: duration,
  })

  console.log(`[SEOEngine] ✅ Complete in ${(duration / 1000).toFixed(1)}s`)
  console.log(`[SEOEngine] ${summary}`)

  return {
    success: true,
    duration_ms: duration,
    gsc_available: gscAvailable,
    gsc_rows: gscRows.length,
    opportunities,
    fixes,
    fixes_applied: fixesApplied,
    blog_generated: blogGenerated,
    blog_title: blogTitle,
    blog_url: blogUrl,
    urls_indexed: urlsIndexed,
    missing_topics: missingTopics,
    summary,
  }
}
