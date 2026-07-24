import { NextRequest, NextResponse } from 'next/server'
import { generateAndSave } from '@/lib/blog-generator'
import { publishToAll } from '@/lib/blog-publisher'
import { generateVideoScript } from '@/lib/video-generator'

export const maxDuration = 60

// ── Cloudinary helpers ────────────────────────────────────────────────────────

/**
 * Creates a short MP4 using Cloudinary:
 * 1. Generates a styled image with title/text overlay
 * 2. Uploads it as a video (Cloudinary converts image → video slideshow)
 * 3. Returns { publicId, url } — caller must delete after use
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

  const timestamp = String(Math.floor(Date.now() / 1000))
  const publicId  = `quicktoolify/temp-videos/qt-${slug}-${timestamp}`

  // Build a styled PNG image URL using Cloudinary's text overlay on a colored background
  // This generates a 1080x1920 (9:16) image on the fly — no pre-uploaded asset needed
  const cleanTitle   = title.replace(/[^\w\s.,!?]/g, '').slice(0, 55)
  const cleanExcerpt = excerpt.replace(/[^\w\s.,!?]/g, '').slice(0, 75)
  const tagLine      = hashtags.slice(0, 3).join(' ').replace(/#/g, '').slice(0, 50)

  // Cloudinary URL-based image generation (no upload needed for source)
  const imageGenUrl = [
    `https://res.cloudinary.com/${cloudName}/image/upload`,
    `w_1080,h_1920,c_fill,b_rgb:3730a3`,                                          // dark purple bg
    `l_text:Arial_58_bold_center:${encodeURIComponent(cleanTitle)},co_white,g_north,y_350,w_920,c_fit`,
    `l_text:Arial_36_center:${encodeURIComponent(cleanExcerpt)},co_rgb:e0e7ff,g_center,y_-80,w_880,c_fit`,
    `l_text:Arial_44_bold_center:quicktoolify.com,co_rgb:fbbf24,g_south,y_320`,
    `l_text:Arial_32_center:240%2B%20Free%20AI%20Tools%20%7C%20No%20Signup,co_rgb:c4b5fd,g_south,y_260`,
    `l_text:Arial_28_center:${encodeURIComponent(tagLine)},co_rgb:818cf8,g_south,y_200`,
    `f_jpg,q_90`,
    `sample`,   // Cloudinary's own sample image as base — gets entirely covered by the b_ background
  ].join('/')

  // Sign the upload
  const sigParams: Record<string, string> = { public_id: publicId, timestamp }
  const sorted = Object.keys(sigParams).sort().map(k => `${k}=${sigParams[k]}`).join('&') + apiSecret
  const encoder = new TextEncoder()
  const hashBuf = await crypto.subtle.digest('SHA-1', encoder.encode(sorted))
  const signature = Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('')

  // Upload image as a video (Cloudinary converts image → looping video MP4)
  const form = new FormData()
  form.append('file', imageGenUrl)
  form.append('public_id', publicId)
  form.append('timestamp', timestamp)
  form.append('api_key', apiKey)
  form.append('signature', signature)
  form.append('resource_type', 'video')
  form.append('overwrite', 'true')

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/video/upload`, {
    method: 'POST',
    body: form,
    signal: AbortSignal.timeout(50000),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Cloudinary video upload failed: ${err.slice(0, 300)}`)
  }

  const data = await res.json() as { secure_url?: string; public_id?: string; error?: { message: string } }
  if (data.error) throw new Error(`Cloudinary: ${data.error.message}`)
  if (!data.secure_url) throw new Error('Cloudinary returned no URL')

  console.log(`[GenerateAll] Cloudinary video: ${data.secure_url}`)
  return { publicId: data.public_id || publicId, url: data.secure_url }
}

/**
 * Delete a video from Cloudinary after use
 */
async function deleteFromCloudinary(publicId: string): Promise<void> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || ''
  const apiKey    = process.env.CLOUDINARY_API_KEY    || ''
  const apiSecret = process.env.CLOUDINARY_API_SECRET || ''
  const timestamp = String(Math.floor(Date.now() / 1000))
  // Inline signature generation
  const sorted = `public_id=${publicId}&timestamp=${timestamp}` + apiSecret
  const hashBuf = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(sorted))
  const sig = Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('')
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
