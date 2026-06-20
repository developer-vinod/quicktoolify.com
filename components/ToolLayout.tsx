import Link from 'next/link'
import { categories } from '@/lib/categories'
import ToolTrustBar from '@/components/ToolTrustBar'
import StickySkyscraper from '@/components/StickySkyscraper'
import SidebarFixedAd from '@/components/SidebarFixedAd'

interface ToolLayoutProps {
  children: React.ReactNode
  /** slug of the active category, e.g. "pdf-tools" */
  activeCategorySlug?: string
}

// Deduplicate categories by slug (categories.ts has some duplicates)
const uniqueCategories = categories.filter(
  (cat, idx, arr) => arr.findIndex(c => c.slug === cat.slug) === idx && cat.tools.length > 0
)

// Only show categories where every tool is live
const fullyLiveCategories = uniqueCategories.filter(cat => cat.tools.every(t => t.isLive))

// Count tools per category (use total count so sidebar stays in sync)
function totalCount(cat: typeof categories[0]) {
  return cat.tools.length
}

// Count only live tools per category
function liveCount(cat: typeof categories[0]) {
  return cat.tools.filter(t => t.isLive).length
}

// Icon map per category slug
const catIcons: Record<string, React.ReactNode> = {
  'ai-writer-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
    </svg>
  ),
  'image-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
      <path d="M21 15l-5-5L5 21"/>
    </svg>
  ),
  'seo-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
    </svg>
  ),
  'pdf-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
      <path d="M14 2v6h6"/>
    </svg>
  ),
  'developer-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  'text-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 6h16M4 12h16M4 18h7"/>
    </svg>
  ),
  'converter-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/>
    </svg>
  ),
  'video-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>
    </svg>
  ),
  'audio-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
    </svg>
  ),
  'color-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="13.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="10.5" r="2.5"/>
      <circle cx="8.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="12.5" r="2.5"/>
      <path d="M12 22a7 7 0 007-7c0-2.38-1.19-4.47-3-5.74V4a2 2 0 10-4 0v5.26C10.19 10.53 9 12.62 9 15a7 7 0 007 7z"/>
    </svg>
  ),
  'web-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
    </svg>
  ),
  'excel-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
      <path d="M14 2v6h6"/><path d="M8 13h2l2 4 2-4h2"/>
    </svg>
  ),
  'random-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/>
      <polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/>
      <line x1="4" y1="4" x2="9" y2="9"/>
    </svg>
  ),
  'date-time-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  ),
  'file-tools': (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>
    </svg>
  ),
}

export default function ToolLayout({ children, activeCategorySlug }: ToolLayoutProps) {
  return (
    <div className="tool-page-wrapper">
      {/* Sticky 160×600 skyscraper — right side, only on wide screens */}
      <StickySkyscraper />
      <div className="container tool-page-container">

        {/* ── LEFT SIDEBAR ── */}
        <aside className="tool-sidebar">

          {/* Fixed 300x250 Ad — above category list */}
          <SidebarFixedAd />

          {/* Category list */}
          <div className="sidebar-section">
            <div className="sidebar-title-row">
              <h3 className="sidebar-title">All Categories</h3>
              <span className="sidebar-note">Only fully live categories shown</span>
            </div>
            <ul className="sidebar-cat-list">
              {fullyLiveCategories.map((cat) => {
                const isActive = cat.slug === activeCategorySlug
                const total = totalCount(cat)
                const live = liveCount(cat)
                return (
                  <li key={cat.slug}>
                    <Link
                      href={`/category/${cat.slug}`}
                      className={`sidebar-cat-item ${isActive ? 'sidebar-cat-active' : ''}`}
                      style={isActive ? { borderLeftColor: cat.color, color: cat.color } : {}}
                    >
                      <span
                        className="sidebar-cat-ico"
                        style={{ background: cat.bg, color: cat.color }}
                      >
                        {catIcons[cat.slug] ?? (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="3" width="7" height="7" rx="1"/>
                            <rect x="14" y="3" width="7" height="7" rx="1"/>
                            <rect x="3" y="14" width="7" height="7" rx="1"/>
                            <rect x="14" y="14" width="7" height="7" rx="1"/>
                          </svg>
                        )}
                      </span>
                      <span className="sidebar-cat-name">{cat.name}</span>
                      {live > 0 ? (
                        <span className="sidebar-cat-count">{total} · {live} live</span>
                      ) : total > 0 ? (
                        <span className="sidebar-cat-count">{total} · 0 live</span>
                      ) : (
                        <span className="sidebar-cat-soon">Soon</span>
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Why QuickToolify — free features card */}
          <div className="sidebar-free-card">
            <div className="sfc-header">
              <div className="sfc-icon-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9 12 11 14 15 10" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <p className="sfc-eyebrow">100% Free · Always</p>
                <h4 className="sfc-title">Why QuickToolify?</h4>
              </div>
            </div>
            <ul className="sfc-list">
              <li>
                <span className="sfc-dot sfc-dot-green"/>
                <span>Free forever — no hidden fees</span>
              </li>
              <li>
                <span className="sfc-dot sfc-dot-purple"/>
                <span>AI-powered for best results</span>
              </li>
              <li>
                <span className="sfc-dot sfc-dot-blue"/>
                <span>No account or signup needed</span>
              </li>
              <li>
                <span className="sfc-dot sfc-dot-red"/>
                <span>Files deleted instantly after use</span>
              </li>
              <li>
                <span className="sfc-dot sfc-dot-yellow"/>
                <span>Works on all devices</span>
              </li>
            </ul>
            <a href="/" className="sfc-btn">Explore All Free Tools →</a>
          </div>

          {/* Donate Card — Support to keep tools free */}
          <div className="sidebar-donate-card">
            <div className="sdc-header">
              <span className="sdc-heart">❤️</span>
              <div>
                <p className="sdc-eyebrow">Support QuickToolify</p>
                <h4 className="sdc-title">Keep All Tools Free Forever</h4>
              </div>
            </div>
            <p className="sdc-desc">
              Donate any amount to help us build more premium AI tools — 100% free for everyone.
            </p>
            <div className="sdc-qr-wrap">
              <img
                src="/payment-scanner.jpeg"
                alt="UPI QR Code — Scan to donate via GPay, PhonePe, Paytm, Navi"
                className="sdc-qr-img"
                width={160}
                height={160}
                loading="lazy"
              />
            </div>
            <div className="sdc-upi-row">
              <span className="sdc-upi-label">UPI ID</span>
              <code className="sdc-upi-id">8291455297@nyes</code>
            </div>
            <div className="sdc-apps">
              <span title="Google Pay">GPay</span>
              <span title="PhonePe">PhonePe</span>
              <span title="Paytm">Paytm</span>
              <span title="Navi">Navi</span>
            </div>
          </div>

        </aside>

        {/* ── MAIN CONTENT ── */}
        <main className="tool-main">
          {/* Global trust bar — auto-shown on every tool page */}
          <ToolTrustBar />
          {children}
        </main>

      </div>
    </div>
  )
}
