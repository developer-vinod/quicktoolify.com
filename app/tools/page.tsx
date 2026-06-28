import { Metadata } from 'next'
import Link from 'next/link'
import { categories } from '@/lib/categories'
import { NativeBanner } from '@/components/AdSlots'

const SITE = 'https://www.quicktoolify.com'

export const metadata: Metadata = {
  title: 'All 240+ Free Online Tools — Browse by Category | QuickToolify',
  description: 'Browse all 240+ free online tools on QuickToolify. Image tools, PDF tools, video tools, SEO tools, developer tools, calculators and more. No signup, 100% free.',
  alternates: { canonical: `${SITE}/tools` },
  openGraph: {
    title: 'All 240+ Free Online Tools — QuickToolify',
    description: 'Browse 240+ free online tools by category. No signup, no cost, instant results.',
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

export default function AllToolsPage() {
  const uniqueCats = getUniqueCats()
  const totalLive = uniqueCats.reduce((acc, cat) => acc + cat.tools.filter(t => t.isLive).length, 0)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <main className="all-tools-page">
        {/* Hero */}
        <section className="all-tools-hero">
          <div className="all-tools-hero-inner">
            <h1 className="all-tools-title">All {totalLive}+ Free Online Tools</h1>
            <p className="all-tools-subtitle">
              Browse every tool we offer, organized by category.<br />
              No signup. No cost. No watermark. Instant results.
            </p>
            <div className="all-tools-badges">
              <span>✅ 100% Free</span>
              <span>✅ No Signup</span>
              <span>✅ No Watermark</span>
              <span>✅ Browser-Based</span>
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
                  <span>{cat.tools.filter(t => t.isLive).length}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Tools by category */}
        <section className="all-tools-body">
          <div className="all-tools-container">
            {uniqueCats.map((cat) => {
              const liveTools = cat.tools.filter(t => t.isLive)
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
