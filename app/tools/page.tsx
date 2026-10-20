import { Metadata } from 'next'
import Link from 'next/link'
import { categories } from '@/lib/categories'
import { LIVE_TOOL_SLUGS } from '@/lib/sitemap-urls'

const SITE = 'https://www.quicktoolify.com'

export const metadata: Metadata = {
  title: 'Online Tools Directory by Category | QuickToolify',
  description: 'Browse QuickToolify tools by category, including image, PDF, video, SEO, developer and text utilities. Open a tool page for its features and requirements.',
  alternates: { canonical: `${SITE}/tools` },
  openGraph: {
    title: 'Online Tools Directory | QuickToolify',
    description: 'Browse online tools by category and open each page for supported features and requirements.',
    type: 'website', url: `${SITE}/tools`, siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'All Free Tools' }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'All Tools', item: `${SITE}/tools` },
  ],
}

function getUniqueCats() {
  const seen = new Set<string>()
  return categories.filter(c => {
    if (seen.has(c.slug)) return false
    seen.add(c.slug)
    return true
  })
}

const liveToolSlugs = new Set(LIVE_TOOL_SLUGS)

function getLiveTools(cat: (typeof categories)[number]) {
  const seen = new Set<string>()
  return cat.tools.filter(tool => {
    if (!tool.isLive || !liveToolSlugs.has(tool.slug) || seen.has(tool.slug)) return false
    seen.add(tool.slug)
    return true
  })
}

export default function AllToolsPage() {
  const uniqueCats = getUniqueCats()
  const totalLive = liveToolSlugs.size

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <main className="all-tools-page">
        {/* Hero */}
        <section className="all-tools-hero">
          <div className="all-tools-hero-inner">
            <h1 className="all-tools-title">Browse {totalLive} Online Tools</h1>
            <p className="all-tools-subtitle">
              Explore the available tools by category. Open a tool page to check its features, processing method, and any usage requirements.
            </p>
            <div className="all-tools-badges">
              <span>Browse by category</span>
              <span>Tool details on each page</span>
            </div>
          </div>
        </section>

        {/* Category quick nav */}
        <section className="all-tools-nav-section">
          <div className="all-tools-container">
            <h2 className="all-tools-nav-title">Jump to Category</h2>
            <div className="all-tools-cat-nav">
              {uniqueCats.map(cat => (
                <a key={cat.slug} href={`#${cat.slug}`} className="all-tools-cat-chip"
                  style={{ background: cat.bg, color: cat.color }}>
                  {cat.name}
                  <span>{getLiveTools(cat).length}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Tools by category */}
        <section className="all-tools-body">
          <div className="all-tools-container">
            {uniqueCats.map((cat) => {
              const liveTools = getLiveTools(cat)
              if (liveTools.length === 0) return null
              return (
                <div key={cat.slug} id={cat.slug} className="all-tools-cat-section">
                  <div className="all-tools-cat-header">
                    <div className="all-tools-cat-icon" style={{ background: cat.bg }}>
                      <span style={{ color: cat.color, fontSize: 20, fontWeight: 800 }}>
                        {cat.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h2 className="all-tools-cat-name">{cat.name}</h2>
                      <p className="all-tools-cat-desc">{cat.desc}</p>
                    </div>
                    <Link href={`/category/${cat.slug}`} className="all-tools-cat-view-all">
                      View All →
                    </Link>
                  </div>

                  <div className="all-tools-grid">
                    {liveTools.map((tool) => (
                      <Link key={tool.slug} href={`/tools/${tool.slug}`} className="all-tools-card">
                        <div className="all-tools-card-icon" style={{ background: cat.bg }}>
                          <span style={{ color: cat.color, fontSize: 16, fontWeight: 800 }}>
                            {tool.name.charAt(0)}
                          </span>
                        </div>
                        <div className="all-tools-card-body">
                          <h3 className="all-tools-card-name">{tool.name}</h3>
                          <p className="all-tools-card-desc">{tool.desc}</p>
                        </div>
                        {tool.badge && (
                          <span className={`all-tools-badge ${tool.badge === 'LIVE' ? 'badge-live' : 'badge-new'}`}>
                            {tool.badge}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </main>
    </>
  )
}
