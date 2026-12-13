import { NextResponse } from 'next/server'
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase'

const SITE = 'https://www.quicktoolify.com'

// ISR — force-dynamic overrides revalidate, causing a Supabase call on every RSS reader hit.
// Removing force-dynamic lets the 1-hour revalidate actually work.
export const revalidate = 3600 // 1 hour ISR cache

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const posts = await getAllBlogsFromSupabase()

  const items = posts
    .slice(0, 50) // latest 50 posts
    .map(post => {
      const url = `${SITE}/blog/${post.slug}`
      const pubDate = post.published_at
        ? new Date(post.published_at).toUTCString()
        : new Date().toUTCString()
      const tags = (post.tags || []).map(t => `<category>${escapeXml(t)}</category>`).join('\n        ')

      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(post.excerpt || '')}</description>
      <content:encoded><![CDATA[${post.excerpt || ''}<br/><br/><a href="${url}">Read full article on QuickToolify →</a>]]></content:encoded>
      <pubDate>${pubDate}</pubDate>
      <author>contact@quicktoolify.com (QuickToolify)</author>
      ${tags}
    </item>`
    })
    .join('')

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>QuickToolify Blog — Free Online Tools Tips &amp; Guides</title>
    <link>${SITE}/blog</link>
    <description>Tips, guides and tutorials about 240+ free online tools. No signup, no watermark, 100% free forever.</description>
    <language>en-us</language>
    <copyright>© ${new Date().getFullYear()} QuickToolify. All rights reserved.</copyright>
    <managingEditor>contact@quicktoolify.com (QuickToolify)</managingEditor>
    <webMaster>contact@quicktoolify.com (QuickToolify)</webMaster>
    <image>
      <url>https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png</url>
      <title>QuickToolify</title>
      <link>${SITE}</link>
    </image>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <ttl>60</ttl>
    ${items}
  </channel>
</rss>`

  return new NextResponse(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
