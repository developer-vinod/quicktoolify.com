import { NextRequest, NextResponse } from 'next/server'
import { generateAndSave } from '@/lib/blog-generator'
import { publishToAll, type PublishResult } from '@/lib/blog-publisher'
import { indexSingleUrl } from '@/lib/auto-indexer'

// Secure this endpoint with CRON_SECRET
function isAuthorized(req: NextRequest): boolean {
  const auth = req.headers.get('authorization')
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  return auth === `Bearer ${secret}`
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await req.json().catch(() => ({})) as { topic?: string; publish?: boolean }
    const topic = body.topic as string | undefined
    const shouldPublish = body.publish !== false // default: publish

    // 1. Generate + save to Supabase
    const result = await generateAndSave(topic)
    if (!result.success || !result.post) {
      return NextResponse.json({ success: false, error: result.error }, { status: 500 })
    }

    // 2. Publish to all platforms
    let publishResults: PublishResult[] = []
    if (shouldPublish) {
      publishResults = await publishToAll(result.post)
    }

    const published = publishResults.filter(r => r.success).length

    // Auto-index the new blog post
    const blogUrl = `https://www.quicktoolify.com/blog/${result.post.slug}`
    const indexResult = await indexSingleUrl(blogUrl).catch(() => null)

    return NextResponse.json({
      success: true,
      post: {
        title: result.post.title,
        slug: result.post.slug,
        category: result.post.category,
        reading_time: result.post.reading_time,
        url: blogUrl,
      },
      platforms: {
        attempted: publishResults.length,
        succeeded: published,
        results: publishResults,
      },
      indexing: indexResult ? {
        engines: indexResult.results.map(r => ({ engine: r.engine, success: r.success, submitted: r.submitted })),
      } : null,
    })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}

// GET for quick test without body
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const result = await generateAndSave()
    if (!result.success || !result.post) {
      return NextResponse.json({ success: false, error: result.error }, { status: 500 })
    }
    const publishResults = await publishToAll(result.post)
    const published = publishResults.filter((r: { success: boolean }) => r.success).length
    return NextResponse.json({
      success: true,
      post: { title: result.post.title, slug: result.post.slug, url: `https://www.quicktoolify.com/blog/${result.post.slug}` },
      platforms: { succeeded: published, total: publishResults.length, results: publishResults },
    })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
