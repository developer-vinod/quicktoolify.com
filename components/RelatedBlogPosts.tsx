/**
 * RelatedBlogPosts — Shows related blog posts on tool pages.
 * Fetches recent posts from the blog API and displays them.
 * Improves topical authority and internal linking.
 */
import Link from 'next/link'

interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  published_at?: string
  publish_date?: string
}

interface RelatedBlogPostsProps {
  toolSlug: string
  toolCategory: string  // e.g. 'image-tools', 'pdf-tools'
  posts?: BlogPost[]    // optional pre-fetched posts
}

// Keyword map — tool category → relevant blog keywords
const categoryKeywords: Record<string, string[]> = {
  'image-tools': ['image', 'photo', 'compress', 'background', 'resize', 'jpg', 'png', 'webp', 'ai image'],
  'pdf-tools':   ['pdf', 'compress pdf', 'merge pdf', 'pdf to word', 'edit pdf'],
  'video-tools': ['video', 'youtube', 'mp4', 'compress video', 'screen recorder'],
  'audio-tools': ['audio', 'mp3', 'speech', 'noise', 'podcast'],
  'seo-tools':   ['seo', 'backlink', 'traffic', 'keyword', 'meta'],
  'developer-tools': ['json', 'developer', 'code', 'api', 'regex'],
  'text-tools':  ['grammar', 'word', 'text', 'plagiarism', 'paraphrase'],
  'ai-writer-tools': ['ai', 'article', 'content', 'writer', 'generator'],
  'calculator-tools': ['calculator', 'convert', 'age', 'currency'],
  'default':     ['free', 'online', 'tool'],
}

function isRelevant(post: BlogPost, toolSlug: string, toolCategory: string): boolean {
  const keywords = categoryKeywords[toolCategory] || categoryKeywords['default']
  const titleLower = post.title.toLowerCase()
  const slugLower = toolSlug.toLowerCase().replace(/-/g, ' ')
  
  // Direct match with tool slug
  if (slugLower.split(' ').some(word => word.length > 3 && titleLower.includes(word))) return true
  // Category keyword match
  return keywords.some(kw => titleLower.includes(kw))
}

export default async function RelatedBlogPosts({ toolSlug, toolCategory, posts }: RelatedBlogPostsProps) {
  let blogPosts: BlogPost[] = posts || []
  
  // Fetch from API if not pre-fetched
  if (!blogPosts.length) {
    try {
      // NOTE: Use Authorization header — never put CRON_SECRET in a URL.
      // Query-string secrets leak via Vercel access logs, browser history,
      // and referrer headers. The secret is read from process.env at
      // runtime (server component), never shipped to the client.
      const res = await fetch('https://www.quicktoolify.com/api/admin/analytics', {
        headers: { Authorization: `Bearer ${process.env.CRON_SECRET}` },
        next: { revalidate: 3600 }, // Cache 1 hour
      })
      if (res.ok) {
        const data = await res.json() as { indexing?: { recent_blogs?: BlogPost[] } }
        blogPosts = data.indexing?.recent_blogs || []
      }
    } catch {
      return null // Silent fail
    }
  }

  // Filter relevant posts for this tool/category
  const relevant = blogPosts
    .filter(post => isRelevant(post, toolSlug, toolCategory))
    .slice(0, 3)

  // If no relevant posts found, show 3 latest
  const displayPosts = relevant.length >= 2 ? relevant : blogPosts.slice(0, 3)
  
  if (!displayPosts.length) return null

  return (
    <section className="related-blogs-section" aria-label="Related Blog Posts">
      <h2 className="related-blogs-title">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{display:'inline',marginRight:'8px',verticalAlign:'middle'}}>
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
        </svg>
        Related Guides &amp; Tutorials
      </h2>
      <div className="related-blogs-grid">
        {displayPosts.map((post, i) => {
          const date = post.published_at || post.publish_date || ''
          const dateStr = date ? new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''
          return (
            <Link
              key={i}
              href={`/blog/${post.slug}`}
              className="related-blog-card"
              aria-label={`Read: ${post.title}`}
            >
              <span className="related-blog-category">{post.category}</span>
              <h3 className="related-blog-title">{post.title}</h3>
              {post.excerpt && <p className="related-blog-excerpt">{post.excerpt.slice(0, 100)}...</p>}
              <div className="related-blog-footer">
                {dateStr && <span className="related-blog-date">{dateStr}</span>}
                <span className="related-blog-read">Read →</span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
