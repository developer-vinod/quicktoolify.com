import { Metadata } from 'next'
import { categories, getCategoryBySlug } from '../../../lib/categories'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import SidebarFixedAd from '@/components/SidebarFixedAd'

const SITE = 'https://quicktoolify.com'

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

  const liveCount  = cat.tools.filter(t => t.isLive).length
  const totalCount = cat.tools.length
  const url        = `${SITE}/category/${cat.slug}`

  return {
    title: `${cat.name}   –   ${liveCount > 0 ? `${liveCount} Free Tools` : 'Free Online Tools'} | QuickToolify`,
    description: `${cat.desc} ${liveCount > 0 ? `${liveCount} live tools available.` : ''} 100% free, no signup, instant results.`,
    keywords: `${cat.name.toLowerCase()}, free ${cat.name.toLowerCase()} online, ${cat.tools.slice(0, 5).map(t => t.name.toLowerCase()).join(', ')}`,
    openGraph: {
      title: `${cat.name}   –   Free Online Tools | QuickToolify`,
      description: `${cat.desc} All ${totalCount > 0 ? totalCount : ''} tools free, no signup, instant results.`,
      url,
      siteName: 'QuickToolify',
      type: 'website',
      locale: 'en_US',
      images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${cat.name}   –   Free Online Tools | QuickToolify`,
      description: `${cat.desc} Free, no signup.`,
      images: [`${SITE}/logo/quicktoolify-logo.png`],
    },
    alternates: { canonical: url },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  }
}

/* ─── Page component ────────────────────────────────── */
export default function CategoryPage({ params }: { params: { slug: string } }) {
  const cat = getCategoryBySlug(params.slug)
  if (!cat) notFound()

  const liveTools   = cat.tools.filter(t => t.isLive)
  const comingTools = cat.tools.filter(t => !t.isLive)
  const url         = `${SITE}/category/${cat.slug}`

  /* ── Schema.org ── */
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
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

        {/* ── FIXED 300x250 AD   –   below hero, above tools ── */}
        <div className="cp-sidebar-ad-wrap">
          <SidebarFixedAd />
        </div>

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
                {liveTools.map((tool) => (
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
                      Use Now
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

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

        {/* ── WHY USE THIS CATEGORY ── */}
        <section className="cp-why-section">
          <div className="container">
            <h2 className="cp-why-title">Why Use QuickToolify <span style={{ color: cat.color }}>{cat.name}</span>?</h2>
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

        {/* ── BOTTOM CTA ── */}
        <section className="cp-cta-section">
          <div className="container">
            <div className="cp-cta-inner">
              <div className="cp-cta-text">
                <h2>Explore All 211+ Free AI-Powered Tools</h2>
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
