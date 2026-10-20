/**
 * GET /api/admin/test-telegraph
 * Tests Telegra.ph publishing with a sample blog post.
 *
 * Usage (Bearer header — query secrets are not accepted because
 * URLs are logged in Vercel access logs and browser history):
 *   curl -H "Authorization: Bearer $CRON_SECRET" \
 *        https://www.quicktoolify.com/api/admin/test-telegraph
 *
 * First run: creates a new anonymous account and logs TELEGRAPH_ACCESS_TOKEN.
 * Save that token to your .env.local to reuse the same Telegraph account.
 */

import { NextRequest, NextResponse } from 'next/server'
import { publishToTelegraph } from '@/lib/blog-publisher'
import type { BlogPost } from '@/lib/blog-supabase'
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers'

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const testPost: BlogPost = {
    title: 'QuickToolify — 240+ Free Online Tools, No Signup Needed',
    slug: 'quicktoolify-240-free-tools-telegraph-test',
    excerpt: 'QuickToolify offers 240+ completely free online tools for images, PDFs, videos, SEO, and more — no signup, no watermark, 100% free forever.',
    content: `## What is QuickToolify?

QuickToolify is your go-to platform for 240+ completely free online tools — no signup required, no watermarks, 100% free forever.

### Image Tools
Compress images, resize, convert formats, remove background — all browser-based.

### PDF Tools
Merge PDF, compress, split, convert to Word or Excel — free and instant.

### SEO Tools
Meta tag generator, backlink checker, keyword density analyzer — all free.

### Why Choose QuickToolify?

100% Free — No hidden charges, no subscriptions ever.

No Signup — Open any tool and start using it instantly.

No Watermark — Professional, clean output every time.

Browser-Based — Your files never leave your device.`,
    tags: ['free-tools', 'online-tools', 'pdf-tools', 'image-tools', 'seo-tools'],
    category: 'Free Tools Guide',
    reading_time: '2 min read',
    published_at: new Date().toISOString(),
    seo_title: 'QuickToolify — 240+ Free Online Tools, No Signup',
    seo_description: '240+ free online tools for images, PDFs, video, SEO. No signup, no watermark.',
    featured_image: undefined,
    viral_keywords: ['free tools', 'no signup', 'no watermark'],
  }

  const startTime = Date.now()
  let result
  try {
    result = await publishToTelegraph(testPost)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    result = { platform: 'Telegraph', success: false, error: message }
  }

  const duration = Date.now() - startTime

  return NextResponse.json({
    tested: true,
    duration_ms: duration,
    result,
    token_configured: !!process.env.TELEGRAPH_ACCESS_TOKEN,
    instructions: result.success
      ? `✅ SUCCESS! View your post: ${result.url}`
      : `❌ FAILED: ${result.error}`,
    next_step: !process.env.TELEGRAPH_ACCESS_TOKEN && result.success
      ? '⚠️ Save the TELEGRAPH_ACCESS_TOKEN from server logs to .env.local to reuse this account'
      : undefined,
  })
}
