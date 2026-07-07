import type { BlogPost } from './blog-supabase'

export interface PublishResult {
  platform: string
  success: boolean
  url?: string
  error?: string
}

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.quicktoolify.com'

// ─── Blogger ────────────────────────────────────────────────────────────────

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
      const ths = header.split('|').filter((c: string) => c.trim()).map((c: string) => `<th style="padding:8px 12px;border:1px solid #ddd;background:#f0f4ff;font-weight:bold;">${c.trim()}</th>`).join('')
      const trs = rows.trim().split('\n').map((row: string) => {
        const tds = row.split('|').filter((c: string) => c.trim()).map((c: string) => `<td style="padding:8px 12px;border:1px solid #ddd;">${c.trim()}</td>`).join('')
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

    // Get/create tag IDs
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

    const content = `${post.content}\n\n---\n📖 [Read full article on QuickToolify Blog](${SITE}/blog/${post.slug}) | 🛠️ [Try 240+ Free Tools](${SITE}/tools)`
    const res = await fetch(`${wpBase}/posts`, {
      method: 'POST', headers,
      body: JSON.stringify({ title: post.title, content, excerpt: post.excerpt, status: 'publish', tags: tagIds }),
    })
    const data = await res.json() as { link?: string; message?: string }
    if (!res.ok) throw new Error(data.message || 'WordPress error')
    return { platform, success: true, url: data.link }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── LinkedIn ───────────────────────────────────────────────────────────────

export async function publishToLinkedIn(post: BlogPost): Promise<PublishResult> {
  const platform = 'LinkedIn'
  if (!process.env.LINKEDIN_ACCESS_TOKEN) return { platform, success: false, error: 'Not configured' }
  try {
    const token = process.env.LINKEDIN_ACCESS_TOKEN
    const meRes = await fetch('https://api.linkedin.com/v2/userinfo', {
      headers: { Authorization: `Bearer ${token}` },
    })
    const me = await meRes.json() as { sub?: string }
    if (!me.sub) throw new Error('Cannot get LinkedIn person ID')
    const authorUrn = process.env.LINKEDIN_PERSON_ID
      ? `urn:li:person:${process.env.LINKEDIN_PERSON_ID}`
      : `urn:li:person:${me.sub}`

    const text = `🛠️ ${post.title}\n\n${post.excerpt}\n\n${(post.tags || []).slice(0, 5).map(t => `#${t.replace(/\s+/g, '')}`).join(' ')}\n\n🌐 QuickToolify: 240+ free tools — no signup, no watermark\n📖 Full article: ${SITE}/blog/${post.slug}`

    const res = await fetch('https://api.linkedin.com/v2/ugcPosts', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'X-Restli-Protocol-Version': '2.0.0' },
      body: JSON.stringify({
        author: authorUrn,
        lifecycleState: 'PUBLISHED',
        specificContent: {
          'com.linkedin.ugc.ShareContent': {
            shareCommentary: { text },
            shareMediaCategory: 'ARTICLE',
            media: [{ status: 'READY', description: { text: post.excerpt }, originalUrl: `${SITE}/blog/${post.slug}`, title: { text: post.title } }],
          },
        },
        visibility: { 'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC' },
      }),
    })
    if (!res.ok) throw new Error(`LinkedIn: ${res.status}`)
    return { platform, success: true, url: `${SITE}/blog/${post.slug}` }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Telegram ───────────────────────────────────────────────────────────────

export async function publishToTelegram(post: BlogPost): Promise<PublishResult> {
  const platform = 'Telegram'
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHANNEL_ID) {
    return { platform, success: false, error: 'Not configured' }
  }
  try {
    const text = `🛠️ *${post.title}*\n\n${post.excerpt}\n\n${(post.tags || []).map(t => `#${t.replace(/\s+/g, '')}`).join(' ')}\n\n[Read Full Article](${SITE}/blog/${post.slug})\n[Try Free Tools](${SITE}/tools)`
    const res = await fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHANNEL_ID, text, parse_mode: 'Markdown', disable_web_page_preview: false }),
      }
    )
    const data = await res.json() as { ok: boolean; description?: string }
    if (!data.ok) throw new Error(data.description || 'Telegram error')
    return { platform, success: true }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Dev.to ──────────────────────────────────────────────────────────────────

export async function publishToDevTo(post: BlogPost): Promise<PublishResult> {
  const platform = 'Dev.to'
  if (!process.env.DEVTO_API_KEY) return { platform, success: false, error: 'Not configured' }
  try {
    const body = `${post.content}\n\n---\n📖 [Full article on QuickToolify Blog](${SITE}/blog/${post.slug}) | 🛠️ [Try 240+ Free Tools — No Signup](${SITE}/tools)`
    const res = await fetch('https://dev.to/api/articles', {
      method: 'POST',
      headers: { 'api-key': process.env.DEVTO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        article: {
          title: post.title,
          body_markdown: body,
          published: true,
          tags: (post.tags || []).slice(0, 4).map(t => t.replace(/\s+/g, '').toLowerCase()),
          description: post.excerpt,
          canonical_url: `${SITE}/blog/${post.slug}`,
        },
      }),
    })
    const data = await res.json() as { url?: string; error?: string }
    if (!res.ok) throw new Error(data.error || 'Dev.to error')
    return { platform, success: true, url: data.url }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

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

    const url = `https://api.tumblr.com/v2/blog/${blogName}/post`
    const ts = Math.floor(Date.now() / 1000).toString()
    const nonce = crypto.randomBytes(16).toString('hex')

    const body = JSON.stringify({
      type: 'text',
      title: post.title,
      body: `${post.content}\n\n---\n📖 <a href="${SITE}/blog/${post.slug}">Full article on QuickToolify Blog</a> | 🛠️ <a href="${SITE}/tools">Try 240+ Free Tools — No Signup</a>`,
      tags: (post.tags || []).slice(0, 10).join(','),
      native_inline_images: true,
    })

    // OAuth 1.0a signing
    const oauthParams: Record<string, string> = {
      oauth_consumer_key: consumerKey,
      oauth_nonce: nonce,
      oauth_signature_method: 'HMAC-SHA1',
      oauth_timestamp: ts,
      oauth_token: accessToken,
      oauth_version: '1.0',
    }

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
      body,
    })

    const data = await res.json() as { meta?: { status: number }; response?: { id: number }; errors?: Array<{ detail: string }> }
    if (!res.ok || (data.meta && data.meta.status !== 201)) {
      throw new Error(data.errors?.[0]?.detail || `Tumblr error ${res.status}`)
    }
    return {
      platform,
      success: true,
      url: `https://${blogName}.tumblr.com`,
    }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Twitter / X ────────────────────────────────────────────────────────────

export async function publishToTwitter(post: BlogPost): Promise<PublishResult> {
  const platform = 'Twitter/X'
  if (!process.env.TWITTER_API_KEY || !process.env.TWITTER_ACCESS_TOKEN) {
    return { platform, success: false, error: 'Not configured' }
  }
  try {
    const crypto = await import('crypto')
    const hashtags = (post.tags || []).slice(0, 3).map(t => `#${t.replace(/\s+/g, '')}`).join(' ')
    const tweetText = `🛠️ ${post.title}\n\n${(post.excerpt || '').slice(0, 120)}...\n\n${hashtags}\n\n🔗 ${SITE}/blog/${post.slug}`

    const url = 'https://api.twitter.com/2/tweets'
    const ts = Math.floor(Date.now() / 1000).toString()
    const nonce = crypto.randomBytes(16).toString('hex')
    const oauth: Record<string, string> = {
      oauth_consumer_key: process.env.TWITTER_API_KEY!,
      oauth_nonce: nonce,
      oauth_signature_method: 'HMAC-SHA1',
      oauth_timestamp: ts,
      oauth_token: process.env.TWITTER_ACCESS_TOKEN!,
      oauth_version: '1.0',
    }
    const paramStr = Object.keys(oauth).sort().map(k => `${encodeURIComponent(k)}=${encodeURIComponent(oauth[k])}`).join('&')
    const base = `POST&${encodeURIComponent(url)}&${encodeURIComponent(paramStr)}`
    const sigKey = `${encodeURIComponent(process.env.TWITTER_API_SECRET!)}&${encodeURIComponent(process.env.TWITTER_ACCESS_SECRET!)}`
    oauth['oauth_signature'] = crypto.createHmac('sha1', sigKey).update(base).digest('base64')
    const authHeader = 'OAuth ' + Object.keys(oauth).map(k => `${encodeURIComponent(k)}="${encodeURIComponent(oauth[k])}"`).join(', ')

    const res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: authHeader, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: tweetText }),
    })
    const data = await res.json() as { data?: { id: string }; errors?: Array<{ message: string }> }
    if (!res.ok) throw new Error(data.errors?.[0]?.message || 'Twitter error')
    return { platform, success: true, url: `https://twitter.com/i/web/status/${data.data?.id}` }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Vocal.media ────────────────────────────────────────────────────────────
// NOTE: vocal.media does not have a public API — auto-posting not supported.
// Marked as skipped with a clear message.
export async function publishToVocal(post: BlogPost): Promise<PublishResult> {
  const platform = 'Vocal.media'
  // vocal.media has no public REST API for programmatic posting
  return { platform, success: false, error: 'No public API — manual post required at vocal.media/new' }
}

// ─── Substack ────────────────────────────────────────────────────────────────

export async function publishToSubstack(post: BlogPost): Promise<PublishResult> {
  const platform = 'Substack'
  if (!process.env.SUBSTACK_PUBLICATION_URL || !process.env.SUBSTACK_API_KEY) {
    return { platform, success: false, error: 'Not configured' }
  }
  try {
    // Substack Draft API (undocumented but functional)
    const subdomain = process.env.SUBSTACK_PUBLICATION_URL.replace(/https?:\/\//, '').replace(/\.substack\.com.*/, '')
    const htmlContent = mdToHtml(
      `${post.content}\n\n---\n📖 [Full article on QuickToolify Blog](${SITE}/blog/${post.slug})\n🛠️ [Try 240+ Free Tools — No Signup](${SITE}/tools)`
    )
    const res = await fetch(`https://${subdomain}.substack.com/api/v1/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: `substack.sid=${process.env.SUBSTACK_API_KEY}`,
      },
      body: JSON.stringify({
        draft_title: post.title,
        draft_body: JSON.stringify({ type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: htmlContent }] }] }),
        draft_subtitle: post.excerpt,
        section_chosen: false,
        audience: 'everyone',
      }),
    })
    if (!res.ok) throw new Error(`Substack: ${res.status}`)
    return { platform, success: true, url: `https://${subdomain}.substack.com` }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── HubPages ────────────────────────────────────────────────────────────────
// NOTE: hubpages.com does not provide a public API for programmatic posting.
export async function publishToHubPages(post: BlogPost): Promise<PublishResult> {
  const platform = 'HubPages'
  return { platform, success: false, error: 'No public API — manual post required at hubpages.com/hub/new' }
}

// ─── Medium ─────────────────────────────────────────────────────────────────

export async function publishToMedium(post: BlogPost): Promise<PublishResult> {
  const platform = 'Medium'
  if (!process.env.MEDIUM_INTEGRATION_TOKEN) return { platform, success: false, error: 'Not configured' }
  try {
    // Get user ID
    const userRes = await fetch('https://api.medium.com/v1/me', {
      headers: { Authorization: `Bearer ${process.env.MEDIUM_INTEGRATION_TOKEN}` },
    })
    const userData = await userRes.json() as { data?: { id: string } }
    const userId = userData.data?.id
    if (!userId) throw new Error('Cannot get Medium user ID')

    const content = `${post.content}\n\n---\n📖 [Full article on QuickToolify Blog](${SITE}/blog/${post.slug})\n🛠️ [Try 240+ Free Tools — No Signup Required](${SITE}/tools)`

    const res = await fetch(`https://api.medium.com/v1/users/${userId}/posts`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.MEDIUM_INTEGRATION_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: post.title,
        contentFormat: 'markdown',
        content,
        tags: (post.tags || []).slice(0, 5),
        publishStatus: 'public',
        canonicalUrl: `${SITE}/blog/${post.slug}`,
      }),
    })
    const data = await res.json() as { data?: { url: string }; errors?: Array<{ message: string }> }
    if (!res.ok || data.errors) throw new Error(data.errors?.[0]?.message || 'Medium error')
    return { platform, success: true, url: data.data?.url }
  } catch (err) {
    return { platform, success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Publish to All Platforms ────────────────────────────────────────────────

export async function publishToAll(post: BlogPost): Promise<PublishResult[]> {
  const settled = await Promise.allSettled([
    publishToBlogger(post),
    publishToWordPress(post),
    publishToLinkedIn(post),
    publishToDevTo(post),
    publishToTwitter(post),
    publishToSubstack(post),
    publishToTumblr(post),
    publishToVocal(post),
    publishToHubPages(post),
  ])
  return settled.map(r =>
    r.status === 'fulfilled' ? r.value : { platform: 'Unknown', success: false, error: String(r.reason) }
  )
}
