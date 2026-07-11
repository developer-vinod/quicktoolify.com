import { NextRequest, NextResponse } from 'next/server'
import { generateAndSave } from '@/lib/blog-generator'
import { publishToAll } from '@/lib/blog-publisher'
import { submitToIndexNow } from '@/lib/auto-indexer'
import { createClient } from '@supabase/supabase-js'

function isAuthorized(req: NextRequest): boolean {
  const auth = req.headers.get('authorization')
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  return auth === `Bearer ${secret}` || req.nextUrl.searchParams.get('secret') === secret
}

// Save cross-platform publish results to Supabase cross_post_logs
async function saveCrossPostLogs(
  slug: string,
  results: Array<{ platform: string; success: boolean; url?: string; error?: string }>
) {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
    const rows = results
      .filter(r => r.success && r.url) // only save successful publishes with URLs
      .map(r => ({
        blog_slug: slug,
        platform: r.platform.toLowerCase().replace(/[^a-z0-9]/g, ''),
        success: r.success,
        url: r.url || null,
        error: r.error || null,
      }))

    if (rows.length > 0) {
      await supabase.from('cross_post_logs').insert(rows)
      console.log(`[BlogCron] Saved ${rows.length} cross-post URLs to Supabase`)
    }
  } catch (err) {
    console.error('[BlogCron] Failed to save cross_post_logs:', err)
  }
}

// Submit all cross-platform URLs to IndexNow (Bing/Yandex)
async function indexAllUrls(mainUrl: string, crossUrls: string[]) {
  const allUrls = [mainUrl, ...crossUrls].filter(Boolean)
  try {
    const results = await submitToIndexNow(allUrls)
    console.log(`[BlogCron] IndexNow: ${results[0]?.submitted || 0} URLs submitted`)
    return results
  } catch (err) {
    console.error('[BlogCron] IndexNow failed:', err)
    return []
  }
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const startTime = Date.now()

  try {
    console.log('[BlogCron] Starting daily blog generation...')

    // Generate one blog post and save to Supabase
    const result = await generateAndSave()

    if (!result.success || !result.post) {
      console.error('[BlogCron] Generation failed:', result.error)
      return NextResponse.json({
        success: false,
        error: result.error,
        duration: Date.now() - startTime,
      }, { status: 500 })
    }

    console.log('[BlogCron] Generated:', result.post.title)

    // Publish to all configured platforms
    const publishResults = await publishToAll(result.post)
    const succeeded = publishResults.filter((r: { success: boolean }) => r.success)
    const failed = publishResults.filter((r: { success: boolean }) => !r.success)

    console.log(`[BlogCron] Published to ${succeeded.length}/${publishResults.length} platforms`)
    if (failed.length > 0) {
      console.warn('[BlogCron] Failed platforms:', failed.map((r: { platform: string; error?: string }) => `${r.platform}: ${r.error}`).join(', '))
    }

    // Save cross-platform URLs to Supabase cross_post_logs
    await saveCrossPostLogs(result.post.slug, publishResults)

    // Collect all URLs to index: main blog + all cross-platform URLs
    const blogUrl = `https://www.quicktoolify.com/blog/${result.post.slug}`
    const crossUrls = succeeded
      .map((r: { url?: string }) => r.url)
      .filter((u): u is string => !!u && u.startsWith('http'))

    console.log(`[BlogCron] Indexing ${1 + crossUrls.length} URLs (main + ${crossUrls.length} cross-platform)`)
    const indexResults = await indexAllUrls(blogUrl, crossUrls)

    return NextResponse.json({
      success: true,
      duration: Date.now() - startTime,
      post: {
        title: result.post.title,
        slug: result.post.slug,
        category: result.post.category,
        url: blogUrl,
      },
      platforms: {
        total: publishResults.length,
        succeeded: succeeded.length,
        failed: failed.length,
        results: publishResults.map((r: { platform: string; success: boolean; url?: string; error?: string }) => ({
          platform: r.platform,
          success: r.success,
          url: r.url,
          error: r.error,
        })),
      },
      indexing: {
        urls_submitted: 1 + crossUrls.length,
        main_url: blogUrl,
        cross_platform_urls: crossUrls,
        engines: indexResults.map((r: { engine: string; success: boolean; submitted: number; error?: string }) => ({
          engine: r.engine,
          success: r.success,
          submitted: r.submitted,
          error: r.error,
        })),
      },
    })
  } catch (err: any) {
    console.error('[BlogCron] Unexpected error:', err.message)
    return NextResponse.json({
      success: false,
      error: err.message,
      duration: Date.now() - startTime,
    }, { status: 500 })
  }
}
