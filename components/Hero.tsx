'use client';

import Image from 'next/image';
import HeaderBannerAd from './HeaderBannerAd';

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
                Built for Global Users
              </span>
              <span className="htb-dot" />
              <span className="htb-item">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                Files Auto Deleted
              </span>
            </div>

            <h1 className="hero-heading">
              200+ Free Online<br />
              <span className="hero-purple">AI, PDF &amp; Image</span> Tools
            </h1>

            <p className="hero-tagline">
              Fast. Smart. Private. <span className="hero-purple">Free Online Tools - No Signup, No Watermark.</span>
            </p>
            <p className="hero-sub">
              Compress images, edit PDFs, write with AI, format code, check SEO, convert files and finish daily tasks from one browser-friendly toolkit.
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
              <a href="/category/image-tools" className="btn-explore">
                Explore Free Tools
              </a>
              <a href="/category/pdf-tools" className="btn-browse">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                Browse Tool Categories
              </a>
            </div>

            <div className="hero-banner-ad">
              <HeaderBannerAd />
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

            {/* Tool cards — realistic colorful icons */}
            <div className="tool-card tc-ai-writer">
              <span className="tc-ico" style={{background:'linear-gradient(135deg,#e0e7ff,#c7d2fe)'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M12 3c-1.5 0-3 .5-4 1.5L4 8l2 2 1-1v9a1 1 0 001 1h8a1 1 0 001-1V9l1 1 2-2-4-3.5C15 3.5 13.5 3 12 3z" fill="#6366f1" opacity="0.15"/>
                  <path d="M8 12h8M8 15h5" stroke="#4f46e5" strokeWidth="1.8" strokeLinecap="round"/>
                  <path d="M15 3.5L12 2l-3 1.5V6h6V3.5z" fill="#4f46e5"/>
                  <rect x="6" y="6" width="12" height="14" rx="1.5" stroke="#4f46e5" strokeWidth="1.6" fill="none"/>
                </svg>
              </span>
              <span className="tc-lbl">AI Writer</span>
            </div>

            <div className="tool-card tc-converters">
              <span className="tc-ico" style={{background:'linear-gradient(135deg,#e0f2fe,#bae6fd)'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" fill="#0ea5e9" opacity="0.12"/>
                  <path d="M8 7h8" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round"/>
                  <path d="M14 5l2 2-2 2" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 17H8" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round"/>
                  <path d="M10 15l-2 2 2 2" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="tc-lbl">Converters</span>
            </div>

            <div className="tool-card tc-image-tools">
              <span className="tc-ico" style={{background:'linear-gradient(135deg,#dbeafe,#93c5fd)'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="3" fill="#3b82f6" opacity="0.15"/>
                  <rect x="3" y="3" width="18" height="18" rx="3" stroke="#2563eb" strokeWidth="1.6"/>
                  <circle cx="8.5" cy="8.5" r="1.8" fill="#f59e0b"/>
                  <path d="M3 16l5-5 4 4 3-3 6 6" stroke="#2563eb" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
              </span>
              <span className="tc-lbl">Image Tools</span>
            </div>

            <div className="tool-card tc-text-tools">
              <span className="tc-ico" style={{background:'linear-gradient(135deg,#f3e8ff,#d8b4fe)'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="3" fill="#a855f7" opacity="0.12"/>
                  <path d="M8 7h8" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M12 7v10" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M7 17h10" stroke="#7c3aed" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
                </svg>
              </span>
              <span className="tc-lbl">Text Tools</span>
            </div>

            <div className="tool-card tc-pdf-tools">
              <span className="tc-ico" style={{background:'linear-gradient(135deg,#fee2e2,#fca5a5)'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" fill="#ef4444" opacity="0.15"/>
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="#dc2626" strokeWidth="1.6" fill="none"/>
                  <path d="M14 2v6h6" stroke="#dc2626" strokeWidth="1.6" fill="none"/>
                  <text x="6" y="17" fontSize="5.5" fontWeight="800" fill="#dc2626" fontFamily="Arial">PDF</text>
                </svg>
              </span>
              <span className="tc-lbl">PDF Tools</span>
            </div>

            <div className="tool-card tc-seo-tools">
              <span className="tc-ico" style={{background:'linear-gradient(135deg,#dcfce7,#86efac)'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="7" fill="#22c55e" opacity="0.15"/>
                  <circle cx="11" cy="11" r="7" stroke="#16a34a" strokeWidth="1.6"/>
                  <path d="M21 21l-4-4" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round"/>
                  <path d="M8 11h6M11 8v6" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="tc-lbl">SEO Tools</span>
            </div>

            <div className="tool-card tc-dev-tools">
              <span className="tc-ico" style={{background:'linear-gradient(135deg,#e0e7ff,#a5b4fc)'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="3" width="20" height="16" rx="2" fill="#4f46e5" opacity="0.12"/>
                  <rect x="2" y="3" width="20" height="16" rx="2" stroke="#4f46e5" strokeWidth="1.5" fill="none"/>
                  <path d="M8 10l-3 3 3 3" stroke="#4f46e5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 10l3 3-3 3" stroke="#4f46e5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M13 8l-2 8" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="tc-lbl">Developer Tools</span>
            </div>

            {/* Center orb */}
            <div className="orb-wrap">
              <div className="orb-ring or-3" />
              <div className="orb-ring or-2" />
              <div className="orb-ring or-1" />
              <div className="orb-float">
                <Image src="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304371/logo_jzbmgs.png" alt="QuickToolify" className="orb-img" width={120} height={120} priority />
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


    </>
  );
}
