'use client';

export default function Hero() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">

          {/* ── LEFT COPY ── */}
          <div className="hero-copy">
            <div className="hero-badge-row">
              <span className="hero-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2.2"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg>
                150+ Tools
              </span>
              <span className="hero-badge-divider" />
              <span className="hero-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2.2"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M8 8V6a4 4 0 018 0v2"/><path d="M12 13v3"/></svg>
                100% Free
              </span>
              <span className="hero-badge-divider" />
              <span className="hero-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2.2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                No Account Required
              </span>
            </div>

            <h1 className="hero-heading">
              150+ Free Online<br />
              <span className="hero-heading-purple">AI-Powered</span> Tools
            </h1>
            <div className="hero-heading-underline" />

            <p className="hero-sub-bold">Faster. Smarter. Safer. 100% Free.</p>
            <p className="hero-sub">
              All tools are AI-powered to deliver faster, safer, and more accurate results.<br />
              No sign up. No hidden charges. Just instant solutions.
            </p>

            <div className="feature-pills">
              <div className="feature-pill">
                <span className="fp-icon fp-icon-yellow">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                </span>
                <div><strong>AI-Powered</strong><span>Smart &amp; Precise</span></div>
              </div>
              <div className="feature-pill">
                <span className="fp-icon fp-icon-blue">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </span>
                <div><strong>Faster Results</strong><span>Save Your Time</span></div>
              </div>
              <div className="feature-pill">
                <span className="fp-icon fp-icon-green">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </span>
                <div><strong>100% Safe</strong><span>Secure &amp; Private</span></div>
              </div>
              <div className="feature-pill">
                <span className="fp-icon fp-icon-orange">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
                </span>
                <div><strong>No Data Stored</strong><span>Instant Delete</span></div>
              </div>
              <div className="feature-pill">
                <span className="fp-icon fp-icon-teal">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
                </span>
                <div><strong>Totally Free</strong><span>No Hidden Cost</span></div>
              </div>
              <div className="feature-pill">
                <span className="fp-icon fp-icon-purple">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                </span>
                <div><strong>No Account</strong><span>Just Open &amp; Use</span></div>
              </div>
            </div>

            <div className="hero-actions">
              <a href="#tools" className="btn-explore">
                Explore All Tools
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="#popular" className="btn-popular">
                Popular Tools
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
              </a>
            </div>

            <div className="hero-trust">
              <div className="avatar-strip">
                {[1,2,3,4,5].map(i => (
                  <img key={i} className="avatar-img" src={`https://i.pravatar.cc/32?img=${i}`} alt="user" />
                ))}
              </div>
              <span className="trust-divider">|</span>
              <span className="trust-text">Trusted by 1M+ users worldwide</span>
              <span className="trust-divider">|</span>
              <span className="trust-stars">
                <span className="star-filled">★</span><span className="star-filled">★</span>
                <span className="star-filled">★</span><span className="star-filled">★</span>
                <span className="star-half">★</span>
              </span>
              <span className="trust-rating">4.9/5</span>
            </div>
          </div>

          {/* ── RIGHT VISUAL ── */}
          <div className="hero-visual">

            {/* Ambient background glow */}
            <div className="vis-glow-bg" />

            {/* Particle dots */}
            <span className="particle p1" /><span className="particle p2" />
            <span className="particle p3" /><span className="particle p4" />
            <span className="particle p5" /><span className="particle p6" />

            {/* Floating tool badges */}
            <div className="vbadge vb-ai-writer">
              <span className="vb-icon vb-icon-blue">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
              </span>
              AI Writer
            </div>
            <div className="vbadge vb-converters">
              <span className="vb-icon vb-icon-indigo">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>
              </span>
              Converters
            </div>
            <div className="vbadge vb-image-tools">
              <span className="vb-icon vb-icon-blue">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
              </span>
              Image Tools
            </div>
            <div className="vbadge vb-text-tools">
              <span className="vb-icon vb-icon-indigo">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>
              </span>
              Text Tools
            </div>
            <div className="vbadge vb-pdf-tools">
              <span className="vb-icon vb-icon-blue">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h4"/></svg>
              </span>
              PDF Tools
            </div>
            <div className="vbadge vb-dev-tools">
              <span className="vb-icon vb-icon-indigo">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              </span>
              Developer Tools
            </div>
            <div className="vbadge vb-seo-tools">
              <span className="vb-icon vb-icon-blue">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              </span>
              SEO Tools
            </div>

            {/* ── 3D ORB SCENE ── */}
            <div className="orb-scene">
              {/* Outer pulse rings */}
              <div className="pulse-ring pulse-ring-1" />
              <div className="pulse-ring pulse-ring-2" />
              <div className="pulse-ring pulse-ring-3" />

              {/* Spinning orbit rings */}
              <div className="orbit-ring orbit-ring-1" />
              <div className="orbit-ring orbit-ring-2" />

              {/* The logo orb — floats up/down */}
              <div className="orb-float-wrap">
                <div className="orb-shadow-ground" />
                <img
                  src="/logo/logo-icon-with background.png"
                  alt="QuickToolify"
                  className="orb-logo-img"
                />
              </div>

              {/* Pedestal */}
              <div className="pedestal">
                <div className="pedestal-t1" />
                <div className="pedestal-t2" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <div className="trust-bar">
        <div className="container trust-bar-inner">
          <div className="trust-bar-item">
            <span className="tb-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </span>
            <div><strong>We Don't Store</strong><span>Your Data or Files</span></div>
          </div>
          <div className="trust-bar-divider" />
          <div className="trust-bar-item">
            <span className="tb-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
            </span>
            <div><strong>Instant Delete</strong><span>After Use Complete</span></div>
          </div>
          <div className="trust-bar-divider" />
          <div className="trust-bar-item">
            <span className="tb-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </span>
            <div><strong>AI-Powered Tools</strong><span>Faster, Safer, Accurate</span></div>
          </div>
          <div className="trust-bar-divider" />
          <div className="trust-bar-item">
            <span className="tb-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M8 8V6a4 4 0 018 0v2"/><path d="M12 13v3"/></svg>
            </span>
            <div><strong>100% Free Forever</strong><span>No Charges, Ever</span></div>
          </div>
        </div>
      </div>
    </>
  );
}
