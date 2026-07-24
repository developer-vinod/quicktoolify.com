import { NextRequest, NextResponse } from 'next/server'
import { generateAndSave } from '@/lib/blog-generator'
import { publishToAll } from '@/lib/blog-publisher'
import { generateVideoScript } from '@/lib/video-generator'

export const maxDuration = 60

// ── YouTube helpers ───────────────────────────────────────────────────────────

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
  const vidRes = await fetch(videoUrl, { signal: AbortSignal.timeout(50000) })
  if (!vidRes.ok) throw new Error(`Download video failed: ${vidRes.status}`)
  const videoBuffer = Buffer.from(await vidRes.arrayBuffer())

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
  if (!initRes.ok) throw new Error(`YouTube init: ${await initRes.text()}`)
  const uploadUrl = initRes.headers.get('Location')
  if (!uploadUrl) throw new Error('No YouTube upload URL')
  const upRes = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': 'video/mp4', 'Content-Length': String(videoBuffer.length) },
    body: videoBuffer,
    signal: AbortSignal.timeout(55000),
  })
  if (!upRes.ok) throw new Error(`YouTube upload: ${upRes.status}`)
  const result = await upRes.json() as { id?: string; error?: { message: string } }
  if (result.error) throw new Error(result.error.message)
  if (!result.id) throw new Error('No video ID returned')
  return result.id
}

// Post to YouTube Community (no video needed — text + link post)
async function postYouTubeCommunity(
  text: string,
): Promise<string> {
  const accessToken = await getYouTubeAccessToken()
  const channelId = process.env.YOUTUBE_CHANNEL_ID || ''
  const res = await fetch('https://www.googleapis.com/youtube/v3/posts?part=snippet', {
    method: 'POST',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      snippet: {
        channelId,
        postText: text.slice(0, 1000),
        // Community posts are text-based, no video required
      },
    }),
  })
  if (!res.ok) throw new Error(`YouTube Community: ${res.status}`)
  const data = await res.json() as { id?: string }
  return data.id || 'posted'
}

// ── POST handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const results: Record<string, unknown> = {}

  try {
    const body = await req.json()
    const { topic, videoUrl, toolName, toolSlug } = body as {
      topic?: string
      videoUrl?: string
      toolName?: string
      toolSlug?: string
    }

    const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.quicktoolify.com'

    // ── Step 1: Blog generation + Video script IN PARALLEL ───────────────────
    // Both AI calls run simultaneously — stays within 60s Vercel limit
    console.log('[GenerateAll] Step 1: Blog + Video script in parallel...')

    const [blogResult, videoResult] = await Promise.allSettled([
      generateAndSave(topic),
      generateVideoScript(toolName || topic || 'online tools', toolName, toolSlug).catch(e => ({ error: String(e) })),
    ])

    // Handle blog result
    if (blogResult.status === 'rejected' || !blogResult.value?.success || !blogResult.value?.post) {
      const err = blogResult.status === 'rejected' ? String(blogResult.reason) : blogResult.value?.error
      return NextResponse.json({ success: false, step: 'blog-generate', message: err || 'Blog generation failed' }, { status: 500 })
    }
    const post = blogResult.value.post!
    const blogUrl = `${SITE}/blog/${post.slug}`
    results.blog = { success: true, slug: post.slug, title: post.title, url: blogUrl }
    console.log(`[GenerateAll] Blog ✅: ${post.title}`)

    // Handle video script result
    let videoScript: Record<string, unknown> | null = null
    if (videoResult.status === 'fulfilled' && 'script' in (videoResult.value as object)) {
      videoScript = (videoResult.value as { script: Record<string, unknown> }).script
      results.videoScript = { success: true, title: videoScript.videoTitle }
      console.log('[GenerateAll] Video script ✅')
    } else {
      const errMsg = videoResult.status === 'rejected' ? String(videoResult.reason) : String((videoResult.value as { error: string }).error)
      results.videoScript = { success: false, error: errMsg }
      console.warn('[GenerateAll] Video script failed:', errMsg)
    }

    // ── Step 2: Publish blog + YouTube Community post IN PARALLEL ────────────
    let videoYoutubeId: string | null = null
    let youtubeUrl: string | null = null

    const ytTitle = (videoScript?.youtubeTitle || videoScript?.videoTitle || post.title) as string
    const ytDescription = videoScript?.youtubeDescription as string || [
      post.excerpt || '',
      '',
      `📖 Full Article: ${blogUrl}?utm_source=youtube&utm_medium=community&utm_campaign=blog-video`,
      `🛠️ Try 240+ Free AI Tools — No Signup: ${SITE}`,
      '',
      ((videoScript?.hashtags as string[]) || []).join(' '),
    ].join('\n')
    const ytTags = ((videoScript?.seoTags as string[]) || (videoScript?.hashtags as string[]) || [post.title]).map((h: string) => h.replace('#', ''))

    // Community post text (no video required)
    const communityText = [
      `🎬 ${ytTitle}`,
      '',
      post.excerpt || '',
      '',
      `📖 Read the full guide: ${blogUrl}?utm_source=youtube&utm_medium=community&utm_campaign=blog`,
      '',
      `🛠️ Try it FREE at quicktoolify.com — 240+ tools, no signup`,
      '',
      ((videoScript?.hashtags as string[]) || []).slice(0, 5).join(' '),
    ].join('\n')

    const enrichedPost = {
      ...post,
      content: youtubeUrl
        ? `${post.content}\n\n---\n🎬 **Watch:** [${ytTitle}](${youtubeUrl}?utm_source=blog&utm_medium=embed)\n📖 [Full article](${blogUrl})`
        : post.content,
    }

    const [publishSettled, ytSettled] = await Promise.allSettled([
      publishToAll(enrichedPost),
      videoUrl && process.env.YOUTUBE_REFRESH_TOKEN
        ? uploadToYouTube(videoUrl, ytTitle.slice(0, 100), ytDescription.slice(0, 5000), ytTags)
        : process.env.YOUTUBE_REFRESH_TOKEN
          ? postYouTubeCommunity(communityText).then(() => null) // community post, no video ID
          : Promise.reject('YouTube not configured'),
    ])

    // Platforms result
    if (publishSettled.status === 'fulfilled') {
      const publishResults = publishSettled.value
      const succeeded = publishResults.filter(r => r.success).length
      results.platforms = publishResults
      console.log(`[GenerateAll] Published to ${succeeded}/${publishResults.length} platforms`)
    } else {
      results.platforms = { error: String(publishSettled.reason) }
    }

    // YouTube result
    if (ytSettled.status === 'fulfilled') {
      videoYoutubeId = ytSettled.value as string | null
      if (videoYoutubeId) {
        youtubeUrl = `https://www.youtube.com/watch?v=${videoYoutubeId}`
        results.youtube = { success: true, videoId: videoYoutubeId, url: youtubeUrl }
        console.log(`[GenerateAll] YouTube video ✅: ${youtubeUrl}`)
      } else {
        // Community post succeeded (no video ID)
        youtubeUrl = `https://www.youtube.com/channel/${process.env.YOUTUBE_CHANNEL_ID}/community`
        results.youtube = { success: true, type: 'community-post', url: youtubeUrl }
        console.log('[GenerateAll] YouTube community post ✅')
      }
    } else {
      const ytReason = String(ytSettled.reason)
      results.youtube = ytReason.includes('configured')
        ? { success: false, skipped: true, reason: 'YouTube not configured' }
        : { success: false, error: ytReason }
    }

    // ── Step 3: LinkedIn video post (if YouTube succeeded) ───────────────────
    if (youtubeUrl && process.env.LINKEDIN_ACCESS_TOKEN && process.env.LINKEDIN_PERSON_ID) {
      try {
        const liText = [`🎬 ${ytTitle}`, '', post.excerpt || '', '', `📖 ${blogUrl}`, `▶️ ${youtubeUrl}`, '', `🛠️ QuickToolify — 240+ free tools, no signup`, '', ((videoScript?.hashtags as string[]) || []).slice(0, 5).join(' ')].join('\n')
        const liRes = await fetch('https://api.linkedin.com/v2/ugcPosts', {
          method: 'POST',
          headers: { Authorization: `Bearer ${process.env.LINKEDIN_ACCESS_TOKEN}`, 'Content-Type': 'application/json', 'X-Restli-Protocol-Version': '2.0.0' },
          body: JSON.stringify({ author: `urn:li:person:${process.env.LINKEDIN_PERSON_ID}`, lifecycleState: 'PUBLISHED', specificContent: { 'com.linkedin.ugc.ShareContent': { shareCommentary: { text: liText }, shareMediaCategory: 'ARTICLE', media: [{ status: 'READY', description: { text: post.excerpt || '' }, originalUrl: youtubeUrl, title: { text: ytTitle } }] } }, visibility: { 'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC' } }),
        })
        results.linkedinVideo = liRes.ok ? { success: true } : { success: false, error: `LinkedIn ${liRes.status}` }
      } catch (err) { results.linkedinVideo = { success: false, error: String(err) } }
    }

    // ── Response ──────────────────────────────────────────────────────────────
    const platforms = Array.isArray(results.platforms) ? results.platforms as Array<{success:boolean}> : []
    const succeeded = platforms.filter(r => r.success).length
    const ytResult = results.youtube as { success?: boolean; type?: string; url?: string; skipped?: boolean }
    const ytSummary = ytResult?.success
      ? ytResult.type === 'community-post'
        ? `✅ YouTube Community post published`
        : `✅ ${youtubeUrl}`
      : ytResult?.skipped
        ? '⏭️ YouTube not configured'
        : `⚠️ ${(results.youtube as {error?:string})?.error || 'failed'}`

    return NextResponse.json({
      success: true,
      blogUrl,
      youtubeUrl,
      videoScript: videoScript ? { title: videoScript.videoTitle, scenes: (videoScript.scenes as unknown[])?.length } : null,
      results,
      summary: {
        blog:      '✅ Generated & saved',
        platforms: `${succeeded > 0 ? '✅' : '⚠️'} Published to ${succeeded}/${platforms.length} platforms`,
        video:     videoScript ? '✅ Script generated' : '⚠️ Script failed',
        youtube:   ytSummary,
      },
    })

  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    console.error('[GenerateAll] Fatal error:', msg)
    return NextResponse.json({ success: false, message: msg, results }, { status: 500 })
  }
}
