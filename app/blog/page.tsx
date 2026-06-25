import { Metadata } from 'next'
import Link from 'next/link'
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase'

const SITE = 'https://www.quicktoolify.com'

export const metadata: Metadata = {
  title: 'Blog — Free Online Tools Guides, Tips & Tutorials | QuickToolify',
  description: 'Learn how to use free online tools for image editing, PDF conversion, video processing, SEO, and more. Expert guides from the QuickToolify team.',
  alternates: { canonical: `${SITE}/blog` },
  openGraph: {
    title: 'QuickToolify Blog — Free Tools Guides & Tutorials',
    description: 'Expert guides on free online tools — image, PDF, video, SEO, developer tools and more.',
    type: 'website', url: `${SITE}/blog`, siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'QuickToolify Blog' }],
  },
  robots: { index: true, follow: true },
}

export const revalidate = 3600 // Revalidate every hour

export default async function BlogPage() {
  const posts = await getAllBlogsFromSupabase()

  const categories = ['All', ...Array.from(new Set(posts.map(p => p.category).filter(Boolean)))]

  return (
    <main className="blog-list-page">
      {/* Hero */}
      <section className="blog-list-hero">
        <div className="blog-list-hero-inner">
          <h1 className="blog-list-title">QuickToolify Blog</h1>
          <p className="blog-list-subtitle">
            Free tools guides, tutorials, tips and tricks — from image editing to PDF conversion, SEO to developer utilities.
          </p>
          <div className="blog-list-stats">
            <span>📝 {posts.length} Articles</span>
            <span>🆓 Always Free</span>
            <span>⚡ Updated Daily</span>
          </div>
        </div>
      </section>

      {/* Posts grid */}
      <section className="blog-list-body">
        <div className="blog-list-container">
          {posts.length === 0 ? (
            <div className="blog-empty">
              <p>✍️ New articles coming soon. Check back shortly!</p>
            </div>
          ) : (
            <div className="blog-list-grid">
              {posts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
                  {post.featured_image && (
                    <div className="blog-card-img">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.featured_image}
                        alt={post.title}
                        loading="lazy"
                        className="blog-card-img-el"
                      />
                    </div>
                  )}
                  <div className="blog-card-body">
                    <div className="blog-card-meta">
                      <span className="blog-card-cat">{post.category || 'Tools Guide'}</span>
                      <span className="blog-card-time">{post.reading_time || '5 min read'}</span>
                    </div>
                    <h2 className="blog-card-title">{post.title}</h2>
                    <p className="blog-card-excerpt">{post.excerpt}</p>
                    <div className="blog-card-footer">
                      <span className="blog-card-date">
                        {post.published_at ? new Date(post.published_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''}
                      </span>
                      <span className="blog-card-read">Read →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
