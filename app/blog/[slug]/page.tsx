import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getBlogBySlug, getAllBlogSlugs } from '@/lib/blog-supabase'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkHtml from 'remark-html'
import { categories as toolCategories } from '@/lib/categories'
import { LIVE_TOOL_SLUGS } from '@/lib/sitemap-urls'
import { LIVE_TOOL_COUNT } from '@/lib/homepage-content'

const SITE = 'https://www.quicktoolify.com'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs()
  return slugs.map(slug => ({ slug }))
}

// Revalidate blog pages every 1 hour (ISR) instead of force-dynamic on every visit
export const revalidate = 3600

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogBySlug(params.slug)
  if (!post) return { title: 'Not Found' }
  const url = `${SITE}/blog/${post.slug}`
  const img = post.featured_image || `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`
  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.seo_title || post.title,
      description: post.seo_description || post.excerpt,
      type: 'article', url,
      publishedTime: post.published_at,
      tags: post.tags,
      images: [{ url: img, width: 1200, height: 630, alt: post.title }],
      siteName: 'QuickToolify',
    },
    twitter: { card: 'summary_large_image', title: post.seo_title || post.title, description: post.seo_description || post.excerpt, images: [img] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getBlogBySlug(params.slug)
  if (!post) notFound()

  // Process markdown → HTML
  // remarkHtml with sanitize:false allows Pexels <img> tags from markdown content
  const processed = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { sanitize: false })
    .process(post.content)
  // The page title is the sole H1; demote any headings embedded in stored markdown.
  const html = processed.toString()
    .replace(/<h1(?=[\s>])/gi, '<h2')
    .replace(/<\/h1\s*>/gi, '</h2>')
  const postUrl = `${SITE}/blog/${post.slug}`
  const img = post.featured_image || `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`
  const safeTitle = (post.title || '').replace(/[^\x20-\x7E]/g, '').slice(0, 80)

  // Extract FAQ entries from content for schema
  const faqRegex = /\*\*Q:\s*(.+?)\*\*\s*\nA:\s*([\s\S]+?)(?=\n\n\*\*Q:|\n\n###|$)/g
  const faqs: { question: string; answer: string }[] = []
  let m
  while ((m = faqRegex.exec(post.content)) !== null) {
    faqs.push({ question: m[1].trim(), answer: m[2].replace(/<[^>]*>/g, '').trim() })
  }

  const wordCount = post.content ? post.content.trim().split(/\s+/).length : 0

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    image: {
      '@type': 'ImageObject',
      url: img,
      width: 1200,
      height: 630,
    },
    datePublished: post.published_at || post.created_at,
    dateModified: post.published_at || post.created_at,
    // Use Person for better E-E-A-T signals + Organization as fallback
    author: { '@type': 'Organization', name: 'QuickToolify', url: `${SITE}/about` },
    publisher: {
      '@type': 'Organization',
      name: 'QuickToolify',
      url: SITE,
      logo: { '@type': 'ImageObject', url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 200, height: 60 },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
    keywords: (post.tags || []).join(', '),
    articleSection: post.category || 'Tools Guide',
    wordCount,
    // Speakable schema — helps with Google Assistant / AIO voice answers
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.blog-post-title', '.blog-post-summary'],
    },
    inLanguage: 'en-US',
    isAccessibleForFree: true,
    // E-E-A-T: show this content is about a specific topic/tool
    about: { '@type': 'Thing', name: post.category || 'Online tools and guides' },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
      { '@type': 'ListItem', position: 3, name: post.category || 'Guide', item: `${SITE}/blog` },
      { '@type': 'ListItem', position: 4, name: post.title, item: postUrl },
    ],
  }

  const faqSchema = faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  } : null

  const popularTools = [
    { name: 'Image Compressor', slug: 'image-compressor' },
    { name: 'Background Remover', slug: 'image-background-remover' },
    { name: 'PDF to Word', slug: 'pdf-to-word-converter' },
    { name: 'AI Image Generator', slug: 'ai-image-generator' },
    { name: 'QR Code Generator', slug: 'qr-code-generator-free' },
    { name: 'Grammar Checker', slug: 'grammar-checker' },
    { name: 'MP3 Cutter', slug: 'mp3-cutter' },
    { name: 'JSON Formatter', slug: 'json-formatter' },
  ].filter(tool => LIVE_TOOL_SLUGS.includes(tool.slug))

  const uniqueCategories = toolCategories.filter((category, index, list) =>
    list.findIndex(item => item.slug === category.slug) === index
  )

  return (
    <div className="blog-post-page">
      {/* JSON-LD Schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      {/* Header */}
      <header className="blog-post-header">
        <div className="blog-post-header-inner">
          <Link href="/" className="blog-post-logo">
            <div className="blog-post-logo-icon">Q</div>
            <div>
              <span className="blog-post-logo-name">QuickToolify</span>
              <span className="blog-post-logo-sub">Online tools for everyday tasks</span>
            </div>
          </Link>
          <div className="blog-post-header-nav">
            <Link href="/tools" className="blog-post-nav-link">All Tools</Link>
            <Link href="/blog" className="blog-post-nav-link">← Blog</Link>
          </div>
        </div>
      </header>

      <main className="blog-post-main">
        {/* Breadcrumb */}
        <nav className="blog-post-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">›</span>
          <Link href="/blog">Blog</Link>
          <span aria-hidden="true">›</span>
          <span>{post.category || 'Guide'}</span>
        </nav>

        <div className="blog-post-layout">

          {/* ── Main Article Column ── */}
          <div className="blog-post-content-col">
            <div className="blog-post-meta-row">
              <span className="blog-post-cat">{post.category || 'Tools Guide'}</span>
              <span className="blog-post-time">⏱ {post.reading_time}</span>
              {post.published_at && (
                <span className="blog-post-date">
                  📅 {new Date(post.published_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              )}
            </div>

            <h1 className="blog-post-title">{post.title}</h1>

            {/* Author */}
            <div className="blog-post-author">
              <div className="blog-post-author-avatar">Q</div>
              <div>
                <p className="blog-post-author-name">QuickToolify Team</p>
                <p className="blog-post-author-role">Free Tools Experts · Made in India 🇮🇳</p>
              </div>
            </div>

            {/* Excerpt highlight */}
            <div className="blog-post-summary">
              <span className="blog-post-summary-icon">📌</span>
              <p>{post.excerpt}</p>
            </div>

            {/* Featured image */}
            {post.featured_image && (
              <div className="blog-post-img-wrap">
                <Image
                  src={img}
                  alt={`${post.title} - QuickToolify Free Tool`}
                  className="blog-post-img"
                  loading="eager"
                  width={800} height={400}
                  sizes="(max-width: 768px) 100vw, 800px"
                />
              </div>
            )}

            {/* Tags */}
            {(post.tags || []).length > 0 && (
              <div className="blog-post-tags">
                {post.tags.map(t => (
                  <span key={t} className="blog-post-tag">#{t}</span>
                ))}
              </div>
            )}

            {/* Article */}
            <article
              className="blog-post-article prose prose-lg max-w-none prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-ul:my-4 prose-li:my-1.5 prose-table:w-full"
              dangerouslySetInnerHTML={{ __html: html }}
            />

            <aside className="blog-post-trust" aria-label="Tool usage information">
              <h2>Before using a tool</h2>
              <p>Features, limits, file handling and output rights vary by tool and provider. Review its page and the Privacy Policy before submitting sensitive data.</p>
            </aside>

            {/* CTA banner */}
            <div className="blog-post-cta">
              <h3>🛠️ Browse QuickToolify Tools</h3>
              <p>{LIVE_TOOL_COUNT} listed tool pages for common file, image, text, code and web tasks. Requirements vary by tool.</p>
              <div className="blog-post-cta-btns">
                <Link href="/tools" className="blog-post-cta-primary">Browse All Tools →</Link>
                <Link href="/" className="blog-post-cta-secondary">QuickToolify Home</Link>
              </div>
            </div>

            {/* Share */}
            <div className="blog-post-share">
              <h3>📤 Share this article</h3>
              <div className="blog-post-share-btns">
                <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(safeTitle)}&url=${encodeURIComponent(postUrl)}`} target="_blank" rel="noopener noreferrer" className="share-btn share-twitter">𝕏 Twitter</a>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`} target="_blank" rel="noopener noreferrer" className="share-btn share-facebook">Facebook</a>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`} target="_blank" rel="noopener noreferrer" className="share-btn share-linkedin">LinkedIn</a>
                <a href={`https://wa.me/?text=${encodeURIComponent(safeTitle + ' - ' + postUrl)}`} target="_blank" rel="noopener noreferrer" className="share-btn share-whatsapp">WhatsApp</a>
              </div>
            </div>
          </div>

          {/* ── Sidebar ── */}
          <aside className="blog-post-sidebar">
            <div className="blog-sidebar-sticky">

              {/* Try tools CTA */}
              <div className="blog-sidebar-cta">
                <div className="blog-sidebar-cta-icon">⚡</div>
                <h3>Try Free Tools Now</h3>
                <p>{LIVE_TOOL_COUNT} listed tool pages</p>
                <Link href="/tools" className="blog-sidebar-cta-btn">Browse All Tools →</Link>
              </div>

              {/* Popular tools */}
              <div className="blog-sidebar-widget">
                <h3 className="blog-sidebar-widget-title">🔥 Popular Tools</h3>
                <div className="blog-sidebar-tools-list">
                  {popularTools.map(t => (
                    <Link key={t.slug} href={`/tools/${t.slug}`} className="blog-sidebar-tool-link">
                      <span>{t.name}</span>
                      <span className="blog-sidebar-tool-arrow">→</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Tool categories */}
              <div className="blog-sidebar-widget">
                <h3 className="blog-sidebar-widget-title">📂 Tool Categories</h3>
                <div className="blog-sidebar-cats-list">
                  {uniqueCategories.map(cat => (
                    <Link key={cat.slug} href={`/category/${cat.slug}`} className="blog-sidebar-cat-link">
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* More articles */}
              <div className="blog-sidebar-widget">
                <h3 className="blog-sidebar-widget-title">📝 More Articles</h3>
                <Link href="/blog" className="blog-sidebar-cta-btn" style={{ display: 'block', textAlign: 'center' }}>View All Articles →</Link>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="blog-post-footer">
        <div className="blog-post-footer-inner">
          <div className="blog-post-footer-links">
            <Link href="/">Home</Link>
            <Link href="/tools">All Tools</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
          <p className="blog-post-footer-tagline">
            🇮🇳 Made in India with ❤️ for the world · <strong>QuickToolify</strong> — 240+ Free Online Tools · No Signup · No Cost · No Watermark
          </p>
          <p className="blog-post-footer-copy">© 2026 QuickToolify. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
