/**
 * auto-indexer.ts
 * Submits URLs to search engines automatically using:
 * 1. IndexNow (Bing, Yandex, Seznam, Naver — one call submits to all)
 * 2. Google Search Console Indexing API (requires service account)
 *
 * Called from: blog-cron (new blog), admin/auto-optimize (bulk), manual trigger
 */

const SITE = 'https://www.quicktoolify.com'

// ─── IndexNow ────────────────────────────────────────────────────────────────
// Single key file must exist at: /public/<key>.txt  (content = key itself)
// Submits to Bing, Yandex, Seznam, Naver simultaneously

export async function submitToIndexNow(urls: string[]): Promise<{
  success: boolean
  engine: string
  submitted: number
  error?: string
}[]> {
  const key = process.env.INDEXNOW_KEY
  if (!key) {
    return [{ success: false, engine: 'IndexNow', submitted: 0, error: 'INDEXNOW_KEY not set in env' }]
  }

  // IndexNow accepts max 10,000 URLs per request — chunk if needed
  const chunks: string[][] = []
  for (let i = 0; i < urls.length; i += 10000) {
    chunks.push(urls.slice(i, i + 10000))
  }

  const results = []

  for (const chunk of chunks) {
    // Submit to Bing (which relays to all IndexNow partners automatically)
    try {
      const res = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          host: 'www.quicktoolify.com',
          key,
          keyLocation: `${SITE}/${key}.txt`,
          urlList: chunk,
        }),
      })

      if (res.status === 200 || res.status === 202) {
        results.push({ success: true, engine: 'IndexNow (Bing/Yandex/Seznam)', submitted: chunk.length })
      } else {
        const text = await res.text().catch(() => '')
        results.push({
          success: false,
          engine: 'IndexNow',
          submitted: 0,
          error: `HTTP ${res.status}: ${text.slice(0, 200)}`,
        })
      }
    } catch (err) {
      results.push({
        success: false,
        engine: 'IndexNow',
        submitted: 0,
        error: err instanceof Error ? err.message : String(err),
      })
    }
  }

  return results
}

// ─── Google Indexing API ──────────────────────────────────────────────────────
// Requires: GOOGLE_INDEXING_CLIENT_EMAIL + GOOGLE_INDEXING_PRIVATE_KEY in env
// Best for: Blog articles, JobPosting, BroadcastEvent pages
// Quota: 200 URLs/day (free)

async function getGoogleIndexingToken(): Promise<string> {
  // Support two env var formats:
  // 1. GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY  = full JSON string (from service account JSON file)
  // 2. GOOGLE_INDEXING_CLIENT_EMAIL + GOOGLE_INDEXING_PRIVATE_KEY = individual fields

  let clientEmail: string | undefined
  let privateKey: string | undefined

  // Format 1: full JSON service account key
  const serviceAccountJson = process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY
  if (serviceAccountJson) {
    try {
      const sa = JSON.parse(serviceAccountJson) as { client_email: string; private_key: string }
      clientEmail = sa.client_email
      privateKey = sa.private_key
    } catch {
      throw new Error('GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY is not valid JSON')
    }
  }

  // Format 2: individual env vars (fallback)
  if (!clientEmail) clientEmail = process.env.GOOGLE_INDEXING_CLIENT_EMAIL
  if (!privateKey) privateKey = process.env.GOOGLE_INDEXING_PRIVATE_KEY?.replace(/\\n/g, '\n')

  if (!clientEmail || !privateKey) {
    throw new Error('Google Indexing API: Set GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY (full JSON) or GOOGLE_INDEXING_CLIENT_EMAIL + GOOGLE_INDEXING_PRIVATE_KEY')
  }

  // Create JWT for Google OAuth2
  const now = Math.floor(Date.now() / 1000)
  const payload = {
    iss: clientEmail,
    scope: 'https://www.googleapis.com/auth/indexing',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  }

  // Build JWT manually (no external libs needed)
  const crypto = await import('crypto')
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url')
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sigInput = `${header}.${body}`
  const signature = crypto.createSign('RSA-SHA256').update(sigInput).sign(privateKey, 'base64url')
  const jwt = `${sigInput}.${signature}`

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  })

  const tokenData = await tokenRes.json() as { access_token?: string; error?: string }
  if (!tokenData.access_token) throw new Error(`Google token error: ${tokenData.error}`)
  return tokenData.access_token
}

export async function submitToGoogle(urls: string[]): Promise<{
  success: boolean
  engine: string
  submitted: number
  failed: number
  errors: string[]
}> {
  if (!process.env.GOOGLE_INDEXING_CLIENT_EMAIL || !process.env.GOOGLE_INDEXING_PRIVATE_KEY) {
    return {
      success: false,
      engine: 'Google Indexing API',
      submitted: 0,
      failed: urls.length,
      errors: ['GOOGLE_INDEXING_CLIENT_EMAIL or GOOGLE_INDEXING_PRIVATE_KEY not configured'],
    }
  }

  try {
    const token = await getGoogleIndexingToken()
    let submitted = 0
    let failed = 0
    const errors: string[] = []

    // Google Indexing API: one request per URL, max 200/day
    // Batch limit: process up to 100 at a time to be safe
    const limited = urls.slice(0, 100)

    for (const url of limited) {
      try {
        const res = await fetch('https://indexing.googleapis.com/v3/urlNotifications:publish', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ url, type: 'URL_UPDATED' }),
        })

        if (res.ok) {
          submitted++
        } else {
          const data = await res.json().catch(() => ({})) as { error?: { message: string } }
          failed++
          errors.push(`${url}: ${data.error?.message || res.status}`)
        }
      } catch (err) {
        failed++
        errors.push(`${url}: ${err instanceof Error ? err.message : String(err)}`)
      }
    }

    return {
      success: submitted > 0,
      engine: 'Google Indexing API',
      submitted,
      failed,
      errors: errors.slice(0, 10), // limit error list
    }
  } catch (err) {
    return {
      success: false,
      engine: 'Google Indexing API',
      submitted: 0,
      failed: urls.length,
      errors: [err instanceof Error ? err.message : String(err)],
    }
  }
}

// ─── Bing Webmaster API ───────────────────────────────────────────────────────
// Alternative to IndexNow — uses BING_WEBMASTER_API_KEY
// Submits URLs directly to Bing

export async function submitToBingWebmaster(urls: string[]): Promise<{
  success: boolean
  engine: string
  submitted: number
  error?: string
}> {
  const apiKey = process.env.BING_WEBMASTER_API_KEY
  if (!apiKey) {
    return { success: false, engine: 'Bing Webmaster', submitted: 0, error: 'BING_WEBMASTER_API_KEY not set' }
  }

  try {
    const res = await fetch(
      `https://ssl.bing.com/webmaster/api.svc/json/SubmitUrlbatch?apikey=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          siteUrl: SITE,
          urlList: urls.slice(0, 500), // Bing limit: 500/day
        }),
      }
    )

    if (res.ok) {
      return { success: true, engine: 'Bing Webmaster', submitted: Math.min(urls.length, 500) }
    } else {
      const text = await res.text().catch(() => '')
      return { success: false, engine: 'Bing Webmaster', submitted: 0, error: `HTTP ${res.status}: ${text.slice(0, 150)}` }
    }
  } catch (err) {
    return { success: false, engine: 'Bing Webmaster', submitted: 0, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Submit All Engines ───────────────────────────────────────────────────────

export async function submitUrlsToAllEngines(urls: string[]): Promise<{
  totalUrls: number
  results: Array<{
    engine: string
    success: boolean
    submitted?: number
    failed?: number
    error?: string
  }>
}> {
  console.log(`[AutoIndexer] Submitting ${urls.length} URLs to search engines...`)

  const [indexNowResults, googleResult] = await Promise.allSettled([
    submitToIndexNow(urls),
    submitToGoogle(urls),
  ])

  const results = []

  // IndexNow results (array)
  if (indexNowResults.status === 'fulfilled') {
    results.push(...indexNowResults.value.map(r => ({
      engine: r.engine,
      success: r.success,
      submitted: r.submitted,
      error: r.error,
    })))
  } else {
    results.push({ engine: 'IndexNow', success: false, submitted: 0, error: String(indexNowResults.reason) })
  }

  // Google result
  if (googleResult.status === 'fulfilled') {
    results.push({
      engine: googleResult.value.engine,
      success: googleResult.value.success,
      submitted: googleResult.value.submitted,
      failed: googleResult.value.failed,
      error: googleResult.value.errors[0],
    })
  } else {
    results.push({ engine: 'Google Indexing API', success: false, submitted: 0, error: String(googleResult.reason) })
  }

  console.log('[AutoIndexer] Results:', results.map(r => `${r.engine}: ${r.success ? `✅ ${r.submitted}` : `❌ ${r.error}`}`).join(' | '))

  return { totalUrls: urls.length, results }
}

// ─── Get All Site URLs ────────────────────────────────────────────────────────
// Fetches from /sitemap.xml and adds blog posts from Supabase

export async function getAllSiteUrls(): Promise<string[]> {
  const urls = new Set<string>()

  // 1. Fetch sitemap.xml
  try {
    const res = await fetch(`${SITE}/sitemap.xml`, { cache: 'no-store' })
    const xml = await res.text()
    const matches = xml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)
    for (const match of matches) {
      urls.add(match[1].trim())
    }
    console.log(`[AutoIndexer] Got ${urls.size} URLs from sitemap.xml`)
  } catch (err) {
    console.error('[AutoIndexer] Failed to fetch sitemap:', err)
  }

  // 2. Add blog URLs from Supabase (blog posts may not all be in static sitemap)
  try {
    const { createClient } = await import('@supabase/supabase-js')
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
    const { data } = await supabase
      .from('blog_posts')
      .select('slug')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(500)

    if (data) {
      data.forEach(post => urls.add(`${SITE}/blog/${post.slug}`))
      console.log(`[AutoIndexer] Added ${data.length} blog URLs from Supabase`)
    }
  } catch (err) {
    console.error('[AutoIndexer] Failed to fetch blog URLs from Supabase:', err)
  }

  return Array.from(urls)
}

// ─── Index Single URL ─────────────────────────────────────────────────────────
// Called after new blog post is published

export async function indexSingleUrl(url: string) {
  return submitUrlsToAllEngines([url])
}
