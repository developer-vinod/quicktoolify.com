import { NextRequest, NextResponse } from 'next/server'
import { generateAndSave } from '@/lib/blog-generator'
import { publishToAll } from '@/lib/blog-publisher'
import { submitToIndexNow } from '@/lib/auto-indexer'

export const maxDuration = 10

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  return req.headers.get('authorization') === `Bearer ${secret}` ||
         req.nextUrl.searchParams.get('secret') === secret
}

async function runGenerate(topic?: string) {
  const startTime = Date.now()

  // Generate blog post
  const result = await generateAndSave(topic)
  if (!result.success || !result.post) {
    return { success: false, error: result.error || 'Generation failed', duration_ms: Date.now() - startTime }
  }

  const post = result.post

  // Publish to all platforms
  let publishResults: Array<{ platform: string; success: boolean; url?: string; error?: string }> = []
  try {
    publishResults = await publishToAll(post)
  } catch (e) {
    console.error('[Generate] publishToAll failed:', e)
  }

  // Submit to IndexNow
  try {
    const SITE = 'https://www.quicktoolify.com'
    await submitToIndexNow([`${SITE}/blog/${post.slug}`])
  } catch (e) {
    console.error('[Generate] IndexNow failed:', e)
  }

  const successCount = publishResults.filter(r => r.success).length
  const failCount = publishResults.filter(r => !r.success).length

  return {
    success: true,
    slug: post.slug,
    title: post.title,
    duration_ms: Date.now() - startTime,
    publish: {
      total: publishResults.length,
      success: successCount,
      failed: failCount,
      results: publishResults.map(r => ({ platform: r.platform, success: r.success, url: r.url, error: r.error })),
    },
  }
}

// GET — called by cron master (fireBackground uses GET)
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const topic = req.nextUrl.searchParams.get('topic') || undefined
  try {
    const result = await runGenerate(topic)
    return NextResponse.json(result)
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    console.error('[Generate GET] Error:', msg)
    return NextResponse.json({ success: false, error: msg }, { status: 500 })
  }
}

// POST — manual trigger from admin panel
export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const body = await req.json().catch(() => ({})) as { topic?: string }
    const result = await runGenerate(body.topic)
    return NextResponse.json(result)
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    console.error('[Generate POST] Error:', msg)
    return NextResponse.json({ success: false, error: msg }, { status: 500 })
  }
}
