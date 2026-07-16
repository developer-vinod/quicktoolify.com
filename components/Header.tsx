'use client';
import { useState, useRef, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { categories } from '../lib/categories';

// ── Below-header ad bar — 728x90 leaderboard ────────────────────────────────
function BelowHeaderAd() {
  useEffect(() => {
    if (document.getElementById('below-header-ad-loaded')) return;
    const marker = document.createElement('span');
    marker.id = 'below-header-ad-loaded';
    document.body.appendChild(marker);

    // Desktop 728x90
    const opts728 = document.createElement('script');
    opts728.text = `atOptions={'key':'4f22110b23539aa8545bdc4af62dbe47','format':'iframe','height':90,'width':728,'params':{}};`;
    const src728 = document.createElement('script');
    src728.src = 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js';
    src728.async = true;
    src728.referrerPolicy = 'no-referrer-when-downgrade';
    const d = document.getElementById('below-header-ad-desktop');
    if (d) { d.appendChild(opts728); d.appendChild(src728); }
  }, []);

  return (
    <div style={{ width: '100%', background: '#f8f9fa', display: 'flex', justifyContent: 'center', padding: '4px 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
      <div id="below-header-ad-desktop" style={{ width: '728px', maxWidth: '100%', minHeight: '90px' }} />
    </div>
  );
}
// ────────────────────────────────────────────────────────────────────────────

// Pick top categories for mega menu
const megaCategories = [
  { slug: 'image-tools',     name: 'Image Tools',      icon: '🖼️',  color: '#3b82f6', bg: '#dbeafe' },
  { slug: 'pdf-tools',       name: 'PDF Tools',         icon: '📄',  color: '#8b5cf6', bg: '#ede9fe' },
  { slug: 'developer-tools', name: 'Developer Tools',   icon: '⚙️',  color: '#4f46e5', bg: '#e0e7ff' },
  { slug: 'seo-tools',       name: 'SEO Tools',         icon: '📈',  color: '#ec4899', bg: '#fce7f3' },
  { slug: 'text-tools',      name: 'Text Tools',        icon: '✏️',  color: '#10b981', bg: '#d1fae5' },
  { slug: 'converter-tools', name: 'Converter Tools',   icon: '🔄',  color: '#7c3aed', bg: '#f5f3ff' },
  { slug: 'ai-writer-tools', name: 'AI Writer Tools',   icon: '🤖',  color: '#ef4444', bg: '#fee2e2' },
  { slug: 'color-tools',     name: 'Color Tools',       icon: '🎨',  color: '#f59e0b', bg: '#fef3c7' },
];

const aiTools = [
  { slug: 'ai-image-generator', name: 'AI Image Generator', icon: '✨', desc: 'Text to image with FLUX AI', badge: 'NEW' },
  { slug: 'ai-art-generator',   name: 'AI Art Generator',   icon: '🎨', desc: '12 artistic styles',         badge: 'NEW' },
  { slug: 'ai-photo-enhancer',  name: 'AI Photo Enhancer',  icon: '🔆', desc: 'Sharpen & upscale 2x',       badge: 'NEW' },
  { slug: 'ai-image-upscaler',  name: 'AI Image Upscaler',  icon: '⬆️', desc: 'Upscale 4x with AI',         badge: '' },
];

export default function Header() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [catOpen, setCatOpen]       = useState(false);
  const [aiOpen, setAiOpen]         = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const catRef = useRef<HTMLDivElement>(null);
  const aiRef  = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (catRef.current && !catRef.current.contains(e.target as Node)) setCatOpen(false);
      if (aiRef.current  && !aiRef.current.contains(e.target as Node))  setAiOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const query = search.trim();
    if (!query) return;
    router.push(`/search?q=${encodeURIComponent(query)}`);
    setSearch('');
    setCatOpen(false);
    setAiOpen(false);
    setMobileOpen(false);
  }

  // Get total tool count for a category
  function getCount(slug: string) {
    const cat = categories.find(c => c.slug === slug);
    return cat ? cat.tools.length : 0;
  }

  // Get live tool count for a category
  function getLiveCount(slug: string) {
    const cat = categories.find(c => c.slug === slug);
    return cat ? cat.tools.filter(t => t.isLive).length : 0;
  }

  // Total tools across all categories
  const totalTools = categories.reduce((s, c) => s + c.tools.length, 0);
  const liveTotal = categories.reduce((s, c) => s + c.tools.filter(t => t.isLive).length, 0);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">

          {/* ── Logo ── */}
          <Link href="/" className="brand">
            <Image src="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304371/logo_jzbmgs.png" alt="QuickToolify" className="brand-logo-img" width={36} height={36} priority />
            <span className="brand-name">
              <span className="brand-quick">Quick</span><span className="brand-toolify">Toolify</span>
            </span>
          </Link>

          {/* ── Nav ── */}
          <nav className="nav-links" role="navigation" aria-label="Main navigation">

            {/* Home */}
            <Link href="/" className="nav-item nav-active">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              Home
            </Link>

            {/* Categories Mega Dropdown */}
            <div className="nav-dropdown-wrap" ref={catRef}>
              <button
                className={`nav-item nav-dropdown-btn${catOpen ? ' nav-item-open' : ''}`}
                onClick={() => { setCatOpen(v => !v); setAiOpen(false); }}
                aria-expanded={catOpen}
                aria-haspopup="true"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                Categories
                <svg className={`nav-chevron${catOpen ? ' nav-chevron-up' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
              </button>

              {catOpen && (
                <div className="nav-mega-dropdown" role="menu">
                  <div className="mega-header">
                    <span className="mega-title">Browse All Categories</span>
                    <Link href="/#categories" className="mega-see-all" onClick={() => setCatOpen(false)}>
                      View all {totalTools}+ tools ({liveTotal} live) →
                    </Link>
                  </div>
                  <div className="mega-grid">
                    {megaCategories.map(cat => (
                      <Link
                        key={cat.slug}
                        href={`/category/${cat.slug}`}
                        className="mega-cat-item"
                        onClick={() => setCatOpen(false)}
                        role="menuitem"
                      >
                        <span className="mega-cat-icon" style={{ background: cat.bg, color: cat.color }}>
                          {cat.icon}
                        </span>
                        <span className="mega-cat-info">
                          <span className="mega-cat-name">{cat.name}</span>
                          <span className="mega-cat-count">{getCount(cat.slug)} tools · {getLiveCount(cat.slug)} live</span>
                        </span>
                        <svg className="mega-cat-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
                      </Link>
                    ))}
                  </div>
                  <div className="mega-footer">
                    <Link href="/#categories" className="mega-footer-cta" onClick={() => setCatOpen(false)}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                      All Categories
                    </Link>
                    <span className="mega-footer-divider" />
                    <span className="mega-footer-badge">240+ Free Tools · No Signup · Instant Results</span>
                  </div>
                </div>
              )}
            </div>

            {/* AI Tools Dropdown */}
            <div className="nav-dropdown-wrap" ref={aiRef}>
              <button
                className={`nav-item nav-ai nav-dropdown-btn${aiOpen ? ' nav-item-open' : ''}`}
                onClick={() => { setAiOpen(v => !v); setCatOpen(false); }}
                aria-expanded={aiOpen}
                aria-haspopup="true"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 2a10 10 0 100 20A10 10 0 0012 2z"/><path d="M12 8v4l3 3"/></svg>
                AI Tools
                <span className="nav-new-badge">NEW</span>
                <svg className={`nav-chevron${aiOpen ? ' nav-chevron-up' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
              </button>

              {aiOpen && (
                <div className="nav-ai-dropdown" role="menu">
                  <div className="ai-drop-header">
                    <span className="ai-drop-sparkle">✨</span>
                    <span className="ai-drop-title">AI-Powered Tools</span>
                  </div>
                  <div className="ai-drop-list">
                    {aiTools.map(tool => (
                      <Link
                        key={tool.slug}
                        href={`/tools/${tool.slug}`}
                        className="ai-drop-item"
                        onClick={() => setAiOpen(false)}
                        role="menuitem"
                      >
                        <span className="ai-drop-icon">{tool.icon}</span>
                        <span className="ai-drop-info">
                          <span className="ai-drop-name">{tool.name}</span>
                          <span className="ai-drop-desc">{tool.desc}</span>
                        </span>
                        {tool.badge && <span className="nav-new-badge">{tool.badge}</span>}
                      </Link>
                    ))}
                  </div>
                  <div className="ai-drop-footer">
                    <Link href="/category/image-tools" className="ai-drop-footer-link" onClick={() => setAiOpen(false)}>
                      View all AI tools →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* About */}
            <Link href="/about" className="nav-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
              About
            </Link>

            {/* Blog */}
            <Link href="/blog" className="nav-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
              Blog
            </Link>
          </nav>

          {/* ── Actions ── */}
          <div className="header-actions">
            <form className="search-wrap" onSubmit={handleSearchSubmit} role="search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2.2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              <input
                className="search-input"
                type="search"
                placeholder="Search tools or topics..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                aria-label="Search tools or topics"
              />
              <button type="submit" className="search-submit" aria-label="Submit search">Search</button>
            </form>
            <Link href="/category/image-tools" className="btn-nav-link">Image Tools</Link>
            <Link href="/tools/ai-image-generator" className="btn-nav-link btn-nav-pill">AI Tools</Link>
            <Link href="/category/seo-tools" className="btn-nav-link">SEO Tools</Link>
            <Link href="/category/pdf-tools" className="btn-nav-link">PDF Tools</Link>
            <span className="btn-free-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              100% Free Forever
            </span>
            <Link href="/#categories" className="btn-explore-header">
              Explore All Tools →
            </Link>

            {/* Mobile burger */}
            <button
              className="nav-mobile-burger"
              onClick={() => setMobileOpen(v => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        {mobileOpen && (
          <div className="nav-mobile-menu" role="dialog" aria-label="Mobile navigation">
            <Link href="/"                    className="nav-mobile-item" onClick={() => setMobileOpen(false)}>🏠 Home</Link>
            <Link href="/#categories"         className="nav-mobile-item" onClick={() => setMobileOpen(false)}>📂 All Categories</Link>
            <Link href="/tools/ai-image-generator" className="nav-mobile-item" onClick={() => setMobileOpen(false)}>✨ AI Image Generator <span className="nav-new-badge">NEW</span></Link>
            <Link href="/tools/ai-art-generator"   className="nav-mobile-item" onClick={() => setMobileOpen(false)}>🎨 AI Art Generator <span className="nav-new-badge">NEW</span></Link>
            <Link href="/tools/ai-photo-enhancer"  className="nav-mobile-item" onClick={() => setMobileOpen(false)}>🔆 AI Photo Enhancer <span className="nav-new-badge">NEW</span></Link>
            <div className="nav-mobile-divider" />
            {megaCategories.slice(0,4).map(cat => (
              <Link key={cat.slug} href={`/category/${cat.slug}`} className="nav-mobile-item" onClick={() => setMobileOpen(false)}>
                {cat.icon} {cat.name}
              </Link>
            ))}
            <Link href="/about" className="nav-mobile-item" onClick={() => setMobileOpen(false)}>👤 About</Link>
            <Link href="/blog" className="nav-mobile-item" onClick={() => setMobileOpen(false)}>📝 Blog</Link>
          </div>
        )}
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="nav-mobile-overlay" onClick={() => setMobileOpen(false)} aria-hidden="true" />
      )}

      {/* ── Below-Header Ad Bar — 728x90 leaderboard, every page ── */}
      <BelowHeaderAd />
    </>
  );
}
