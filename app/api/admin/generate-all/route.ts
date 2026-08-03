import { NextRequest, NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { generateAndSave } from '@/lib/blog-generator'
import { publishToAll } from '@/lib/blog-publisher'
import { generateVideoScript } from '@/lib/video-generator'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

function formatErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message
  if (err && typeof err === 'object') return JSON.stringify(err, Object.getOwnPropertyNames(err))
  return String(err)
}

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
  if (!process.env.CLOUDINARY_CLOUD_NAME) throw new Error('[Cloudinary] Missing CLOUDINARY_CLOUD_NAME')
  if (!process.env.CLOUDINARY_API_KEY) throw new Error('[Cloudinary] Missing CLOUDINARY_API_KEY')
  if (!process.env.CLOUDINARY_API_SECRET) throw new Error('[Cloudinary] Missing CLOUDINARY_API_SECRET')

  const publicId = `quicktoolify/temp-videos/qt-${slug}-${Date.now()}`
  const cleanTitle = title.replace(/[^\w\s.,!?]/g, '').slice(0, 55)
  const cleanExcerpt = excerpt.replace(/[^\w\s.,!?]/g, '').slice(0, 75)
  const tagLine = hashtags.slice(0, 3).join(' ').replace(/#/g, '').slice(0, 50)

  const tinyPngDataUri = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='

  try {
    console.log(`[Cloudinary] Generating video for: "${cleanTitle.slice(0, 30)}..."`)
    const result = await cloudinary.uploader.upload(tinyPngDataUri, {
      resource_type: 'auto',
      format: 'mp4',
      public_id: publicId,
      overwrite: true,
      invalidate: true,
      transformation: [
        { width: 1080, height: 1920, crop: 'fill', background: 'rgb:3730a3' },
        { overlay: { font_family: 'Arial', font_size: 58, font_weight: 'bold', text_align: 'center', text: cleanTitle }, color: 'white', gravity: 'north', y: 350, width: 920, crop: 'fit' },
        { overlay: { font_family: 'Arial', font_size: 36, text_align: 'center', text: cleanExcerpt }, color: '#e0e7ff', gravity: 'center', y: -80, width: 880, crop: 'fit' },
        { overlay: { font_family: 'Arial', font_size: 44, font_weight: 'bold', text_align: 'center', text: 'quicktoolify.com' }, color: '#fbbf24', gravity: 'south', y: 320 },
        { overlay: { font_family: 'Arial', font_size: 32, text_align: 'center', text: '240+ Free AI Tools | No Signup' }, color: '#c4b5fd', gravity: 'south', y: 260 },
        { overlay: { font_family: 'Arial', font_size: 28, text_align: 'center', text: tagLine }, color: '#818cf8', gravity: 'south', y: 200 },
        { quality: 90, fps: '1', duration: 5 },
      ],
    })

    if (!result.secure_url || !result.public_id) {
      throw new Error(`Cloudinary video upload returned missing URL or publicId: ${JSON.stringify(result).slice(0, 200)}`)
    }

    console.log(`[Cloudinary] ✅ Video generated: ${result.secure_url.slice(0, 80)}...`)
    return { publicId: result.public_id, url: result.secure_url }
  } catch (err) {
    const msg = formatErrorMessage(err)
    console.error(`[Cloudinary] ❌ Video generation failed: ${msg}`)
    throw new Error(`Cloudinary video upload failed: ${msg.slice(0, 150)}`)
  }
}

async function generateYouTubeThumbnailOnCloudinary(
  title: string,
  excerpt: string,
  hashtags: string[],
  slug: string,
): Promise<string> {
  if (!process.env.CLOUDINARY_CLOUD_NAME) throw new Error('[Cloudinary] Missing CLOUDINARY_CLOUD_NAME')
  if (!process.env.CLOUDINARY_API_KEY) throw new Error('[Cloudinary] Missing CLOUDINARY_API_KEY')
  if (!process.env.CLOUDINARY_API_SECRET) throw new Error('[Cloudinary] Missing CLOUDINARY_API_SECRET')

  const publicId = `quicktoolify/temp-thumbnails/qt-${slug}-${Date.now()}`

  const cleanTitle = title.replace(/[^\w\s.,!?]/g, '').slice(0, 60)
  const cleanExcerpt = excerpt.replace(/[^\w\s.,!?]/g, '').slice(0, 80)
  const tagLine      = hashtags.slice(0, 3).join(' ').replace(/#/g, '').slice(0, 45)

  const tinyPngDataUri = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='

  try {
    console.log(`[Cloudinary] Generating thumbnail for: "${cleanTitle.slice(0, 30)}..."`)
    const result = await cloudinary.uploader.upload(tinyPngDataUri, {
      resource_type: 'image',
      format: 'jpg',
      public_id: publicId,
      overwrite: true,
      invalidate: true,
      transformation: [
        { width: 1280, height: 720, crop: 'fill', background: 'rgb:1f2937' },
        { overlay: { font_family: 'Arial', font_size: 64, font_weight: 'bold', text_align: 'center', text: cleanTitle },
          color: 'white', gravity: 'north', y: 220, width: 1160, crop: 'fit' },
        { overlay: { font_family: 'Arial', font_size: 34, text_align: 'center', text: cleanExcerpt }, color: '#e5e7eb', gravity: 'center', y: 0, width: 1180, crop: 'fit' },
        { overlay: { font_family: 'Arial', font_size: 32, text_align: 'center', text: 'quicktoolify.com' }, color: '#fbbf24', gravity: 'south', y: 180 },
        { overlay: { font_family: 'Arial', font_size: 28, text_align: 'center', text: tagLine }, color: '#93c5fd', gravity: 'south', y: 100 },
        { quality: 85 },
      ],
    })

    if (!result.secure_url) {
      throw new Error(`Cloudinary thumbnail upload returned missing URL: ${JSON.stringify(result).slice(0, 200)}`)
    }

    console.log(`[Cloudinary] ✅ Thumbnail generated: ${result.secure_url.slice(0, 80)}...`)
    return result.secure_url
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    console.error(`[Cloudinary] ❌ Thumbnail generation failed: ${msg}`)
    throw new Error(`Cloudinary thumbnail upload failed: ${msg.slice(0, 150)}`)
  }
}

/**
 * Delete a video from Cloudinary after use
 */
async function deleteFromCloudinary(publicId: string): Promise<void> {
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    return
  }
  await cloudinary.uploader.destroy(publicId, { resource_type: 'video', invalidate: true }).catch(() => {})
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
  const data = await res.json() as { access_token?: string; error?: string; error_description?: string }
  if (!data.access_token) {
    const details = data.error_description || data.error || 'unknown error'
    throw new Error(`YouTube token: ${details}`)
  }
  return data.access_token
}

async function setYouTubeThumbnail(accessToken: string, videoId: string, thumbnailUrl: string): Promise<void> {
  const thumbRes = await fetch(thumbnailUrl, { signal: AbortSignal.timeout(15000) })
  if (!thumbRes.ok) throw new Error(`Thumbnail download failed: ${thumbRes.status}`)
  const thumbBuf = Buffer.from(await thumbRes.arrayBuffer())

  const res = await fetch(`https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${videoId}&uploadType=media`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'image/jpeg',
      'Content-Length': String(thumbBuf.length),
    },
    body: thumbBuf,
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`YouTube thumbnail upload failed: ${res.status} ${err.slice(0, 200)}`)
  }
}

async function uploadToYouTube(
  videoUrl: string,
  title: string,
  description: string,
  tags: string[],
  thumbnailUrl?: string,
): Promise<string> {
  try {
    if (!process.env.YOUTUBE_CLIENT_ID) throw new Error('[YouTube] Missing YOUTUBE_CLIENT_ID')
    if (!process.env.YOUTUBE_CLIENT_SECRET) throw new Error('[YouTube] Missing YOUTUBE_CLIENT_SECRET')
    if (!process.env.YOUTUBE_REFRESH_TOKEN) throw new Error('[YouTube] Missing YOUTUBE_REFRESH_TOKEN')

    console.log(`[YouTube] Starting upload: "${title.slice(0, 40)}..."`)
    const accessToken = await getYouTubeAccessToken()
    console.log(`[YouTube] ✅ Access token obtained`)

    const vidRes = await fetch(videoUrl, { signal: AbortSignal.timeout(50000) })
    if (!vidRes.ok) throw new Error(`Download video failed: ${vidRes.status} ${vidRes.statusText}`)
    const videoBuffer = Buffer.from(await vidRes.arrayBuffer())
    console.log(`[YouTube] ✅ Video downloaded: ${(videoBuffer.length / 1024 / 1024).toFixed(2)}MB`)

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
    if (!initRes.ok) throw new Error(`YouTube init failed: ${initRes.status} ${await initRes.text().catch(() => '')}`)
    const uploadUrl = initRes.headers.get('Location')
    if (!uploadUrl) throw new Error('No YouTube upload URL returned')
    console.log(`[YouTube] ✅ Resumable upload initialized`)

    const upRes = await fetch(uploadUrl, {
      method: 'PUT',
      headers: { 'Content-Type': 'video/mp4', 'Content-Length': String(videoBuffer.length) },
      body: videoBuffer,
      signal: AbortSignal.timeout(55000),
    })
    if (!upRes.ok) throw new Error(`YouTube upload failed: ${upRes.status} ${await upRes.text().catch(() => '')}`)
    const result = await upRes.json() as { id?: string; error?: { message: string } }
    if (result.error) throw new Error(result.error.message)
    if (!result.id) throw new Error('No video ID returned from YouTube')
    console.log(`[YouTube] ✅ Video uploaded: ${result.id}`)

    if (thumbnailUrl) {
      try {
        await setYouTubeThumbnail(accessToken, result.id, thumbnailUrl)
        console.log(`[YouTube] ✅ Thumbnail set successfully`)
      } catch (err) {
        console.warn(`[YouTube] ⚠️ Thumbnail set failed:`, err instanceof Error ? err.message : String(err))
      }
    }

    return result.id
  } catch (err) {
      const msg = formatErrorMessage(err)
    throw new Error(`YouTube upload failed: ${msg.slice(0, 150)}`)
  }
}

// ── POST handler ─────────────────────────────────────────────────────────────

async function runFullPipeline(body: { topic?: string; videoUrl?: string; toolName?: string; toolSlug?: string }): Promise<{ blogUrl: string; youtubeUrl: string | null; videoScript: Record<string, unknown> | null; results: Record<string, unknown> }> {
  const results: Record<string, unknown> = {}
  const { topic, videoUrl, toolName, toolSlug } = body

  const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.quicktoolify.com'

  console.log('[GenerateAll] Step 1: Blog + Video script in parallel...')

  const [blogResult, videoResult] = await Promise.allSettled([
    generateAndSave(topic),
    generateVideoScript(toolName || topic || 'online tools', toolName, toolSlug).catch(e => ({ error: String(e) })),
  ])

  if (blogResult.status === 'rejected' || !blogResult.value?.success || !blogResult.value?.post) {
    const err = blogResult.status === 'rejected' ? String(blogResult.reason) : blogResult.value?.error
    results.blog = { success: false, error: err || 'Blog generation failed' }
    throw new Error(err || 'Blog generation failed')
  }
  const post = blogResult.value.post!
  const blogUrl = `${SITE}/blog/${post.slug}`
  results.blog = { success: true, slug: post.slug, title: post.title, url: blogUrl }
  console.log(`[GenerateAll] Blog ✅: ${post.title}`)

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
    (async (): Promise<string> => {
      if (process.env.YOUTUBE_REFRESH_TOKEN && process.env.CLOUDINARY_API_KEY) {
        const hashtags = (videoScript?.hashtags as string[]) || []
        const cld = await generateVideoOnCloudinary(ytTitle, post.excerpt || '', hashtags, post.slug)
        console.log(`[GenerateAll] Cloudinary video ready: ${cld.url}`)

        const thumbnailUrl = await generateYouTubeThumbnailOnCloudinary(ytTitle, post.excerpt || '', hashtags, post.slug)
        console.log(`[GenerateAll] Generated thumbnail for YouTube: ${thumbnailUrl}`)

        const ytId = await uploadToYouTube(cld.url, ytTitle.slice(0, 100), ytDescription.slice(0, 5000), ytTags, thumbnailUrl)
        deleteFromCloudinary(cld.publicId).catch(() => {})
        return ytId
      }
      if (videoUrl && process.env.YOUTUBE_REFRESH_TOKEN) {
        return uploadToYouTube(videoUrl, ytTitle.slice(0, 100), ytDescription.slice(0, 5000), ytTags)
      }
      return Promise.reject('no-video')
    })(),
  ])

  if (publishSettled.status === 'fulfilled') {
    const publishResults = publishSettled.value
    const succeeded = publishResults.filter(r => r.success).length
    results.platforms = publishResults
    console.log(`[GenerateAll] Published to ${succeeded}/${publishResults.length} platforms`)
  } else {
    results.platforms = { error: String(publishSettled.reason) }
  }

  if (ytSettled.status === 'fulfilled' && ytSettled.value) {
    videoYoutubeId = ytSettled.value as string
    youtubeUrl = `https://www.youtube.com/watch?v=${videoYoutubeId}`
    results.youtube = { success: true, videoId: videoYoutubeId, url: youtubeUrl }
    console.log(`[GenerateAll] YouTube video ✅: ${youtubeUrl}`)
  } else {
    let reason = ytSettled.status === 'rejected' ? String(ytSettled.reason) : 'no video returned'
    if (ytSettled.status === 'rejected' && ytSettled.reason instanceof Error) {
      reason = ytSettled.reason.message
    }
    let autoMsg = ''
    if (!process.env.YOUTUBE_REFRESH_TOKEN) {
      autoMsg = '⏳ YouTube: Missing YOUTUBE_REFRESH_TOKEN in environment'
    } else if (!process.env.CLOUDINARY_API_KEY) {
      autoMsg = '⏳ Cloudinary: Missing CLOUDINARY_API_KEY in environment'
    } else if (reason === 'no-video') {
      autoMsg = '⏳ Video generation skipped - configure YouTube credentials'
    } else {
      autoMsg = `❌ YouTube auto-upload failed: ${reason.slice(0, 100)}`
    }
    results.youtube = { success: false, skipped: true, reason: autoMsg, autoGenerated: true, debug: reason }
    console.error(`[GenerateAll] YouTube auto-upload error:`, reason)
  }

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

  return { blogUrl, youtubeUrl, videoScript, results }
}

export async function POST(req: NextRequest) {
  let body: { topic?: string; videoUrl?: string; toolName?: string; toolSlug?: string } = {}
  try {
    body = await req.json()
  } catch (e) {
    return NextResponse.json({ success: false, message: 'Invalid JSON body' }, { status: 400 })
  }

  // ── Immediate 202 response + fire-and-forget background execution ────────
  // This prevents Vercel 504 timeout on slow platforms (Blogger/YouTube etc.)
  // The pipeline continues for up to maxDuration (60s) after response sent.

  const backgroundPromise = (async () => {
    try {
      const final = await runFullPipeline(body)
      const platforms = Array.isArray(final.results.platforms) ? final.results.platforms as Array<{success:boolean;name?:string}> : []
      const succeeded = platforms.filter(r => r.success).length
      console.log(`[GenerateAll] 🏁 Background pipeline DONE. Blog: ${final.blogUrl.slice(0,70)}... Platforms: ${succeeded}/${platforms.length}`)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      console.error('[GenerateAll] 💥 Background pipeline FATAL error:', msg)
    }
  })()

  // Unhandled rejection guard (promise should handle internally, but be safe)
  backgroundPromise.catch(e => console.error('[GenerateAll] Unhandled background rejection:', e instanceof Error ? e.message : String(e)))

  // Send response BEFORE heavy work completes
  try {
    // Try fast blog-only generate WITHOUT any cross-publish so we have an URL immediately
    // If this fails for any reason, just respond with 202 generic
    try {
      const quick = await generateAndSave(body.topic)
      if (quick?.success && quick?.post) {
        const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.quicktoolify.com'
        const blogUrl = `${SITE}/blog/${quick.post.slug}`
        return NextResponse.json({
          success: true,
          mode: 'background',
          status: 'accepted',
          message: '✅ Blog saved! Cross-publishing to 12 platforms in background. Refresh in ~45 seconds.',
          blogUrl,
          title: quick.post.title,
          slug: quick.post.slug,
          backgroundHint: 'Refresh this page in 45 seconds to see cross-post results, or check the blog below.',
        }, { status: 202 })
      }
    } catch (_qErr) {
      // Fast path failed — fall through to generic accepted
    }

    return NextResponse.json({
      success: true,
      mode: 'background',
      status: 'accepted',
      message: '🚀 Job accepted! Generating & publishing in background. Check back in 60s or refresh in admin.',
      backgroundHint: 'Vercel 60s max timeout applies. Blogger + WordPress + platforms are processed now.',
    }, { status: 202 })
  } catch (finalErr) {
    return NextResponse.json({
      success: true,
      mode: 'background',
      status: 'accepted',
      message: 'Job running in background',
    }, { status: 202 })
  }
}
