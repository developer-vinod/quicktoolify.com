import { NextRequest, NextResponse } from 'next/server'
import { generateAndSave } from '@/lib/blog-generator'
import { publishToAll } from '@/lib/blog-publisher'
import { generateVideoScript } from '@/lib/video-generator'

export const maxDuration = 60

// ── Cloudinary helpers ────────────────────────────────────────────────────────

async function getCloudinarySignature(
  params: Record<string, string>,
  apiSecret: string
): Promise<string> {
  const sorted = Object.keys(params).sort()
    .map(k => `${k}=${params[k]}`).join('&')
  const str = sorted + apiSecret
  const encoder = new TextEncoder()
  const data = encoder.encode(str)
  const hashBuf = await crypto.subtle.digest('SHA-1', data)
  return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('')
}

/**
 * Creates a short MP4 video using Cloudinary's video transformation API.
 * Uses a pre-made base template (purple gradient background video) and
 * overlays the title text dynamically.
 * Returns { publicId, url } — must be deleted after use.
 */
async function generateVideoOnCloudinary(
  title: string,
  excerpt: string,
  hashtags: string[],
  slug: string,
): Promise<{ publicId: string; url: string }> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || ''
  const apiKey    = process.env.CLOUDINARY_API_KEY    || ''
  const apiSecret = process.env.CLOUDINARY_API_SECRET || ''

  if (!cloudName || !apiKey || !apiSecret) throw new Error('Cloudinary not configured')

  const timestamp  = String(Math.floor(Date.now() / 1000))
  const publicId   = `quicktoolify/temp-videos/${slug}-${timestamp}`

  // Clean text for Cloudinary overlay (no special chars)
  const cleanTitle   = title.replace(/[^a-zA-Z0-9 .,!?]/g, '').slice(0, 60)
  const cleanExcerpt = excerpt.replace(/[^a-zA-Z0-9 .,!?]/g, '').slice(0, 80)
  const tags         = hashtags.slice(0, 3).map(h => h.replace('#', '')).join(' ')

  // Use Cloudinary's URL-based video generation:
  // Start from a base purple gradient video (9:16 for Shorts)
  // and overlay text dynamically via transformation
  const baseVideo   = 'quicktoolify/base-short-template' // we'll use a solid color video
  const transformation = [
    'w_1080,h_1920,c_fill,b_rgb:4f46e5',           // 9:16 purple background
    `l_text:Arial_52_bold:${encodeURIComponent(cleanTitle)},co_white,g_center,y_-200,w_900,c_fit`,
    `l_text:Arial_32:${encodeURIComponent(cleanExcerpt)},co_white,g_center,y_0,w_850,c_fit`,
    `l_text:Arial_36_bold:quicktoolify.com,co_yellow,g_center,y_300`,
    `l_text:Arial_28:${encodeURIComponent(tags)},co_rgb:c4b5fd,g_center,y_420`,
    'du_15',  // 15 second duration
    'f_mp4',
    'q_auto',
  ].join('/')

  // Generate using Cloudinary fetch/generate URL
  const generateUrl = `https://res.cloudinary.com/${cloudName}/video/upload/${transformation}/${baseVideo}.mp4`

  // Actually upload a generated video — use Cloudinary's text-to-video via upload API
  // We'll upload a minimal base and transform it
  const formData = new FormData()
  formData.append('timestamp', timestamp)
  formData.append('public_id', publicId)
  formData.append('folder', 'quicktoolify/temp-videos')
  formData.append('resource_type', 'video')
  formData.append('overwrite', 'true')
  // Use a publicly available short MP4 as base (purple background, 15s)
  // This is a royalty-free color video from Cloudinary's own samples
  formData.append('upload_preset', 'ml_default')

  // Since we can't generate from scratch without FFmpeg, use a creative approach:
  // Upload the blog thumbnail image as a "video" slideshow via Cloudinary
  const imageUrl = `https://res.cloudinary.com/${cloudName}/image/upload/w_1080,h_1920,c_fill,b_rgb:4f46e5,l_text:Arial_52_bold:${encodeURIComponent(cleanTitle)},co_white,g_north,y_300,w_900,c_fit/l_text:Arial_36:${encodeURIComponent(cleanExcerpt)},co_white,g_center,w_850,c_fit/l_text:Arial_40_bold:quicktoolify.com,co_rgb:fbbf24,g_south,y_350/quicktoolify/base-purple-bg`

  // Use Cloudinary's /video/generate endpoint via upload with remote URL
  const sig = await getCloudinarySignature({ public_id: publicId, timestamp }, apiSecret)

  const uploadForm = new FormData()
  uploadForm.append('file', imageUrl)
  uploadForm.append('public_id', publicId)
  uploadForm.append('timestamp', timestamp)
  uploadForm.append('api_key', apiKey)
  uploadForm.append('signature', sig)
  uploadForm.append('resource_type', 'video')
  // Cloudinary can convert an image to a short video slideshow
  uploadForm.append('video_codec', 'h264')
  uploadForm.append('duration', '15')

  const uploadRes = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`,
    { method: 'POST', body: uploadForm, signal: AbortSignal.timeout(50000) }
  )

  if (!uploadRes.ok) {
    const err = await uploadRes.text()
    throw new Error(`Cloudinary upload failed: ${err.slice(0, 200)}`)
  }

  const uploaded = await uploadRes.json() as { secure_url?: string; public_id?: string; error?: { message: string } }
  if (uploaded.error) throw new Error(`Cloudinary error: ${uploaded.error.message}`)
  if (!uploaded.secure_url) throw new Error('Cloudinary: no URL returned')

  return { publicId: uploaded.public_id || publicId, url: uploaded.secure_url }
}

/**
 * Delete a video from Cloudinary after use
 */
async function deleteFromCloudinary(publicId: string): Promise<void> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || ''
  const apiKey    = process.env.CLOUDINARY_API_KEY    || ''
  const apiSecret = process.env.CLOUDINARY_API_SECRET || ''
  const timestamp = String(Math.floor(Date.now() / 1000))
  const sig = await getCloudinarySignature({ public_id: publicId, timestamp }, apiSecret)
  await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/video/destroy`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ public_id: publicId, timestamp, api_key: apiKey, signature: sig }),
  })
  console.log(`[GenerateAll] Cloudinary deleted: ${publicId}`)
}

// ── YouTube helpers ────────────────────────────────────────────────────────────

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

    // ── Step 1: Blog + Video script IN PARALLEL ───────────────────────────────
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

    // ── Step 2: Publish blog + optional YouTube upload IN PARALLEL ────────────
    let videoYoutubeId: string | null = null
    let youtubeUrl: string | null = null

    const ytTitle       = (videoScript?.youtubeTitle || videoScript?.videoTitle || post.title) as string
    const ytDescription = (videoScript?.youtubeDescription as string) || [
      post.excerpt || '',
      '',
      `📖 Full Article: ${blogUrl}?utm_source=youtube&utm_medium=video&utm_campaign=blog-video`,
      `🛠️ Try 240+ Free AI Tools — No Signup: ${SITE}`,
      '',
      ((videoScript?.hashtags as string[]) || []).join(' '),
    ].join('\n')
    const ytTags = ((videoScript?.seoTags as string[]) || (videoScript?.hashtags as string[]) || [post.title]).map((h: string) => h.replace('#', ''))

    const enrichedPost = { ...post }

    const [publishSettled, ytSettled] = await Promise.allSettled([
      publishToAll(enrichedPost),
      // Auto-generate video: Cloudinary → YouTube → delete
      process.env.YOUTUBE_REFRESH_TOKEN && process.env.CLOUDINARY_API_KEY
        ? (async () => {
            const hashtags = (videoScript?.hashtags as string[]) || []
            const cld = await generateVideoOnCloudinary(
              ytTitle, post.excerpt || '', hashtags, post.slug
            )
            console.log(`[GenerateAll] Cloudinary video ready: ${cld.url}`)
            const ytId = await uploadToYouTube(
              cld.url,
              ytTitle.slice(0, 100),
              ytDescription.slice(0, 5000),
              ytTags,
            )
            // Delete from Cloudinary after upload (fire and forget)
            deleteFromCloudinary(cld.publicId).catch(e => console.warn('[GenerateAll] Cloudinary delete failed:', e))
            return ytId
          })()
        : videoUrl && process.env.YOUTUBE_REFRESH_TOKEN
          ? uploadToYouTube(videoUrl, ytTitle.slice(0, 100), ytDescription.slice(0, 5000), ytTags)
          : Promise.reject('no-video'),
    ])
        ? uploadToYouTube(videoUrl, ytTitle.slice(0, 100), ytDescription.slice(0, 5000), ytTags)
        : Promise.reject('no-video'),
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
    if (ytSettled.status === 'fulfilled' && ytSettled.value) {
      videoYoutubeId = ytSettled.value as string
      youtubeUrl = `https://www.youtube.com/watch?v=${videoYoutubeId}`
      results.youtube = { success: true, videoId: videoYoutubeId, url: youtubeUrl }
      console.log(`[GenerateAll] YouTube video ✅: ${youtubeUrl}`)
    } else {
      const reason = ytSettled.status === 'rejected' ? String(ytSettled.reason) : 'no video returned'
      results.youtube = { success: false, skipped: true, reason: reason === 'no-video' ? 'No video file — video script is ready, record in Video Studio' : reason }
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
      ? `✅ ${youtubeUrl}`
      : `⏭️ Video script ready — use Video Studio to record & upload`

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
