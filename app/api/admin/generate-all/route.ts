import { NextRequest, NextResponse } from 'next/server'
import { generateAndSave } from '@/lib/blog-generator'
import { publishToAll } from '@/lib/blog-publisher'

export const maxDuration = 120

/**
 * POST /api/admin/generate-all
 *
 * One-click "Generate Everything":
 * 1. Generate AI blog post → save to DB
 * 2. Publish blog to all cross-platforms (WordPress, Blogger, LinkedIn, Bluesky, LiveJournal, Substack, Tumblr…)
 * 3. Generate video script for the same topic
 * 4. Publish video to YouTube (if configured + video URL provided) OR return script for manual recording
 * 5. Publish video natively to LinkedIn (video post with blog link)
 * 6. Return blog URL + video URL so both are interlinked
 *
 * Body params:
 *   topic?        — custom topic (leave empty for AI auto-pick)
 *   mode?         — 'auto' | 'custom'
 *   videoUrl?     — pre-recorded video URL from Cloudinary (optional — if provided, uploads to YouTube)
 *   toolName?     — tool name for video script
 *   toolSlug?     — tool slug for video script
 */

// ── Helpers ──────────────────────────────────────────────────────────────────

async function getYouTubeAccessToken(): Promise<string> {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id:     process.env.YOUTUBE_CLIENT_ID     || '',
      client_secret: process.env.YOUTUBE_CLIENT_SECRET || '',
      refresh_token: process.env.YOUTUBE_REFRESH_TOKEN || '',
      grant_type:    'refresh_token',
    }),
  })
  const data = await res.json() as { access_token?: string; error?: string }
  if (!data.access_token) throw new Error(`YouTube token: ${data.error}`)
  return data.access_token
}

async function uploadToYouTube(
  videoUrl: string,
  title: string,
  description: string,
  tags: string[],
): Promise<string> {
  const accessToken = await getYouTubeAccessToken()

  // Download video
  const vidRes = await fetch(videoUrl, { signal: AbortSignal.timeout(50000) })
  if (!vidRes.ok) throw new Error(`Download video failed: ${vidRes.status}`)
  const videoBuffer = Buffer.from(await vidRes.arrayBuffer())

  // Init resumable upload
  const initRes = await fetch(
    'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'X-Upload-Content-Type': 'video/mp4',
        'X-Upload-Content-Length': String(videoBuffer.length),
      },
      body: JSON.stringify({
        snippet: { title, description, tags: tags.slice(0, 30), categoryId: '28', defaultLanguage: 'en' },
        status:  { privacyStatus: 'public', madeForKids: false },
      }),
    }
  )
  if (!initRes.ok) throw new Error(`YouTube init failed: ${await initRes.text()}`)
  const uploadUrl = initRes.headers.get('Location')
  if (!uploadUrl) throw new Error('No YouTube upload URL returned')

  // Upload bytes
  const upRes = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': 'video/mp4', 'Content-Length': String(videoBuffer.length) },
    body: videoBuffer,
    signal: AbortSignal.timeout(55000),
  })
  if (!upRes.ok) throw new Error(`YouTube upload failed: ${upRes.status}`)

  const result = await upRes.json() as { id?: string; error?: { message: string } }
  if (result.error) throw new Error(result.error.message)
  if (!result.id)   throw new Error('No YouTube video ID returned')
  return result.id
}

async function generateVideoScript(topic: string, toolName: string, toolSlug: string): Promise<Record<string, unknown>> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.quicktoolify.com'}/api/admin/video-generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, toolName, toolSlug }),
    signal: AbortSignal.timeout(60000),
  })
  const data = await res.json() as { success: boolean; script?: Record<string, unknown>; message?: string }
  if (!data.success || !data.script) throw new Error(data.message || 'Video script generation failed')
  return data.script
}

// ── POST handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const results: Record<string, unknown> = {}

  try {
    const body = await req.json()
    const {
      topic,
      mode = 'auto',
      videoUrl,       // optional: pre-recorded video from Cloudinary
      toolName,
      toolSlug,
    } = body as {
      topic?: string
      mode?: string
      videoUrl?: string
      toolName?: string
      toolSlug?: string
    }

    // ── Step 1: Generate & save blog ─────────────────────────────────────────
    console.log('[GenerateAll] Step 1: Generating blog...')
    const blogResult = await generateAndSave(topic)
    if (!blogResult.success || !blogResult.post) {
      return NextResponse.json({ success: false, step: 'blog-generate', message: blogResult.error || 'Blog generation failed' }, { status: 500 })
    }
    const post = blogResult.post
    const blogUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.quicktoolify.com'}/blog/${post.slug}`
    results.blog = { success: true, slug: post.slug, title: post.title, url: blogUrl }
    console.log(`[GenerateAll] Blog generated: ${post.title}`)

    // ── Step 2: Generate video script ────────────────────────────────────────
    const resolvedToolName = toolName || post.title
    const resolvedToolSlug = toolSlug || post.slug
    console.log('[GenerateAll] Step 2: Generating video script...')
    let videoScript: Record<string, unknown> | null = null
    let videoYoutubeId: string | null = null
    let youtubeUrl: string | null = null

    try {
      videoScript = await generateVideoScript(post.title, resolvedToolName, resolvedToolSlug)
      results.videoScript = { success: true, title: videoScript.videoTitle }
      console.log('[GenerateAll] Video script generated ✅')
    } catch (err) {
      results.videoScript = { success: false, error: String(err) }
      console.warn('[GenerateAll] Video script failed:', err)
    }

    // ── Step 3: Upload video to YouTube (if videoUrl provided) ───────────────
    if (videoUrl && process.env.YOUTUBE_REFRESH_TOKEN) {
      console.log('[GenerateAll] Step 3: Uploading to YouTube...')
      try {
        const ytTitle       = videoScript?.videoTitle as string || post.title
        const ytDescription = [
          `${post.excerpt || ''}`,
          '',
          `📖 Full Article: ${blogUrl}`,
          '',
          `🛠️ Try 240+ Free AI Tools — No Signup: https://www.quicktoolify.com`,
          `🔗 More tools: https://www.quicktoolify.com/tools`,
          '',
          ((videoScript?.hashtags as string[]) || []).join(' '),
        ].join('\n')

        videoYoutubeId = await uploadToYouTube(
          videoUrl,
          ytTitle.slice(0, 100),
          ytDescription.slice(0, 5000),
          ((videoScript?.hashtags as string[]) || [post.title]).map((h: string) => h.replace('#', '')),
        )
        youtubeUrl = `https://www.youtube.com/watch?v=${videoYoutubeId}`
        results.youtube = { success: true, videoId: videoYoutubeId, url: youtubeUrl }
        console.log(`[GenerateAll] YouTube uploaded: ${youtubeUrl}`)
      } catch (err) {
        results.youtube = { success: false, error: String(err) }
        console.warn('[GenerateAll] YouTube upload failed:', err)
      }
    } else {
      results.youtube = { success: false, skipped: true, reason: videoUrl ? 'YOUTUBE_REFRESH_TOKEN not set' : 'No video file — record canvas first' }
    }

    // ── Step 4: Publish blog to all cross-platforms ───────────────────────────
    // Add YouTube URL to blog post for interlinking before publishing
    const enrichedPost = {
      ...post,
      content: youtubeUrl
        ? `${post.content}\n\n---\n🎬 **Watch the video:** [${post.title} — YouTube](${youtubeUrl})\n📖 [Full article](${blogUrl})`
        : post.content,
    }
    console.log('[GenerateAll] Step 4: Publishing to all platforms...')
    const publishResults = await publishToAll(enrichedPost)
    results.platforms = publishResults
    const succeeded = publishResults.filter(r => r.success).length
    console.log(`[GenerateAll] Published to ${succeeded}/${publishResults.length} platforms`)

    // ── Step 5: Post video to LinkedIn natively (if YouTube upload succeeded) ─
    if (youtubeUrl && process.env.LINKEDIN_ACCESS_TOKEN && process.env.LINKEDIN_PERSON_ID) {
      console.log('[GenerateAll] Step 5: Posting video link to LinkedIn...')
      try {
        const linkedinText = [
          `🎬 ${videoScript?.videoTitle || post.title}`,
          '',
          post.excerpt || '',
          '',
          `📖 Full article: ${blogUrl}`,
          `▶️ Watch video: ${youtubeUrl}`,
          '',
          `🛠️ QuickToolify — 240+ free tools, no signup, no watermark`,
          '',
          ((videoScript?.hashtags as string[]) || []).slice(0, 5).join(' '),
        ].join('\n')

        const liRes = await fetch('https://api.linkedin.com/v2/ugcPosts', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.LINKEDIN_ACCESS_TOKEN}`,
            'Content-Type': 'application/json',
            'X-Restli-Protocol-Version': '2.0.0',
          },
          body: JSON.stringify({
            author: `urn:li:person:${process.env.LINKEDIN_PERSON_ID}`,
            lifecycleState: 'PUBLISHED',
            specificContent: {
              'com.linkedin.ugc.ShareContent': {
                shareCommentary: { text: linkedinText },
                shareMediaCategory: 'ARTICLE',
                media: [{
                  status: 'READY',
                  description: { text: post.excerpt || '' },
                  originalUrl: youtubeUrl,
                  title: { text: (videoScript?.videoTitle || post.title) as string },
                }],
              },
            },
            visibility: { 'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC' },
          }),
        })
        results.linkedinVideo = liRes.ok
          ? { success: true, url: youtubeUrl }
          : { success: false, error: `LinkedIn ${liRes.status}` }
      } catch (err) {
        results.linkedinVideo = { success: false, error: String(err) }
      }
    }

    // ── Done ─────────────────────────────────────────────────────────────────
    return NextResponse.json({
      success: true,
      blogUrl,
      youtubeUrl,
      videoScript: videoScript ? { title: videoScript.videoTitle, scenes: (videoScript.scenes as unknown[])?.length } : null,
      results,
      summary: {
        blog:      '✅ Generated & saved',
        platforms: `✅ Published to ${succeeded}/${publishResults.length} platforms`,
        video:     videoScript ? '✅ Script generated' : '⚠️ Script failed',
        youtube:   youtubeUrl ? `✅ ${youtubeUrl}` : '⏭️ Skipped (record video first)',
      },
    })

  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    console.error('[GenerateAll] Fatal error:', msg)
    return NextResponse.json({ success: false, message: msg, results }, { status: 500 })
  }
}
