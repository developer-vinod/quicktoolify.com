import { Metadata } from 'next'
import { categories, getCategoryBySlug } from '../../../lib/categories'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { SmartNativeBanner } from '@/components/SmartAdSlots'
import CategoryFeatures from '@/components/CategoryFeatures'
import CategoryComparison from '@/components/CategoryComparison'
import CategoryFAQ from '@/components/CategoryFAQ'
import CategoryTestimonials from '@/components/CategoryTestimonials'
import CategoryGuide from '@/components/CategoryGuide'
import CategoryRelatedClusters from '@/components/CategoryRelatedClusters'
import BookmarkButton from '@/components/BookmarkButton'
import { existsSync } from 'fs'
import { join } from 'path'

const SITE = 'https://www.quicktoolify.com'

function hasToolPage(slug: string) {
  return existsSync(join(process.cwd(), 'app', 'tools', slug, 'page.tsx'))
}

/* ─── Anchor Text Generator for SEO ────────────────────────────────── */
/**
 * Generate descriptive anchor text for tool cards based on tool name and category
 * Examples: "Compress Images Free", "Convert PDF to Excel", "Generate AI Art"
 */
function generateAnchorText(toolName: string, categoryName: string): string {
  // Remove common suffixes from tool name for cleaner anchor text
  let cleanName = toolName
    .replace(/\s+(Free|Online|Tool|Generator|Converter|Checker|Analyzer|Writer|Editor)\s*$/i, '')
    .trim()

  // Add inline CTA verb based on tool patterns
  if (cleanName.toLowerCase().includes('convert') || cleanName.toLowerCase().includes('to')) {
    return `Convert with ${cleanName} (Free)`
  }
  if (cleanName.toLowerCase().includes('generator')) {
    return `Generate with ${cleanName} (Free)`
  }
  if (cleanName.toLowerCase().includes('compress') || cleanName.toLowerCase().includes('resize')) {
    return `${cleanName} Online (Free)`
  }
  if (cleanName.toLowerCase().includes('checker') || cleanName.toLowerCase().includes('analyzer')) {
    return `Check with ${cleanName} (Free)`
  }
  if (cleanName.toLowerCase().includes('remover')) {
    return `Remove with ${cleanName} (Free)`
  }
  if (cleanName.toLowerCase().includes('extractor') || cleanName.toLowerCase().includes('extract')) {
    return `Extract with ${cleanName} (Free)`
  }

  // Default: "Use [Tool Name] Free"
  return `${cleanName} Online (Free)`
}

/* ─── FAQ Data for all categories ─────────────────────────────────── */
const getFAQData = (categoryName: string) => [
  {
    question: `What makes QuickToolify ${categoryName} tools 100% free?`,
    answer: `We believe powerful tools should be accessible to everyone. Our ${categoryName} tools are funded through non-intrusive advertising and don't require any user data. No subscriptions, no hidden fees, ever.`,
  },
  {
    question: `Is my data safe and private when using these tools?`,
    answer: `Yes, absolutely. All ${categoryName} operations run directly in your browser. No files are uploaded to our servers, no data is stored, and nothing is logged. Your privacy is our priority.`,
  },
  {
    question: `Do I need to create an account to use the tools?`,
    answer: `No account needed at all. Just visit the tool, use it, and download your results. All features are available without any sign-up or registration.`,
  },
  {
    question: `Can I use these tools for commercial projects?`,
    answer: `Yes, absolutely. You can use any of our ${categoryName} tools for personal, educational, and commercial purposes without any restrictions or attribution required.`,
  },
  {
    question: `What file formats and sizes are supported?`,
    answer: `Supported formats vary by tool. Most ${categoryName} tools support common formats (JPG, PNG, PDF, etc.). For specific details, check the individual tool page. File size limits are typically generous (up to 100MB).`,
  },
  {
    question: `How fast are the results?`,
    answer: `Most operations complete within seconds. Since processing happens in your browser without server uploads, you get instant results without waiting for server processing or queues.`,
  },
  {
    question: `Can I batch process multiple files?`,
    answer: `Many of our ${categoryName} tools support batch processing. This allows you to process multiple files at once, saving you significant time if you have bulk tasks.`,
  },
  {
    question: `Do these tools work offline?`,
    answer: `Most ${categoryName} tools work entirely in your browser, so they function even offline once the page is loaded. Some advanced features may require internet connectivity.`,
  },
]

/* ─── Testimonials Data ─────────────────────────────────── */
const getTestimonials = () => [
  {
    name: 'Sarah Johnson',
    role: 'Graphic Designer',
    quote: 'Finally, powerful tools without the premium price tag. QuickToolify has become my go-to for quick edits and conversions.',
    rating: 5,
    avatar: '👩‍🎨',
  },
  {
    name: 'Mike Chen',
    role: 'Business Owner',
    quote: 'Incredible productivity gains. The batch processing feature alone has saved me hours of work every week.',
    rating: 5,
    avatar: '👨‍💼',
  },
  {
    name: 'Emma Rodriguez',
    role: 'Content Creator',
    quote: 'No watermarks, no limits, completely free. This is exactly what creators need.',
    rating: 5,
    avatar: '👩‍🦰',
  },
]

/* ─── Guide Steps ─────────────────────────────────── */
const getGuideSteps = (categoryName: string) => [
  {
    number: 1,
    title: 'Upload or Paste',
    description: `Open your file or paste your content. Most ${categoryName} tools accept drag-and-drop, file upload, or text input.`,
    icon: '📤',
  },
  {
    number: 2,
    title: 'Fine-tune Settings',
    description: `Adjust quality, format, or processing options. Each tool has intuitive controls with real-time preview.`,
    icon: '⚙️',
  },
  {
    number: 3,
    title: 'Get Results Instantly',
    description: 'Processing happens instantly in your browser. No waiting, no queues, no unnecessary delays.',
    icon: '⚡',
  },
]

/* ─── Static params ─────────────────────────────────── */
export async function generateStaticParams() {
  // Deduplicate slugs (categories.ts has some duplicates)
  const seen = new Set<string>()
  return categories
    .filter(c => { if (seen.has(c.slug)) return false; seen.add(c.slug); return true })
    .map(c => ({ slug: c.slug }))
}

/* ─── Dynamic metadata ──────────────────────────────── */
export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const cat = getCategoryBySlug(params.slug)
  if (!cat) return {}

  const liveCount  = cat.tools.filter(t => t.isLive && hasToolPage(t.slug)).length
  const totalCount = cat.tools.length
  const url        = `${SITE}/category/${cat.slug}`
  
  // HIGHLY OPTIMIZED SEO keywords
  const keywords = [
    `${cat.name.toLowerCase()}`,
    `free ${cat.name.toLowerCase()} online`,
    `best ${cat.name.toLowerCase()} tools`,
    `online ${cat.name.toLowerCase()} tool`,
    `${cat.name.toLowerCase()} without signup`,
    `${cat.name.toLowerCase()} no watermark`,
    `100% free ${cat.name.toLowerCase()} tools`,
    `${cat.name.toLowerCase()} for free`,
    cat.tools.slice(0, 10).map(t => t.name.toLowerCase()).join(', '),
    `${cat.name.toLowerCase()} online free`,
    `quicktoolify ${cat.name.toLowerCase()}`
  ].join(', ')

  // HIGH CTR meta description with emojis and benefits
  const description = `✅ QuickToolify: ${liveCount}+ FREE ${cat.name} Tools! ${cat.desc} No signup, no watermark, 100% private, instant results. Works on all devices.`

  return {
    title: `${cat.name} - ${liveCount}+ Free Online Tools | QuickToolify - No Signup`,
    description,
    keywords,
    openGraph: {
      title: `${cat.name} - ${liveCount}+ Free Online Tools | QuickToolify`,
      description: `${liveCount}+ FREE ${cat.name} Tools! ${cat.desc} No signup, no watermark, 100% private, instant results.`,
      url,
      siteName: 'QuickToolify',
      type: 'website',
      locale: 'en_US',
      images: [
        { 
          url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, 
          width: 1200, 
          height: 630,
          alt: `${cat.name} - Free Online Tools at QuickToolify`
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${cat.name} - ${liveCount}+ Free Online Tools | QuickToolify`,
      description: `${liveCount}+ FREE ${cat.name} Tools! No signup, no watermark, instant results.`,
      images: [`https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`],
    },
    alternates: { canonical: url },
    robots: { 
      index: true, 
      follow: true, 
      googleBot: { 
        index: true, 
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      } 
    },
  }
}

/* ─── Page component ────────────────────────────────── */
export default function CategoryPage({ params }: { params: { slug: string } }) {
  const cat = getCategoryBySlug(params.slug)
  if (!cat) notFound()

  const liveTools   = cat.tools.filter(t => t.isLive && hasToolPage(t.slug))
  const comingTools = cat.tools.filter(t => !t.isLive || !hasToolPage(t.slug))
  const url         = `${SITE}/category/${cat.slug}`

  /* ── Schema.org ── */
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'QuickToolify Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: cat.name, item: url },
    ],
  }

  const collectionSchema = liveTools.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${cat.name}   –   Free Online Tools`,
    description: cat.desc,
    url,
    numberOfItems: liveTools.length,
    itemListElement: liveTools.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      description: t.desc,
      url: `${SITE}/tools/${t.slug}`,
    })),
  } : null

  /* ── Other categories (deduplicated) ── */
  const seen = new Set<string>()
  const otherCats = categories.filter(c => {
    if (c.slug === cat.slug || seen.has(c.slug)) return false
    seen.add(c.slug)
    return true
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {collectionSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      )}

      <main className="cat-page-main">

        {/* ── HERO BANNER ── */}
        <section
          className="cp-hero"
          style={{ '--cat-color': cat.color, '--cat-bg': cat.bg } as React.CSSProperties}
        >
          <div className="container cp-hero-inner">

            {/* Breadcrumb */}
            <nav className="cp-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">›</span>
              <Link href="/#categories">Categories</Link>
              <span aria-hidden="true">›</span>
              <span style={{ color: cat.color }}>{cat.name}</span>
            </nav>

            {/* Badge */}
            <div className="cp-hero-badge" style={{ background: cat.bg, color: cat.color }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z"/>
                <path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
                <path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z"/>
                <path d="M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z"/>
                <path d="M14 14.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5z"/>
                <path d="M15.5 19H14v1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/>
                <path d="M10 9.5C10 8.67 9.33 8 8.5 8h-5C2.67 8 2 8.67 2 9.5S2.67 11 3.5 11h5c.83 0 1.5-.67 1.5-1.5z"/>
                <path d="M8.5 5H10V3.5C10 2.67 9.33 2 8.5 2S7 2.67 7 3.5 7.67 5 8.5 5z"/>
              </svg>
              {liveTools.length > 0 ? `${liveTools.length} Live Tools` : `${cat.count} Tools`}
            </div>

            <h1 className="cp-hero-title">
              <span style={{ color: cat.color }}>{cat.name}</span>
            </h1>
            <p className="cp-hero-desc">{cat.desc}</p>
            
            {/* Bookmark Button */}
            <div style={{ marginTop: '1.5rem' }}>
              <BookmarkButton title={cat.name} url={url} />
            </div>

            {/* Trust pills */}
            <div className="cp-hero-pills" role="list" aria-label="Features">
              {[
                { icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, label: '100% Free' },
                { icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>, label: 'No Sign Up' },
                { icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>, label: 'Instant Results' },
                { icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>, label: 'No Data Stored' },
              ].map((p, i) => (
                <span key={i} className="cp-pill" role="listitem">
                  {p.icon}
                  {p.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── NATIVE BANNER (HERO) – below hero section ── */}
        <SmartNativeBanner label="cat-hero" />

        {/* ── LIVE TOOLS ── */}
        {liveTools.length > 0 && (
          <section className="cp-tools-section">
            <div className="container">
              <div className="cp-section-header">
                <div className="cp-section-label" style={{ color: cat.color }}>
                  <span className="cp-live-dot" aria-hidden="true" />
                  Live Tools   –   Ready to Use
                </div>
                <span className="cp-tools-count">{liveTools.length} tools available</span>
              </div>

              <div className="cp-tools-grid">
                {liveTools.map((tool, i) => (
                  <>
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      className="cp-tool-card cp-tool-live"
                      style={{ '--tc': cat.color, '--tb': cat.bg } as React.CSSProperties}
                      aria-label={`${tool.name}   –   ${tool.desc}`}
                    >
                      <div className="cp-tool-top">
                        <span className="cp-live-badge" aria-label="Live">● LIVE</span>
                      </div>
                      <h2 className="cp-tool-name">{tool.name}</h2>
                      <p className="cp-tool-desc">{tool.desc}</p>
                      <span className="cp-tool-use" style={{ color: cat.color }}>
                        {generateAnchorText(tool.name, cat.name)}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </span>
                    </Link>
                    {/* Insert Native Banner after every 4 tools (high engagement spot!) */}
                    {(i + 1) % 4 === 0 && i !== liveTools.length - 1 && (
                      <div style={{ gridColumn: '1 / -1', width: '100%', marginTop: '1rem', marginBottom: '1rem' }}>
                        <SmartNativeBanner label={`cat-tools-after-${i + 1}`} />
                      </div>
                    )}
                  </>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── NATIVE BANNER – after live tools section ── */}
        <SmartNativeBanner label="cat-after-live-tools" />

        {/* ── COMING SOON TOOLS ── */}
        {comingTools.length > 0 && (
          <section className="cp-tools-section cp-coming-section">
            <div className="container">
              <div className="cp-section-header">
                <div className="cp-section-label" style={{ color: '#94a3b8' }}>
                  🔧 Coming Soon
                </div>
                <span className="cp-tools-count" style={{ color: '#94a3b8' }}>{comingTools.length} tools in development</span>
              </div>

              <div className="cp-tools-grid">
                {comingTools.map((tool) => (
                  <div
                    key={tool.slug}
                    className="cp-tool-card cp-tool-coming"
                    aria-label={`${tool.name}   –   Coming Soon`}
                  >
                    <div className="cp-tool-top">
                      <span className="cp-coming-badge">Coming Soon</span>
                    </div>
                    <h2 className="cp-tool-name cp-tool-name-muted">{tool.name}</h2>
                    <p className="cp-tool-desc">{tool.desc}</p>
                    <span className="cp-tool-notify" aria-label="Get notified when available">
                      🔔 Notify Me
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── NATIVE BANNER – after coming soon section ── */}
        <SmartNativeBanner label="cat-after-coming-soon" />

        {/* ── FEATURE HIGHLIGHTS (NEW) ── */}
        <CategoryFeatures categoryColor={cat.color} />

        {/* ── NATIVE BANNER – after features section ── */}
        <SmartNativeBanner label="cat-after-features" />

        {/* ── COMPARISON TABLE (NEW) ── */}
        <CategoryComparison categoryName={cat.name} categoryColor={cat.color} />

        {/* ── NATIVE BANNER – after comparison table ── */}
        <SmartNativeBanner label="cat-after-comparison" />

        {/* ── HOW-TO GUIDE (NEW) ── */}
        <CategoryGuide 
          categoryName={cat.name} 
          steps={getGuideSteps(cat.name)} 
          categoryColor={cat.color} 
        />

        {/* ── NATIVE BANNER – after how-to guide ── */}
        <SmartNativeBanner label="cat-after-guide" />

        {/* ── TESTIMONIALS/REVIEWS (NEW) ── */}
        <CategoryTestimonials testimonials={getTestimonials()} categoryColor={cat.color} />

        {/* ── NATIVE BANNER – after testimonials ── */}
        <SmartNativeBanner label="cat-after-testimonials" />

        {/* ── FAQ SECTION (NEW) ── */}
        <CategoryFAQ 
          categoryName={cat.name} 
          faqs={getFAQData(cat.name)} 
          categoryColor={cat.color} 
        />

        {/* ── NATIVE BANNER – after FAQ ── */}
        <SmartNativeBanner label="cat-after-faq" />

        {/* ── WHY USE THIS CATEGORY (LEGACY - OPTIONAL) ── */}
        <section className="cp-why-section">
          <div className="container">
            <h2 className="cp-why-title">Why Choose QuickToolify <span style={{ color: cat.color }}>{cat.name}</span>?</h2>
            <div className="cp-why-grid">
              {[
                { icon: '🔒', bg: '#dcfce7', title: '100% Private & Secure', desc: 'All tools run in your browser. Your files never get uploaded to any server.' },
                { icon: '⚡', bg: '#dbeafe', title: 'Lightning Fast Results', desc: 'Get instant results in seconds   –   no waiting, no queues, no delays.' },
                { icon: '🆓', bg: '#fef3c7', title: 'Truly Free   -   No Limits', desc: 'No monthly limits, no subscription, no watermarks. Free forever.' },
                { icon: '📱', bg: '#ede9fe', title: 'Works on Any Device', desc: 'Desktop, tablet or mobile   –   all tools work in any modern browser.' },
              ].map((item, i) => (
                <div key={i} className="cp-why-card">
                  <div className="cp-why-icon" style={{ background: item.bg }}>{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── NATIVE BANNER – after why section ── */}
        <SmartNativeBanner label="cat-after-why" />

        {/* ── RELATED CATEGORY CLUSTERS (SEO INTERNAL LINKING) ── */}
        <CategoryRelatedClusters 
          categorySlug={cat.slug}
          categoryName={cat.name}
          categoryColor={cat.color}
        />

        {/* ── NATIVE BANNER – after related clusters ── */}
        <SmartNativeBanner label="cat-after-clusters" />

        {/* ── OTHER CATEGORIES ── */}
        <section className="cp-other-cats">
          <div className="container">
            <h2 className="cp-other-title">Explore Other Tool Categories</h2>
            <div className="cp-other-grid">
              {otherCats.map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  className="cp-other-card"
                  style={{ '--oc': c.color, '--ob': c.bg } as React.CSSProperties}
                  aria-label={`${c.name}   –   ${c.count} tools`}
                >
                  <span className="cp-other-count" style={{ color: c.color }}>{c.count}</span>
                  <span className="cp-other-name">{c.name}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c.color} strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── NATIVE BANNER – after other categories ── */}
        <SmartNativeBanner label="cat-after-other-cats" />

        {/* ── BOTTOM CTA ── */}
        <section className="cp-cta-section">
          <div className="container">
            <div className="cp-cta-inner">
              <div className="cp-cta-text">
                <h2>Explore All 240+ Free AI-Powered Tools</h2>
                <p>Image tools, PDF tools, SEO tools, developer tools and more. No account, no hidden charges.</p>
              </div>
              <Link href="/" className="cp-cta-btn">
                Explore All Tools
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </div>
        </section>

      </main>
    </>
  )
}
