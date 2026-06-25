import { Metadata } from 'next'
import Link from 'next/link'
import { categories } from '@/lib/categories'

const SITE = 'https://www.quicktoolify.com'

export const metadata: Metadata = {
  title: 'Sitemap — All 240+ Free Tools | QuickToolify',
  description: 'Complete sitemap of QuickToolify. Browse all 240+ free online tools organized by category. Find the exact tool you need instantly.',
  alternates: { canonical: `${SITE}/sitemap-page` },
  openGraph: {
    title: 'Sitemap — All 240+ Free Tools | QuickToolify',
    description: 'Browse all 240+ free tools organized by category.',
    type: 'website', url: `${SITE}/sitemap-page`, siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'QuickToolify Sitemap' }],
  },
  robots: { index: true, follow: true },
}

const staticPages = [
  { name: 'Homepage', url: '/', desc: '240+ free AI-powered tools' },
  { name: 'About Us', url: '/about', desc: 'Our story, founder, and mission' },
  { name: 'Contact', url: '/contact', desc: 'Get help or give feedback' },
  { name: 'FAQ', url: '/faq', desc: 'Frequently asked questions' },
  { name: 'Privacy Policy', url: '/privacy', desc: 'How we handle your data' },
  { name: 'Terms of Service', url: '/terms', desc: 'Rules for using QuickToolify' },
  { name: 'Cookie Policy', url: '/cookie-policy', desc: 'Cookies we use and why' },
  { name: 'Disclaimer', url: '/disclaimer', desc: 'AI and tool output disclaimers' },
]

// Get unique categories and their live tools
function getUniqueCats() {
  const seen = new Set<string>()
  return categories.filter(c => {
    if (seen.has(c.slug)) return false
    seen.add(c.slug)
    return true
  })
}

export default function SitemapPage() {
  const uniqueCats = getUniqueCats()
  const totalLive = uniqueCats.reduce((acc, cat) => acc + cat.tools.filter(t => t.isLive).length, 0)

  return (
    <main className="sitemap-page">
      {/* Hero */}
      <section className="sitemap-hero">
        <div className="sitemap-hero-inner">
          <h1 className="sitemap-title">Sitemap</h1>
          <p className="sitemap-subtitle">
            Every page on QuickToolify — organized and easy to navigate.
          </p>
          <div className="sitemap-stats">
            <span>🛠️ {totalLive} Live Tools</span>
            <span>🗂️ {uniqueCats.length} Categories</span>
            <span>📄 {staticPages.length} Static Pages</span>
          </div>
        </div>
      </section>

      <div className="sitemap-container">

        {/* Static pages */}
        <section className="sitemap-section">
          <h2 className="sitemap-section-title">📄 Main Pages</h2>
          <div className="sitemap-static-grid">
            {staticPages.map((p, i) => (
              <Link key={i} href={p.url} className="sitemap-static-card">
                <span className="sitemap-static-name">{p.name}</span>
                <span className="sitemap-static-desc">{p.desc}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Categories + tools */}
        {uniqueCats.map((cat) => {
          const liveTools = cat.tools.filter(t => t.isLive)
          if (liveTools.length === 0) return null
          return (
            <section key={cat.slug} className="sitemap-section">
              <h2 className="sitemap-section-title">
                <Link href={`/category/${cat.slug}`} className="sitemap-cat-link">
                  {cat.name}
                  <span className="sitemap-cat-count">{liveTools.length} tools →</span>
                </Link>
              </h2>
              <div className="sitemap-tools-grid">
                {liveTools.map((tool) => (
                  <Link key={tool.slug} href={`/tools/${tool.slug}`} className="sitemap-tool-link">
                    {tool.name}
                  </Link>
                ))}
              </div>
            </section>
          )
        })}

      </div>
    </main>
  )
}
