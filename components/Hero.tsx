'use client';

export default function Hero() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">

          {/* ── LEFT ── */}
          <div className="hero-copy">

            {/* Top badge row */}
            <div className="hero-top-badges">
              <span className="htb-item">
                <span className="flag-emoji">🇮🇳</span> Made in India
              </span>
              <span className="htb-dot" />
              <span className="htb-item">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                Trusted by 1M+ Users
              </span>
              <span className="htb-dot" />
              <span className="htb-item">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                Files Auto Deleted
              </span>
            </div>

            <h1 className="hero-heading">
              150+ Free<br />
              <span className="hero-purple">AI-Powered</span> Tools
            </h1>

            <p className="hero-tagline">
              Fast. Smart. Private. <span className="hero-purple">100% Free Forever.</span>
            </p>
            <p className="hero-sub">
              All the tools you need in one place. No sign up. No limits.<br />
              Professional results in seconds, from any device.
            </p>

            {/* 4 feature pills */}
            <div className="feat-pills">
              <div className="feat-pill">
                <span className="fp-ico fp-yellow">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                </span>
                <div><strong>AI Powered</strong><span>Smart &amp; Accurate</span></div>
              </div>
              <div className="feat-pill">
                <span className="fp-ico fp-green">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                </span>
                <div><strong>100% Private</strong><span>Your data is safe</span></div>
              </div>
              <div className="feat-pill">
                <span className="fp-ico fp-orange">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2.2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
                </span>
                <div><strong>No Data Stored</strong><span>Instantly deleted</span></div>
              </div>
              <div className="feat-pill">
                <span className="fp-ico fp-blue">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2.2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                </span>
                <div><strong>No Account</strong><span>Just open &amp; use</span></div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="hero-actions">
              <a href="#tools" className="btn-explore">
                Explore All Tools →
              </a>
              <a href="#categories" className="btn-browse">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                Browse Categories
              </a>
            </div>

            {/* Trust row */}
            <div className="hero-trust">
              <div className="avatar-strip">
                {[11,12,13,14,15,16,17].map(i => (
                  <img key={i} className="avatar-img" src={`https://i.pravatar.cc/32?img=${i}`} alt="user" />
                ))}
              </div>
              <div className="trust-info">
                <span className="trust-text">Loved by users worldwide</span>
                <div className="trust-stars-row">
                  {[1,2,3,4].map(i=><span key={i} className="star-full">★</span>)}
                  <span className="star-half">★</span>
                  <span className="trust-score">4.9/5</span>
                </div>
              </div>
            </div>

          </div>

          {/* ── RIGHT VISUAL ── */}
          <div className="hero-visual">

            {/* Soft lavender background glow */}
            <div className="vis-glow" />

            {/* Scattered sparkle dots */}
            <span className="dot d1" /><span className="dot d2" /><span className="dot d3" />
            <span className="dot d4" /><span className="dot d5" /><span className="dot d6" />
            <span className="dot d7" /><span className="dot d8" /><span className="dot d9" />

            {/* Orbit ellipse rings (SVG) */}
            <svg className="orbit-svg" viewBox="0 0 560 520" fill="none">
              <ellipse cx="280" cy="240" rx="230" ry="90" stroke="rgba(139,92,246,0.25)" strokeWidth="1.2"/>
              <ellipse cx="280" cy="240" rx="185" ry="145" stroke="rgba(99,102,241,0.2)" strokeWidth="1" transform="rotate(-25 280 240)"/>
              <ellipse cx="280" cy="240" rx="250" ry="70" stroke="rgba(236,72,153,0.18)" strokeWidth="1" transform="rotate(15 280 240)"/>
            </svg>

            {/* Travelling dots on orbits */}
            <div className="travel-dot td-1" />
            <div className="travel-dot td-2" />
            <div className="travel-dot td-3" />
            <div className="travel-dot td-4" />

            {/* Tool cards */}
            <div className="tool-card tc-ai-writer">
              <span className="tc-ico tc-blue">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
              </span>
              <span className="tc-lbl">AI Writer</span>
            </div>

            <div className="tool-card tc-converters">
              <span className="tc-ico tc-indigo">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>
              </span>
              <span className="tc-lbl">Converters</span>
            </div>

            <div className="tool-card tc-image-tools">
              <span className="tc-ico tc-blue">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
              </span>
              <span className="tc-lbl">Image Tools</span>
            </div>

            <div className="tool-card tc-text-tools">
              <span className="tc-ico tc-purple">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.8"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>
              </span>
              <span className="tc-lbl">Text Tools</span>
            </div>

            <div className="tool-card tc-pdf-tools">
              <span className="tc-ico tc-red">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h4"/></svg>
              </span>
              <span className="tc-lbl">PDF Tools</span>
            </div>

            <div className="tool-card tc-seo-tools">
              <span className="tc-ico tc-green">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.8"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              </span>
              <span className="tc-lbl">SEO Tools</span>
            </div>

            <div className="tool-card tc-dev-tools">
              <span className="tc-ico tc-indigo">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              </span>
              <span className="tc-lbl">Developer Tools</span>
            </div>

            {/* Center orb */}
            <div className="orb-wrap">
              <div className="orb-ring or-3" />
              <div className="orb-ring or-2" />
              <div className="orb-ring or-1" />
              <div className="orb-float">
                <img src="/logo/logo-icon-with background.png" alt="QuickToolify" className="orb-img" />
              </div>
            </div>

            {/* Pedestal */}
            <div className="ped-wrap">
              <div className="ped-t1" />
              <div className="ped-t2" />
              <div className="ped-glow" />
            </div>

          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="stats-bar">
        <div className="container stats-inner">
          {[
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>, val: '12M+', lbl: 'Files Processed' },
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>, val: '150+', lbl: 'Powerful Tools' },
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, val: '99.9%', lbl: 'Success Rate' },
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>, val: '4.2 sec', lbl: 'Avg. Processing Time' },
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>, val: '1M+', lbl: 'Happy Users' },
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/></svg>, val: '24/7', lbl: 'Support Available' },
          ].map((s, i) => (
            <div key={i} className="stat-item">
              <span className="stat-ico">{s.icon}</span>
              <div className="stat-text">
                <strong>{s.val}</strong>
                <span>{s.lbl}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
