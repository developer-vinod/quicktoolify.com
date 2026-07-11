/**
 * GET /api/admin/test-livejournal
 * Tests LiveJournal posting with a sample blog post.
 * Local dev only — secured with CRON_SECRET.
 *
 * Usage:
 *   http://localhost:3000/api/admin/test-livejournal?secret=quicktoolify2024autoindex
 */

import { NextRequest, NextResponse } from 'next/server'
import { publishToLiveJournal } from '@/lib/blog-publisher'
import type { BlogPost } from '@/lib/blog-supabase'

export async function GET(req: NextRequest) {
  // Auth check — accept secret via header OR query param (easy browser testing)
  const secret = process.env.CRON_SECRET
  const authHeader = req.headers.get('authorization')
  const querySecret = req.nextUrl.searchParams.get('secret')

  const isAuthorized =
    (secret && authHeader === `Bearer ${secret}`) ||
    (secret && querySecret === secret)

  if (!isAuthorized) {
    return NextResponse.json({ error: 'Unauthorized — add ?secret=quicktoolify2024autoindex' }, { status: 401 })
  }

  // Check credentials are set
  const username = process.env.LIVEJOURNAL_USERNAME
  const password = process.env.LIVEJOURNAL_PASSWORD

  if (!username || !password) {
    return NextResponse.json({
      error: 'LIVEJOURNAL_USERNAME or LIVEJOURNAL_PASSWORD not set in env',
      fix: 'Add both to .env.local',
    }, { status: 400 })
  }

  console.log(`[LJ Test] Testing with username: ${username}`)

  // Sample blog post
  const testPost: BlogPost = {
    title: 'QuickToolify — 240+ Free Online Tools, No Signup Needed',
    slug: 'quicktoolify-240-free-online-tools-test',
    excerpt: 'QuickToolify offers 240+ completely free online tools for images, PDFs, videos, SEO, and more — no signup, no watermark, 100% free forever.',
    content: `## QuickToolify — 240+ Free Online Tools

QuickToolify is your go-to platform for **240+ completely free online tools** — no signup required, no watermarks, 100% free forever.

### What Tools Are Available?

- 🖼️ **Image Tools** — [Compress images](https://www.quicktoolify.com/tools/image-compressor), resize, convert, remove background
- 📄 **PDF Tools** — [Merge PDF](https://www.quicktoolify.com/tools/merge-pdf), compress, convert to Word/Excel
- 🎥 **Video Tools** — Convert, trim, compress videos online
- 🎵 **Audio Tools** — MP3 cutter, audio converter, noise remover
- 🔍 **SEO Tools** — Backlink checker, meta tag generator, keyword analyzer
- 💻 **Developer Tools** — JSON formatter, QR code generator, JWT decoder

### Why Choose QuickToolify?

✅ **100% Free** — No hidden charges, no subscriptions  
✅ **No Signup** — Open any tool and use it instantly  
✅ **No Watermark** — Professional, clean output every time  
✅ **Browser-Based** — Files never leave your device  
✅ **Privacy First** — Files auto-deleted after processing  

### Try It Now

Visit [QuickToolify.com](https://www.quicktoolify.com) and explore 240+ tools across 15 categories.

*This is a test post from QuickToolify's automated blog system.*`,
    tags: ['free-tools', 'online-tools', 'pdf-tools', 'image-tools', 'seo-tools', 'quicktoolify'],
    category: 'Free Tools Guide',
    reading_time: '2 min read',
    published_at: new Date().toISOString(),
    seo_title: 'QuickToolify — 240+ Free Online Tools, No Signup',
    seo_description: '240+ free online tools for images, PDFs, video, SEO. No signup, no watermark, 100% free forever.',
    featured_image: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png',
    viral_keywords: ['free tools', 'no signup', 'no watermark', 'image tools', 'pdf tools'],
  }

  const startTime = Date.now()
  console.log('[LJ Test] Sending test post to LiveJournal...')

  let result
  try {
    result = await publishToLiveJournal(testPost)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    result = { platform: 'LiveJournal', success: false, error: message }
  }

  const duration = Date.now() - startTime
  console.log(`[LJ Test] Result (${duration}ms):`, result)

  // Never return 500 — always return JSON so we can read the error
  return NextResponse.json({
    tested: true,
    duration_ms: duration,
    username,
    result,
    env_check: {
      username_set: !!username,
      password_set: !!password,
      username_value: username,
    },
    instructions: result.success
      ? `✅ SUCCESS! Check your LiveJournal: https://${username.toLowerCase()}.livejournal.com`
      : `❌ FAILED: ${result.error}`,
  })
}
