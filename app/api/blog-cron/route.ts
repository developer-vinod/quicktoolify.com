import { NextRequest, NextResponse } from 'next/server'
import { generateAndSave } from '@/lib/blog-generator'
import { publishToAll } from '@/lib/blog-publisher'

// Called by Vercel Cron — see vercel.json
// Also secured with CRON_SECRET header

function isAuthorized(req: NextRequest): boolean {
  // Vercel Cron sends Authorization header automatically
  const auth = req.headers.get('authorization')
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  return auth === `Bearer ${secret}`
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

    return NextResponse.json({
      success: true,
      duration: Date.now() - startTime,
      post: {
        title: result.post.title,
        slug: result.post.slug,
        category: result.post.category,
        url: `https://www.quicktoolify.com/blog/${result.post.slug}`,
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
