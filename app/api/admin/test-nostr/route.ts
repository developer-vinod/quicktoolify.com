/**
 * GET /api/admin/test-nostr
 * Tests Nostr NIP-23 long-form article publishing.
 *
 * Usage:
 *   http://localhost:3001/api/admin/test-nostr?secret=YOUR_CRON_SECRET
 *
 * Setup:
 *   1. Generate a private key (run once):
 *      node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
 *   2. Save the output as NOSTR_PRIVATE_KEY=<64-char-hex> in .env.local
 *   3. Call this endpoint to test publishing
 *
 * Your posts will appear on:
 *   - https://nostr.band (search by pubkey)
 *   - https://primal.net
 *   - https://snort.social
 */

import { NextRequest, NextResponse } from 'next/server'
import { publishToNostr } from '@/lib/blog-publisher'
import type { BlogPost } from '@/lib/blog-supabase'

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET
  const querySecret = req.nextUrl.searchParams.get('secret')
  const authHeader = req.headers.get('authorization')

  const isAuthorized =
    (secret && authHeader === `Bearer ${secret}`) ||
    (secret && querySecret === secret)

  if (!isAuthorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!process.env.NOSTR_PRIVATE_KEY) {
    return NextResponse.json({
      success: false,
      error: 'NOSTR_PRIVATE_KEY not set in environment',
      setup: [
        '1. Run this command to generate a key:',
        '   node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"',
        '2. Add to .env.local:',
        '   NOSTR_PRIVATE_KEY=<the 64-char hex output>',
        '3. Redeploy or restart dev server',
        '4. Call this endpoint again',
      ],
    }, { status: 400 })
  }

  const testPost: BlogPost = {
    title: 'QuickToolify — 240+ Free Online Tools, No Signup Needed',
    slug: 'quicktoolify-240-free-tools-nostr-test',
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

**100% Free** — No hidden charges, no subscriptions ever.

**No Signup** — Open any tool and start using it instantly.

**No Watermark** — Professional, clean output every time.

**Browser-Based** — Your files never leave your device.`,
    tags: ['free-tools', 'online-tools', 'pdf-tools', 'image-tools', 'seo'],
    category: 'Free Tools Guide',
    reading_time: '2 min read',
    published_at: new Date().toISOString(),
    seo_title: 'QuickToolify — 240+ Free Online Tools, No Signup',
    seo_description: '240+ free online tools for images, PDFs, video, SEO. No signup, no watermark.',
    featured_image: undefined,
    viral_keywords: ['free tools', 'no signup'],
  }

  const startTime = Date.now()
  let result
  try {
    result = await publishToNostr(testPost)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    result = { platform: 'Nostr', success: false, error: message }
  }

  const duration = Date.now() - startTime

  return NextResponse.json({
    tested: true,
    duration_ms: duration,
    result,
    instructions: result.success
      ? `✅ SUCCESS! View on Nostr: ${result.url}`
      : `❌ FAILED: ${result.error}`,
    explorers: result.success ? [
      `https://nostr.band/${result.url?.split('/').pop()}`,
      'https://primal.net (search by your pubkey)',
      'https://snort.social',
    ] : undefined,
  })
}
