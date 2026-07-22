import type { BlogPost } from './blog-supabase'

export interface PublishResult {
  platform: string
  success: boolean
  url?: string
  error?: string
}

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.quicktoolify.com'

// ─── Pinterest — REMOVED (App in trial mode, auto-publish not allowed) ────────

async function getBloggerToken(): Promise<string> {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.BLOGGER_CLIENT_ID || '',
      client_secret: process.env.BLOGGER_CLIENT_SECRET || '',
      refresh_token: process.env.BLOGGER_REFRESH_TOKEN || '',
      grant_type: 'refresh_token',
    }),
  })
  const data = await res.json() as { access_token?: string; error?: string }
  if (!data.access_token) throw new Error(`Blogger OAuth: ${data.error}`)
  return data.access_token
}

function mdToHtml(md: string): string {
  return md
    .replace(/\|(.+)\|\n\|[-| :]+\|\n((?:\|.+\|\n?)*)/gm, (_: string, header: string, rows: string) => {
      const ths = header.split('|').filter((col: string) => col.trim()).map((col: string) => `<th style="padding:8px 12px;border:1px solid #ddd;background:#f0f4ff;font-weight:bold;">${col.trim()}</th>`).join('')
      const trs = rows.trim().split('\n').map((row: string) => {
        const tds = row.split('|').filter((col: string) => col.trim()).map((col: string) => `<td style="padding:8px 12px;border:1px solid #ddd;">${col.trim()}</td>`).join('')
        return `<tr>${tds}</tr>`
      }).join('')
      return `<table style="width:100%;border-collapse:collapse;margin:16px 0;"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`
    })
    .replace(/^# (.+)$/gm, '<h1 style="font-size:2em;font-weight:bold;margin:24px 0 12px;color:#1e1b4b;">$1</h1>')
    .replace(/^## (.+)$/gm, '<h2 style="font-size:1.5em;font-weight:bold;margin:20px 0 10px;color:#4f46e5;border-bottom:2px solid #4f46e5;padding-bottom:6px;">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 style="font-size:1.2em;font-weight:bold;margin:16px 0 8px;color:#333;">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" style="max-width:100%;height:auto;border-radius:8px;margin:12px 0;" />')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:#4f46e5;text-decoration:underline;" target="_blank">$1</a>')
    .replace(/((?:^- .+\n?)+)/gm, (block: string) => {
      const items = block.trim().split('\n').map((line: string) => `<li style="margin:6px 0;padding-left:4px;">${line.replace(/^- /, '')}</li>`).join('')
      return `<ul style="margin:12px 0;padding-left:24px;list-style-type:disc;">${items}</ul>`
    })
    .replace(/^---$/gm, '<hr style="border:none;border-top:1px solid #eee;margin:24px 0;" />')
    .replace(/\n\n+/g, '</p><p style="margin:12px 0;line-height:1.8;">')
    .replace(/<p[^>]*>\s*<\/p>/g, '')
}

export async function publishToBlogger(post: BlogPost): Promise<PublishResult> {
  const platform = 'Blogger'
  if (!process.env.BLOGGER_BLOG_ID || !process.env.BLOGGER_CLIENT_ID) {
    return { platform, success: false, error: 'Not configured' }
  }
  try {
    const token = await getBloggerToken()
    const htmlContent = `
<div style="font-family:Arial,sans-serif;max-width:800px;margin:0 auto;color:#333;line-height:1.8;">
<div style="background:#f0f4ff;border-left:4px solid #4f46e5;padding:16px 20px;margin:0 0 24px;border-radius:0 8px 8px 0;">
  <p style="margin:0;font-size:1.05em;color:#555;">${post.excerpt}</p>
</div>
<p style="margin:12px 0;line-height:1.8;">${mdToHtml(post.content)}</p>
<hr style="border:none;border-top:2px solid #4f46e5;margin:32px 0;" />
<div style="background:#4f46e5;color:white;padding:24px;border-radius:12px;text-align:center;margin:24px 0;">
  <h3 style="margin:0 0 8px;font-size:1.4em;">🛠️ Try 240+ Free Tools — No Signup!</h3>
  <p style="margin:0 0 16px;opacity:0.9;">100% free forever. No watermark. Files auto-deleted. Browser-based.</p>
  <a href="https://www.quicktoolify.com/tools" style="background:white;color:#4f46e5;padding:12px 28px;border-radius:8px;font-weight:bold;text-decoration:none;display:inline-block;margin:4px;">🚀 Browse All Tools</a>
  <a href="https://www.quicktoolify.com" style="background:rgba(255,255,255,0.15);color:white;padding:12px 28px;border-radius:8px;font-weight:bold;text-decoration:none;display:inline-block;margin:4px;border:1px solid rgba(255,255,255,0.3);">🏠 QuickToolify.com</a>
</div>
<p style="font-size:0.85em;color:#888;text-align:center;margin-top:24px;">
  Full article: <a href="${SITE}/blog/${post.slug}" style="color:#4f46e5;">${SITE}/blog/${post.slug}</a> | 
  Tags: ${(post.tags || []).join(', ')}
</p>
</div>`

    const res = await fetch(
      `https://www.googleapis.com/blogger/v3/blogs/${process.env.BLOGGER_BLOG_ID}/posts/`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'blogger#post', title: post.title, content: htmlContent, labels: post.tags }),
      }
    )
    const data = await res.json() as { url?: string; error?: { message: string } }
    if (!res.ok) throw new Error(data.error?.message || 'Blogger error')
    return { platform, success: true, url: data.url }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── WordPress ──────────────────────────────────────────────────────────────

export async function publishToWordPress(post: BlogPost): Promise<PublishResult> {
  const platform = 'WordPress'
  if (!process.env.WORDPRESS_URL || !process.env.WORDPRESS_USERNAME || !process.env.WORDPRESS_APP_PASSWORD) {
    return { platform, success: false, error: 'Not configured' }
  }
  try {
    const wpBase = `${process.env.WORDPRESS_URL}/wp-json/wp/v2`
    const creds = Buffer.from(`${process.env.WORDPRESS_USERNAME}:${process.env.WORDPRESS_APP_PASSWORD}`).toString('base64')
    const headers = { Authorization: `Basic ${creds}`, 'Content-Type': 'application/json' }

    // ── Get/create tag IDs ────────────────────────────────────────────────────
    const tagIds: number[] = []
    for (const tag of (post.tags || [])) {
      try {
        const sRes = await fetch(`${wpBase}/tags?search=${encodeURIComponent(tag)}`, { headers })
        const existing = await sRes.json() as Array<{ id: number; name: string }>
        const match = existing.find(t => t.name.toLowerCase() === tag.toLowerCase())
        if (match) { tagIds.push(match.id); continue }
        const cRes = await fetch(`${wpBase}/tags`, { method: 'POST', headers, body: JSON.stringify({ name: tag }) })
        const created = await cRes.json() as { id?: number }
        if (created.id) tagIds.push(created.id)
      } catch { /* skip tag */ }
    }

    // ── Get/create category ID ────────────────────────────────────────────────
    let categoryIds: number[] = []
    if (post.category) {
      try {
        const cSlug = post.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')
        const cRes = await fetch(`${wpBase}/categories?slug=${cSlug}`, { headers })
        const existing = await cRes.json() as Array<{ id: number }>
        if (existing.length > 0) {
          categoryIds = [existing[0].id]
        } else {
          const createRes = await fetch(`${wpBase}/categories`, {
            method: 'POST', headers,
            body: JSON.stringify({ name: post.category, slug: cSlug }),
          })
          const created = await createRes.json() as { id?: number }
          if (created.id) categoryIds = [created.id]
        }
      } catch { /* skip category */ }
    }

    // ── Upload featured image from URL ────────────────────────────────────────
    let featuredMediaId: number | undefined
    const imageUrl = post.featured_image
    if (imageUrl && imageUrl.startsWith('http') && !imageUrl.includes('quicktoolify-logo')) {
      try {
        const imgRes = await fetch(imageUrl)
        if (imgRes.ok) {
          const imgBuffer = await imgRes.arrayBuffer()
          const contentType = imgRes.headers.get('content-type') || 'image/jpeg'
          const ext = contentType.includes('png') ? 'png' : contentType.includes('webp') ? 'webp' : 'jpg'
          const filename = `${post.slug}-featured.${ext}`
          const mediaRes = await fetch(`${wpBase}/media`, {
            method: 'POST',
            headers: {
              Authorization: `Basic ${creds}`,
              'Content-Type': contentType,
              'Content-Disposition': `attachment; filename="${filename}"`,
            },
            body: imgBuffer,
          })
          const mediaData = await mediaRes.json() as { id?: number }
          if (mediaData.id) {
            featuredMediaId = mediaData.id
            console.log(`[WP] Featured image uploaded: ID ${mediaData.id}`)
          }
        }
      } catch (imgErr) {
        console.warn('[WP] Featured image upload failed:', imgErr)
      }
    }

    // ── Create post ───────────────────────────────────────────────────────────
    const content = `${post.content}\n\n---\n📖 [Read full article on QuickToolify Blog](${SITE}/blog/${post.slug}) | 🛠️ [Try 240+ Free Tools](${SITE}/tools)`
    const postBody: Record<string, unknown> = {
      title: post.title,
      content,
      excerpt: post.excerpt,
      status: 'publish',
      tags: tagIds,
      categories: categoryIds,
      ...(featuredMediaId ? { featured_media: featuredMediaId } : {}),
      // Rank Math / Yoast SEO meta fields
      meta: {
        rank_math_title: post.seo_title || post.title,
        rank_math_description: post.seo_description || post.excerpt,
        rank_math_focus_keyword: (post.viral_keywords?.[0] || post.tags?.[0] || ''),
        _yoast_wpseo_title: post.seo_title || post.title,
        _yoast_wpseo_metadesc: post.seo_description || post.excerpt,
      },
    }

    const res = await fetch(`${wpBase}/posts`, {
      method: 'POST', headers,
      body: JSON.stringify(postBody),
    })
    const data = await res.json() as { link?: string; message?: string; id?: number }
    if (!res.ok) throw new Error(data.message || 'WordPress error')
    console.log(`[WP] ✅ Published: ${data.link} (ID: ${data.id})`)
    return { platform, success: true, url: data.link }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── LinkedIn ───────────────────────────────────────────────────────────────

export async function publishToLinkedIn(post: BlogPost): Promise<PublishResult> {
  const platform = 'LinkedIn'
  if (!process.env.LINKEDIN_ACCESS_TOKEN) return { platform, success: false, error: 'Not configured' }
  if (!process.env.LINKEDIN_PERSON_ID) return { platform, success: false, error: 'LINKEDIN_PERSON_ID not set' }

  try {
    const token = process.env.LINKEDIN_ACCESS_TOKEN
    const authorUrn = `urn:li:person:${process.env.LINKEDIN_PERSON_ID}`

    const text = `🛠️ ${post.title}\n\n${post.excerpt}\n\n${(post.tags || []).slice(0, 5).map(t => `#${t.replace(/\s+/g, '')}`).join(' ')}\n\n🌐 QuickToolify: 240+ free tools — no signup, no watermark\n📖 Full article: ${SITE}/blog/${post.slug}`

    const res = await fetch('https://api.linkedin.com/v2/ugcPosts', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'X-Restli-Protocol-Version': '2.0.0',
      },
      body: JSON.stringify({
        author: authorUrn,
        lifecycleState: 'PUBLISHED',
        specificContent: {
          'com.linkedin.ugc.ShareContent': {
            shareCommentary: { text },
            shareMediaCategory: 'ARTICLE',
            media: [{
              status: 'READY',
              description: { text: post.excerpt },
              originalUrl: `${SITE}/blog/${post.slug}`,
              title: { text: post.title },
            }],
          },
        },
        visibility: { 'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC' },
      }),
    })

    const responseText = await res.text()
    if (!res.ok) throw new Error(`LinkedIn ${res.status}: ${responseText.slice(0, 200)}`)

    return { platform, success: true, url: `${SITE}/blog/${post.slug}` }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Telegram ────────────────────────────────────────────────────────────────

export async function publishToTelegram(post: BlogPost): Promise<PublishResult> {
  const platform = 'Telegram'
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHANNEL_ID) {
    return { platform, success: false, error: 'Not configured' }
  }
  try {
    // Channel ID must start with @ for public channels or be numeric with -100 prefix
    let chatId = process.env.TELEGRAM_CHANNEL_ID.trim()
    // If it's a username without @, add it
    if (!chatId.startsWith('@') && !chatId.startsWith('-') && isNaN(Number(chatId))) {
      chatId = `@${chatId}`
    }

    const hashtags = (post.tags || []).slice(0, 5).map(t => `#${t.replace(/\s+/g, '_')}`).join(' ')
    const text = `🛠️ *${post.title.replace(/[_*[\]()~`>#+\-=|{}.!]/g, '\\$&')}*\n\n${post.excerpt?.replace(/[_*[\]()~`>#+\-=|{}.!]/g, '\\$&') || ''}\n\n${hashtags}\n\n📖 [Read Article](${SITE}/blog/${post.slug})\n🚀 [Try Free Tools](${SITE})`

    const res = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'MarkdownV2',
        disable_web_page_preview: false,
      }),
    })
    const data = await res.json() as { ok: boolean; description?: string; error_code?: number }

    // Fallback to plain text if MarkdownV2 fails
    if (!data.ok) {
      const plainText = `🛠️ ${post.title}\n\n${post.excerpt || ''}\n\n📖 Read: ${SITE}/blog/${post.slug}`
      const res2 = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: plainText, disable_web_page_preview: false }),
      })
      const data2 = await res2.json() as { ok: boolean; description?: string }
      if (!data2.ok) throw new Error(data2.description || `Telegram error ${data.error_code}`)
    }

    return { platform, success: true, url: `${SITE}/blog/${post.slug}` }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Mastodon ────────────────────────────────────────────────────────────────

export async function publishToMastodon(post: BlogPost): Promise<PublishResult> {
  const platform = 'Mastodon'
  if (!process.env.MASTODON_ACCESS_TOKEN || !process.env.MASTODON_INSTANCE) {
    return { platform, success: false, error: 'Not configured' }
  }
  try {
    const hashtags = (post.tags || []).slice(0, 4).map(t => `#${t.replace(/\s+/g, '')}`).join(' ')
    const status = `🛠️ ${post.title}\n\n${post.excerpt.slice(0, 200)}...\n\n${hashtags}\n\n🔗 ${SITE}/blog/${post.slug}`
    const res = await fetch(`${process.env.MASTODON_INSTANCE}/api/v1/statuses`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.MASTODON_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status, visibility: 'public' }),
    })
    const data = await res.json() as { url?: string; error?: string }
    if (!res.ok) throw new Error(data.error || 'Mastodon error')
    return { platform, success: true, url: data.url }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Bluesky ────────────────────────────────────────────────────────────────

export async function publishToBluesky(post: BlogPost): Promise<PublishResult> {
  const platform = 'Bluesky'
  if (!process.env.BLUESKY_IDENTIFIER || !process.env.BLUESKY_APP_PASSWORD) {
    return { platform, success: false, error: 'Not configured' }
  }
  try {
    // Auth
    const authRes = await fetch('https://bsky.social/xrpc/com.atproto.server.createSession', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: process.env.BLUESKY_IDENTIFIER,
        password: process.env.BLUESKY_APP_PASSWORD,
      }),
    })
    const auth = await authRes.json() as { accessJwt?: string; did?: string; error?: string }
    if (!auth.accessJwt) throw new Error(auth.error || 'Bluesky auth failed')

    const postUrl = `${SITE}/blog/${post.slug}`
    const hashtags = (post.tags || []).slice(0, 3).map(t => `#${t.replace(/\s+/g, '')}`).join(' ')

    // Bluesky text limit is 300 chars — build carefully
    const titlePart  = `🛠️ ${post.title}`
    const excerptMax = 300 - titlePart.length - postUrl.length - hashtags.length - 6
    const excerptPart = post.excerpt.slice(0, Math.max(0, excerptMax))
    const text = `${titlePart}\n\n${excerptPart}\n\n${hashtags}\n\n${postUrl}`.slice(0, 300)

    // Build facets for clickable URL link
    const urlStart = Buffer.byteLength(text.slice(0, text.lastIndexOf(postUrl)), 'utf8')
    const urlEnd   = urlStart + Buffer.byteLength(postUrl, 'utf8')

    const record: Record<string, unknown> = {
      text,
      $type: 'app.bsky.feed.post',
      createdAt: new Date().toISOString(),
      facets: [
        {
          index: { byteStart: urlStart, byteEnd: urlEnd },
          features: [{ $type: 'app.bsky.richtext.facet#link', uri: postUrl }],
        },
      ],
    }

    // Add link card embed
    record.embed = {
      $type: 'app.bsky.embed.external',
      external: {
        uri: postUrl,
        title: post.title,
        description: post.excerpt.slice(0, 300),
      },
    }

    const postRes = await fetch('https://bsky.social/xrpc/com.atproto.repo.createRecord', {
      method: 'POST',
      headers: { Authorization: `Bearer ${auth.accessJwt}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        repo: auth.did,
        collection: 'app.bsky.feed.post',
        record,
      }),
    })
    if (!postRes.ok) {
      const errText = await postRes.text()
      throw new Error(`Bluesky post failed ${postRes.status}: ${errText.slice(0, 150)}`)
    }
    const postData = await postRes.json() as { uri?: string }
    return { platform, success: true, url: postData.uri ? `https://bsky.app/profile/${process.env.BLUESKY_IDENTIFIER}/post/${postData.uri?.split('/').pop()}` : `https://bsky.app` }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Dev.to — REMOVED (API returns 404 as of 2025) ──────────────────────────

// ─── Tumblr ──────────────────────────────────────────────────────────────────

export async function publishToTumblr(post: BlogPost): Promise<PublishResult> {
  const platform = 'Tumblr'
  const consumerKey = process.env.TUMBLR_CONSUMER_KEY
  const consumerSecret = process.env.TUMBLR_CONSUMER_SECRET
  const accessToken = process.env.TUMBLR_ACCESS_TOKEN
  const accessSecret = process.env.TUMBLR_ACCESS_SECRET
  const blogName = process.env.TUMBLR_BLOG_NAME

  if (!consumerKey || !consumerSecret || !accessToken || !accessSecret || !blogName) {
    return { platform, success: false, error: 'Not configured' }
  }

  try {
    const crypto = await import('crypto')

    // Use NPF (Neue Post Format) endpoint — /posts (plural) with JSON body
    // For NPF, OAuth signature does NOT include JSON body params (only URL + oauth params)
    const url = `https://api.tumblr.com/v2/blog/${blogName}/posts`
    const ts = Math.floor(Date.now() / 1000).toString()
    const nonce = crypto.randomBytes(16).toString('hex')

    // Build NPF content blocks from post content
    const textBlocks = post.content
      .split('\n\n')
      .filter(p => p.trim().length > 0)
      .slice(0, 25)
      .map(p => ({
        type: 'text',
        text: p.replace(/[#*`]/g, '').trim(),
      }))

    // Add CTA block
    textBlocks.push({
      type: 'text',
      text: `📖 Read full article: ${SITE}/blog/${post.slug} | 🛠️ Try 240+ Free Tools — No Signup: ${SITE}`,
    })

    const npfBody = JSON.stringify({
      content: textBlocks,
      tags: (post.tags || []).slice(0, 10).join(','),
      native_inline_images: true,
    })

    // OAuth 1.0a: for JSON body (Content-Type: application/json),
    // body params are NOT included in the signature base string — only oauth params + URL
    const oauthParams: Record<string, string> = {
      oauth_consumer_key: consumerKey,
      oauth_nonce: nonce,
      oauth_signature_method: 'HMAC-SHA1',
      oauth_timestamp: ts,
      oauth_token: accessToken,
      oauth_version: '1.0',
    }

    // Signature base: only oauth params (no body params for JSON content-type)
    const paramStr = Object.keys(oauthParams)
      .sort()
      .map(k => `${encodeURIComponent(k)}=${encodeURIComponent(oauthParams[k])}`)
      .join('&')

    const base = `POST&${encodeURIComponent(url)}&${encodeURIComponent(paramStr)}`
    const sigKey = `${encodeURIComponent(consumerSecret)}&${encodeURIComponent(accessSecret)}`
    oauthParams['oauth_signature'] = crypto.createHmac('sha1', sigKey).update(base).digest('base64')

    const authHeader = 'OAuth ' + Object.keys(oauthParams)
      .map(k => `${encodeURIComponent(k)}="${encodeURIComponent(oauthParams[k])}"`)
      .join(', ')

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/json',
      },
      body: npfBody,
    })

    const data = await res.json() as { meta?: { status: number; msg: string }; response?: { id: number; id_string?: string }; errors?: Array<{ detail: string; code: number }> }

    if (!res.ok || (data.meta && data.meta.status !== 201)) {
      const errDetail = data.errors?.[0]?.detail || data.meta?.msg || `HTTP ${res.status}`
      throw new Error(`Tumblr error: ${errDetail}`)
    }

    const postId = data.response?.id_string || data.response?.id
    return {
      platform,
      success: true,
      url: postId ? `https://${blogName}.tumblr.com/post/${postId}` : `https://${blogName}.tumblr.com`,
    }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Twitter/X — REMOVED (API requires $100/month paid plan since 2023) ──────

// ─── LiveJournal ─────────────────────────────────────────────────────────────
// Uses XML-RPC API — no OAuth needed, just username + password
// Docs: https://www.livejournal.com/doc/server/ljp.csp.xml-rpc.protocol.html

export async function publishToLiveJournal(post: BlogPost): Promise<PublishResult> {
  const platform = 'LiveJournal'
  const username = process.env.LIVEJOURNAL_USERNAME
  const password = process.env.LIVEJOURNAL_PASSWORD

  if (!username || !password) {
    return { platform, success: false, error: 'LIVEJOURNAL_USERNAME or LIVEJOURNAL_PASSWORD not set' }
  }

  try {
    const crypto = await import('crypto')

    // LiveJournal requires MD5 challenge-response auth
    // Step 1: Get challenge
    const challengeXml = `<?xml version="1.0"?>
<methodCall>
  <methodName>LJ.XMLRPC.getchallenge</methodName>
  <params></params>
</methodCall>`

    const challengeRes = await fetch('https://www.livejournal.com/interface/xmlrpc', {
      method: 'POST',
      headers: { 'Content-Type': 'text/xml' },
      body: challengeXml,
      signal: AbortSignal.timeout(20000),
    })

    const challengeText = await challengeRes.text()

    // Extract the challenge value — format: c0:timestamp:...:...:...:hexhash
    // It appears as the <string> value for the "challenge" member
    const challengeMatch = challengeText.match(/<name>challenge<\/name>\s*<value><string>([^<]+)<\/string><\/value>/)

    if (!challengeMatch) {
      console.error('[LJ] Challenge response:', challengeText.slice(0, 500))
      throw new Error('Failed to get LJ challenge — check username/password')
    }

    const challenge = challengeMatch[1]
    const md5Pass = crypto.createHash('md5').update(password).digest('hex')
    const authResponse = crypto.createHash('md5').update(challenge + md5Pass).digest('hex')

    // Build post HTML
    const postHtml = `<div style="font-family:Arial,sans-serif;max-width:800px;color:#333;line-height:1.8;">
<p style="font-style:italic;color:#666;border-left:3px solid #4f46e5;padding-left:12px;">${post.excerpt}</p>
${post.content.slice(0, 3000)}
<hr style="border:1px solid #eee;margin:24px 0;" />
<div style="background:#f0f4ff;padding:16px;border-radius:8px;text-align:center;">
<p><strong>🛠️ Try 240+ Free Online Tools — No Signup!</strong></p>
<p>100% free forever. No watermark. Browser-based.</p>
<p><a href="${SITE}/blog/${post.slug}" style="color:#4f46e5;">📖 Read Full Article</a> | <a href="${SITE}/tools" style="color:#4f46e5;">🚀 Try Free Tools</a></p>
</div>
<p style="font-size:0.85em;color:#999;">Tags: ${(post.tags || []).join(', ')}</p>
</div>`

    const tags = (post.tags || []).slice(0, 10).join(', ')

    // Step 2: Post entry
    const postXml = `<?xml version="1.0"?>
<methodCall>
  <methodName>LJ.XMLRPC.postevent</methodName>
  <params>
    <param>
      <value>
        <struct>
          <member><name>username</name><value><string>${username}</string></value></member>
          <member><name>auth_method</name><value><string>challenge</string></value></member>
          <member><name>auth_challenge</name><value><string>${challenge}</string></value></member>
          <member><name>auth_response</name><value><string>${authResponse}</string></value></member>
          <member><name>ver</name><value><int>1</int></value></member>
          <member><name>subject</name><value><string>${post.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</string></value></member>
          <member><name>event</name><value><string>${postHtml.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</string></value></member>
          <member><name>year</name><value><int>${new Date().getFullYear()}</int></value></member>
          <member><name>mon</name><value><int>${new Date().getMonth() + 1}</int></value></member>
          <member><name>day</name><value><int>${new Date().getDate()}</int></value></member>
          <member><name>hour</name><value><int>${new Date().getHours()}</int></value></member>
          <member><name>min</name><value><int>${new Date().getMinutes()}</int></value></member>
          <member><name>props</name>
            <value>
              <struct>
                <member><name>taglist</name><value><string>${tags}</string></value></member>
                <member><name>opt_preformatted</name><value><int>1</int></value></member>
              </struct>
            </value>
          </member>
          <member><name>security</name><value><string>public</string></value></member>
        </struct>
      </value>
    </param>
  </params>
</methodCall>`

    const postRes = await fetch('https://www.livejournal.com/interface/xmlrpc', {
      method: 'POST',
      headers: { 'Content-Type': 'text/xml' },
      body: postXml,
      signal: AbortSignal.timeout(30000),
    })

    const postText = await postRes.text()

    // Check for errors in response
    if (postText.includes('<fault>')) {
      const errMatch = postText.match(/<name>faultString<\/name>[\s\S]*?<value><string>([^<]+)<\/string>/)
      throw new Error(errMatch ? errMatch[1] : 'LiveJournal post failed')
    }

    // Extract item ID from response
    const itemIdMatch = postText.match(/<name>itemid<\/name>[\s\S]*?<value><int>(\d+)<\/int>/)
    const itemId = itemIdMatch ? itemIdMatch[1] : null

    return {
      platform,
      success: true,
      url: itemId
        ? `https://${username.toLowerCase()}.livejournal.com/${parseInt(itemId).toString(16)}.html`
        : `https://${username.toLowerCase()}.livejournal.com`,
    }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}


// ─── Hashnode ────────────────────────────────────────────────────────────────
// Free public API — good developer audience, DoFollow backlinks

export async function publishToHashnode(post: BlogPost): Promise<PublishResult> {
  const platform = 'Hashnode'
  const apiKey = process.env.HASHNODE_API_KEY
  const publicationId = process.env.HASHNODE_PUBLICATION_ID

  if (!apiKey || !publicationId) {
    return { platform, success: false, error: 'Not configured' }
  }

  try {
    const tags = (post.tags || []).slice(0, 5).map(t => ({ name: t, slug: t.toLowerCase().replace(/\s+/g, '-') }))

    const query = `
      mutation PublishPost($input: PublishPostInput!) {
        publishPost(input: $input) {
          post {
            id
            slug
            url
          }
        }
      }
    `

    const content = `${post.content}\n\n---\n📖 [Read full article on QuickToolify Blog](${SITE}/blog/${post.slug}) | 🛠️ [Try 240+ Free Tools — No Signup](${SITE}/tools)`

    const variables = {
      input: {
        title: post.title,
        subtitle: post.excerpt?.slice(0, 255) || '',
        contentMarkdown: content,
        originalArticleURL: `${SITE}/blog/${post.slug}`,
        publicationId,
        tags,
      },
    }

    const res = await fetch('https://gql.hashnode.com/', {
      method: 'POST',
      headers: {
        Authorization: apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, variables }),
    })

    const data = await res.json() as {
      data?: { publishPost?: { post?: { url?: string; slug?: string } } }
      errors?: Array<{ message: string }>
    }

    if (data.errors?.length) throw new Error(data.errors[0].message)
    const url = data.data?.publishPost?.post?.url
    if (!url) throw new Error('Hashnode: no post URL returned')

    return { platform, success: true, url }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Substack ────────────────────────────────────────────────────────────────

export async function publishToSubstack(post: BlogPost): Promise<PublishResult> {
  const platform = 'Substack'
  if (!process.env.SUBSTACK_PUBLICATION_URL || !process.env.SUBSTACK_API_KEY) {
    return { platform, success: false, error: 'Not configured' }
  }
  try {
    const subdomain = process.env.SUBSTACK_PUBLICATION_URL
      .replace(/https?:\/\//, '')
      .replace(/\.substack\.com.*/, '')
      .replace(/\/$/, '')

    // Cookie value — accept raw or URL-encoded, include both connect.sid and substack.sid
    const rawCookie = decodeURIComponent(process.env.SUBSTACK_API_KEY)
    const cookieHeader = `connect.sid=${rawCookie}; substack.sid=${rawCookie}`

    const commonHeaders = {
      'Content-Type': 'application/json',
      'Cookie': cookieHeader,
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      'Origin': `https://${subdomain}.substack.com`,
      'Referer': `https://${subdomain}.substack.com/`,
    }

    // Build Prosemirror doc from markdown-like content
    const paragraphs = post.content
      .split('\n\n')
      .filter(p => p.trim().length > 0)
      .slice(0, 20)
      .map(p => ({
        type: 'paragraph',
        content: [{ type: 'text', text: p.replace(/[#*`]/g, '').trim() }]
      }))

    // Add CTA paragraph
    paragraphs.push({
      type: 'paragraph',
      content: [{ type: 'text', text: `📖 Read full article: ${SITE}/blog/${post.slug} | 🛠️ Try 240+ free tools: ${SITE}` }]
    })

    const draftBody = JSON.stringify({ type: 'doc', content: paragraphs })

    // Step 1: Create draft via subdomain endpoint (correct path is /api/v1/drafts)
    const draftRes = await fetch(`https://${subdomain}.substack.com/api/v1/drafts`, {
      method: 'POST',
      headers: commonHeaders,
      body: JSON.stringify({
        draft_title: post.title,
        draft_subtitle: post.excerpt?.slice(0, 255) || '',
        draft_body: draftBody,
        audience: 'everyone',
        section_chosen: false,
        type: 'newsletter',
      }),
    })

    const draftText = await draftRes.text()
    if (!draftRes.ok) {
      throw new Error(`Substack draft ${draftRes.status}: ${draftText.slice(0, 150)}`)
    }

    const draft = JSON.parse(draftText) as { id?: number; slug?: string }
    if (!draft.id) {
      throw new Error(`Substack: draft created but no id returned`)
    }

    // Step 2: Publish the draft
    const publishRes = await fetch(`https://${subdomain}.substack.com/api/v1/drafts/${draft.id}/publish`, {
      method: 'PUT',
      headers: commonHeaders,
      body: JSON.stringify({ send: true, share_automatically: false }),
    })

    if (!publishRes.ok) {
      const publishText = await publishRes.text()
      // Draft was created — treat as partial success with draft URL
      console.warn(`Substack publish step failed (${publishRes.status}): ${publishText.slice(0, 150)} — draft saved`)
    }

    const slug = draft.slug || draft.id
    return { platform, success: true, url: `https://${subdomain}.substack.com/p/${slug}` }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}


// ─── Google Business Profile (GMB) ───────────────────────────────────────────
// Free API — posts show on Google Search & Maps — strong local SEO signal
// Setup: console.cloud.google.com → Enable "My Business API" → OAuth2 credentials
// Get refresh token: run OAuth2 flow once, store refresh token in GMB_REFRESH_TOKEN
// Get account/location IDs: call GET https://mybusiness.googleapis.com/v4/accounts
// then GET https://mybusiness.googleapis.com/v4/accounts/{id}/locations

async function getGMBAccessToken(): Promise<string> {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id:     process.env.GMB_CLIENT_ID     || process.env.GOOGLE_CLIENT_ID     || process.env.BLOGGER_CLIENT_ID     || '',
      client_secret: process.env.GMB_CLIENT_SECRET || process.env.GOOGLE_CLIENT_SECRET || process.env.BLOGGER_CLIENT_SECRET || '',
      refresh_token: process.env.GMB_REFRESH_TOKEN || '',
      grant_type:    'refresh_token',
    }),
  })
  const data = await res.json() as { access_token?: string; error?: string; error_description?: string }
  if (!data.access_token) {
    throw new Error(`GMB OAuth failed: ${data.error_description || data.error}`)
  }
  return data.access_token
}

export async function publishToGMB(post: BlogPost): Promise<PublishResult> {
  const platform = 'Google Business'

  const accountId = process.env.GMB_ACCOUNT_ID
  const locationId = process.env.GMB_LOCATION_ID
  const refreshToken = process.env.GMB_REFRESH_TOKEN

  if (!accountId || !locationId || !refreshToken) {
    return { platform, success: false, error: 'GMB_ACCOUNT_ID, GMB_LOCATION_ID, or GMB_REFRESH_TOKEN not set' }
  }

  try {
    const accessToken = await getGMBAccessToken()

    // GBP posts: summary max 1500 chars, LEARN_MORE CTA pointing to blog post
    const summary = `${post.title}\n\n${post.excerpt?.slice(0, 300) || ''}\n\n🛠️ QuickToolify — 240+ Free AI Tools, No Signup`
      .slice(0, 1500)

    const localPost = {
      topicType: 'STANDARD',
      languageCode: 'en',
      summary,
      callToAction: {
        actionType: 'LEARN_MORE',
        url: `${SITE}/blog/${post.slug}`,
      },
    }

    const endpoint = `https://mybusiness.googleapis.com/v4/accounts/${accountId}/locations/${locationId}/localPosts`

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(localPost),
    })

    const text = await res.text()

    if (!res.ok) {
      throw new Error(`GMB ${res.status}: ${text.slice(0, 200)}`)
    }

    const data = JSON.parse(text) as { name?: string; searchUrl?: string; state?: string }

    return {
      platform,
      success: true,
      url: data.searchUrl || `https://business.google.com`,
    }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── HubPages / Vocal / Medium ───────────────────────────────────────────────
// No public API available — removed from auto-publish pipeline.

// ─── Publish to All Platforms ────────────────────────────────────────────────
// Always-on  : WordPress, Blogger, LinkedIn, Bluesky, LiveJournal
// Conditional : Substack, Tumblr, Mastodon, Google Business Profile
//               (each runs only when its env vars are set)
// Removed     : Twitter/X (paid $100/mo), Pinterest (trial mode),
//               Dev.to (404 API), Medium (paid), Vocal (no API), HubPages (no API),
//               Hashnode (API moved to paid — May 2026),
//               Telegram (removed per preference)

export async function publishToAll(post: BlogPost): Promise<PublishResult[]> {
  // ── Always-on platforms ───────────────────────────────────────────────────
  const always = await Promise.allSettled([
    publishToWordPress(post),    // ⭐ blog.quicktoolify.com — DoFollow backlink
    publishToBlogger(post),      // ⭐ Google-owned — strong SEO signal
    publishToLinkedIn(post),     // ⭐ Professional audience + viral potential
    publishToBluesky(post),      // ⭐ Growing open platform, real traffic
    publishToLiveJournal(post),  // ⭐ Free DoFollow backlink
  ])
  const alwaysNames = ['WordPress', 'Blogger', 'LinkedIn', 'Bluesky', 'LiveJournal']
  const alwaysResults = always.map((r, i) =>
    r.status === 'fulfilled' ? r.value : { platform: alwaysNames[i], success: false, error: String(r.reason) }
  )

  // ── Conditional platforms — only run if env vars are set ─────────────────
  const conditional: Promise<PublishResult>[] = []
  const conditionalNames: string[] = []

  // Substack — session cookie based, free
  if (process.env.SUBSTACK_PUBLICATION_URL && process.env.SUBSTACK_API_KEY) {
    conditional.push(publishToSubstack(post))
    conditionalNames.push('Substack')
  }

  // Tumblr — OAuth 1.0a, free
  if (process.env.TUMBLR_CONSUMER_KEY && process.env.TUMBLR_ACCESS_TOKEN && process.env.TUMBLR_BLOG_NAME) {
    conditional.push(publishToTumblr(post))
    conditionalNames.push('Tumblr')
  }

  // Mastodon — official free API, open source community traffic
  if (process.env.MASTODON_ACCESS_TOKEN && process.env.MASTODON_INSTANCE) {
    conditional.push(publishToMastodon(post))
    conditionalNames.push('Mastodon')
  }

  // Google Business Profile — free LocalPosts API, shows on Google Search & Maps
  // GMB removed — OAuth flow too complex, will re-add when stable
  // if (process.env.GMB_REFRESH_TOKEN && process.env.GMB_ACCOUNT_ID && process.env.GMB_LOCATION_ID) {
  //   conditional.push(publishToGMB(post))
  //   conditionalNames.push('Google Business')
  // }

  // Hashnode — API moved to paid plan (May 2026), removed
  // Telegram — removed per project preference

  const condSettled = await Promise.allSettled(conditional)
  const condResults = condSettled.map((r, i) =>
    r.status === 'fulfilled' ? r.value : { platform: conditionalNames[i], success: false, error: String(r.reason) }
  )

  return [...alwaysResults, ...condResults]
}
