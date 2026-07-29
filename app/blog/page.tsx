import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase'

const SITE = 'https://www.quicktoolify.com'
const OG_IMAGE = 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png'

export const metadata: Metadata = {
  title: 'Free Online Tools Blog — Guides, Tips & Tutorials | QuickToolify',
  description: 'Expert guides on free online tools: image editing, PDF conversion, video processing, SEO & more. No signup. No cost. Instant results. Updated daily.',
  alternates: { canonical: `${SITE}/blog` },
  openGraph: {
    title: 'QuickToolify Blog — Free Tools Guides & Tutorials',
    description: 'Expert guides on free online tools — image, PDF, video, SEO, developer tools and more. No signup, no cost.',
    type: 'website',
    url: `${SITE}/blog`,
    siteName: 'QuickToolify',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'QuickToolify Blog — Free Tools Guides' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QuickToolify Blog — Free Tools Guides & Tutorials',
    description: 'Expert guides on free online tools — image, PDF, video, SEO & more. No signup, no cost.',
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
}

export const revalidate = 3600 // Revalidate every hour

export default async function BlogPage() {
  const posts = await getAllBlogsFromSupabase()

  // JSON-LD: Blog + ItemList schema for Google to understand this is a content hub
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'QuickToolify Blog',
    description: 'Expert guides on free online tools for image editing, PDF conversion, video processing, SEO and more.',
    url: `${SITE}/blog`,
    publisher: {
      '@type': 'Organization',
      name: 'QuickToolify',
      url: SITE,
      logo: { '@type': 'ImageObject', url: OG_IMAGE },
    },
    blogPost: posts.slice(0, 10).map(p => ({
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.excerpt,
      url: `${SITE}/blog/${p.slug}`,
      datePublished: p.published_at || p.created_at,
      image: p.featured_image || OG_IMAGE,
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
    ],
  }

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Latest Free Tools Guides',
    url: `${SITE}/blog`,
    numberOfItems: posts.length,
    itemListElement: posts.slice(0, 20).map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE}/blog/${p.slug}`,
      name: p.title,
    })),
  }

  return (
    <main className="blog-list-page">
      {/* JSON-LD Schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />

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
              {posts.map((post, idx) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
                  {post.featured_image && (
                    <div className="blog-card-img">
                      <Image
                        src={post.featured_image}
                        alt={`${post.title} — QuickToolify Free Tools Guide`}
                        width={400}
                        height={220}
                        loading={idx < 6 ? 'eager' : 'lazy'}
                        className="blog-card-img-el"
                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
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
