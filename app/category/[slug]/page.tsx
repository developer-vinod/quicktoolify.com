import { categories, getCategoryBySlug } from '../../../lib/categories';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) return {};
  return {
    title: `${cat.name} — QuickToolify`,
    description: `${cat.desc} Free, fast & AI-powered. No signup required.`,
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) notFound();

  const liveTools = cat.tools.filter((t) => t.isLive);
  const comingTools = cat.tools.filter((t) => !t.isLive);

  return (
    <>
      <Header />
      <main className="cat-page-main">

        {/* ── HERO BANNER ── */}
        <section className="cp-hero" style={{ '--cat-color': cat.color, '--cat-bg': cat.bg } as React.CSSProperties}>
          <div className="container cp-hero-inner">
            <div className="cp-breadcrumb">
              <a href="/">Home</a>
              <span>›</span>
              <a href="/#categories">Categories</a>
              <span>›</span>
              <span style={{ color: cat.color }}>{cat.name}</span>
            </div>

            <div className="cp-hero-badge" style={{ background: cat.bg, color: cat.color }}>
              {cat.count} Tools Available
            </div>

            <h1 className="cp-hero-title">
              <span style={{ color: cat.color }}>{cat.name}</span>
            </h1>
            <p className="cp-hero-desc">{cat.desc}</p>

            <div className="cp-hero-pills">
              <span className="cp-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                100% Free
              </span>
              <span className="cp-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                No Sign Up
              </span>
              <span className="cp-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                Instant Results
              </span>
              <span className="cp-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>
                No Data Stored
              </span>
            </div>
          </div>
        </section>

        {/* ── LIVE TOOLS ── */}
        {liveTools.length > 0 && (
          <section className="cp-tools-section">
            <div className="container">
              <div className="cp-section-label" style={{ color: cat.color }}>
                <span className="cp-live-dot" />
                Live Tools
              </div>
              <div className="cp-tools-grid">
                {liveTools.map((tool) => (
                  <a key={tool.slug} href={`/tools/${tool.slug}`} className="cp-tool-card cp-tool-live" style={{ '--tc': cat.color, '--tb': cat.bg } as React.CSSProperties}>
                    <div className="cp-tool-top">
                      <span className="cp-live-badge">● LIVE</span>
                    </div>
                    <h3 className="cp-tool-name">{tool.name}</h3>
                    <p className="cp-tool-desc">{tool.desc}</p>
                    <span className="cp-tool-use" style={{ color: cat.color }}>
                      Use Now →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── COMING SOON TOOLS ── */}
        {comingTools.length > 0 && (
          <section className="cp-tools-section cp-coming-section">
            <div className="container">
              <div className="cp-section-label" style={{ color: '#94a3b8' }}>
                🔧 Coming Soon
              </div>
              <div className="cp-tools-grid">
                {comingTools.map((tool) => (
                  <div key={tool.slug} className="cp-tool-card cp-tool-coming">
                    <div className="cp-tool-top">
                      <span className="cp-coming-badge">Coming Soon</span>
                    </div>
                    <h3 className="cp-tool-name cp-tool-name-muted">{tool.name}</h3>
                    <p className="cp-tool-desc">{tool.desc}</p>
                    <span className="cp-tool-notify">🔔 Notify Me</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── ALL CATEGORIES ── */}
        <section className="cp-other-cats">
          <div className="container">
            <h2 className="cp-other-title">Explore Other Categories</h2>
            <div className="cp-other-grid">
              {categories
                .filter((c) => c.slug !== cat.slug)
                .map((c) => (
                  <a key={c.slug} href={`/category/${c.slug}`} className="cp-other-card" style={{ '--oc': c.color, '--ob': c.bg } as React.CSSProperties}>
                    <span className="cp-other-count" style={{ color: c.color }}>{c.count}</span>
                    <span className="cp-other-name">{c.name}</span>
                  </a>
                ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
