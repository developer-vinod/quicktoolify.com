'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { AD_PLACEMENTS } from '@/lib/hilltopZones';

export default function Footer() {
  const [email, setEmail] = useState('');

  useEffect(() => {
    // Inject native banner script and ensure container exists above footer
    try {
      const id = AD_PLACEMENTS.nativeBanner.containerId;
      if (!document.getElementById(id)) {
        const wrapper = document.createElement('div');
        wrapper.id = id + '-wrapper';
        wrapper.style.width = '100%';
        wrapper.style.display = 'flex';
        wrapper.style.justifyContent = 'center';
        wrapper.style.margin = '0.8rem 0';
        const container = document.createElement('div');
        container.id = id;
        wrapper.appendChild(container);
        // Insert wrapper just before the footer element
        const footerEl = document.querySelector('.footer-main');
        if (footerEl && footerEl.parentNode) {
          footerEl.parentNode.insertBefore(wrapper, footerEl);
        }
      }

      // Inject script if not present
      if (AD_PLACEMENTS.nativeBanner && AD_PLACEMENTS.nativeBanner.script) {
        const existing = document.querySelector('script[data-native-banner]');
        if (!existing) {
          const s = document.createElement('script');
          s.src = AD_PLACEMENTS.nativeBanner.script;
          s.async = true;
          s.setAttribute('data-native-banner', '1');
          s.referrerPolicy = 'no-referrer-when-downgrade';
          document.body.appendChild(s);
        }
      }
    } catch (e) {
      // silently fail; ad scripts are best-effort
    }
  }, []);

  return (
    <>
      {/* ── CTA BANNER ── */}
      <div className="ft-cta-wrap">
        <div className="container ft-cta-inner">
          <div className="ft-cta-rocket">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <circle cx="32" cy="32" r="28" fill="rgba(124,58,237,0.12)" stroke="rgba(124,58,237,0.2)" strokeWidth="1.5"/>
              <path d="M36 14L24 34h10l-6 16 18-22H36l6-14z" fill="#7c3aed" fillOpacity="0.9"/>
              <circle cx="44" cy="18" r="3" fill="#f59e0b" opacity="0.9"/>
              <circle cx="20" cy="46" r="2" fill="#a78bfa" opacity="0.7"/>
            </svg>
          </div>
          <div className="ft-cta-text">
            <h2>Ready to <span className="ft-cta-purple">Boost Your Productivity?</span></h2>
            <p>Join 1M+ professionals who trust QuickToolify for fast, accurate &amp; free AI tools.</p>
          </div>
          <a href="/category/image-tools" className="ft-cta-btn">
            Explore All Tools Now
            <span className="ft-cta-arrow">→</span>
          </a>
        </div>
      </div>

      {/* ── MAIN FOOTER ── */}
      <footer className="footer-main">
        <div className="container">

          {/* Top grid */}
          <div className="footer-grid">

            {/* Col 1 — Brand */}
            <div className="footer-brand-col">
              <a href="/" className="footer-brand">
                <Image src="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304371/logo_jzbmgs.png" alt="QuickToolify" className="footer-logo" width={32} height={32} />
                <span className="footer-brand-name">
                  <span className="fb-quick">Quick</span><span className="fb-toolify">Toolify</span>
                </span>
              </a>
              <p className="footer-tagline">
                Your all-in-one platform for 240+ free AI-powered tools. Faster, safer, and built for everyone.
              </p>
              <ul className="footer-features">
                {[
                  { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>, text: 'AI-Powered & Accurate' },
                  { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M8 8V6a4 4 0 018 0v2"/></svg>, text: '100% Free Forever' },
                  { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>, text: 'No Account Required' },
                  { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, text: 'Instant Delete, Always Safe' },
                ].map((f, i) => (
                  <li key={i}>
                    <span className="footer-feat-ico">{f.icon}</span>
                    {f.text}
                  </li>
                ))}
              </ul>
              <div className="footer-social">
                <p className="footer-follow">Follow Us</p>
                <div className="footer-social-icons">
                  {[
                    { label: 'X', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>, href: 'https://twitter.com/quicktoolify' },
                    { label: 'Facebook', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>, href: 'https://facebook.com/quicktoolify' },
                    { label: 'Instagram', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>, href: 'https://instagram.com/quicktoolify' },
                    { label: 'YouTube', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg>, href: 'https://youtube.com/@quicktoolify' },
                    { label: 'LinkedIn', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>, href: 'https://linkedin.com/company/quicktoolify' },
                  ].map((s, i) => (
                    <a key={i} href={s.href} className="footer-social-btn" aria-label={s.label} target="_blank" rel="noopener noreferrer">{s.icon}</a>
                  ))}
                </div>
              </div>
            </div>

            {/* Col 2 — Explore */}
            <div className="footer-nav-col">
              <h4 className="footer-col-title">Explore</h4>
              <ul className="footer-links">
                {[
                  { label: 'All Tools',       href: '/category/image-tools' },
                  { label: 'AI Tools',        href: '/category/ai-writer-tools' },
                  { label: 'By Categories',   href: '/category/image-tools' },
                  { label: 'Image Tools',     href: '/category/image-tools' },
                  { label: 'PDF Tools',       href: '/category/pdf-tools' },
                  { label: 'Developer Tools', href: '/category/developer-tools' },
                ].map((l,i) => (
                  <li key={i}><a href={l.href}>› {l.label}</a></li>
                ))}
              </ul>
            </div>

            {/* Col 3 — Categories */}
            <div className="footer-nav-col">
              <h4 className="footer-col-title">Categories</h4>
              <ul className="footer-links">
                {[
                  { label: 'AI Writer Tools',  href: '/category/ai-writer-tools',  icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg> },
                  { label: 'Image Tools',      href: '/category/image-tools',      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg> },
                  { label: 'SEO Tools',        href: '/category/seo-tools',        icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg> },
                  { label: 'PDF Tools',        href: '/category/pdf-tools',        icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg> },
                  { label: 'Developer Tools',  href: '/category/developer-tools',  icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> },
                ].map((l, i) => (
                  <li key={i}>
                    <a href={l.href} className="footer-cat-link">
                      <span className="footer-cat-ico">{l.icon}</span>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 — Resources */}
            <div className="footer-nav-col">
              <h4 className="footer-col-title">Resources</h4>
              <ul className="footer-links">
                {[
                  { label: 'All Tools',         href: '/tools' },
                  { label: 'FAQs',              href: '/faq' },
                  { label: 'Sitemap',           href: '/sitemap-page' },
                  { label: 'Help Center',       href: '/contact' },
                  { label: 'Blog',              href: '/' },
                  { label: 'API Documentation', href: '/' },
                ].map((l,i) => (
                  <li key={i}><a href={l.href}>› {l.label}</a></li>
                ))}
              </ul>
            </div>

            {/* Col 5 — Company */}
            <div className="footer-nav-col">
              <h4 className="footer-col-title">Company</h4>
              <ul className="footer-links">
                {[
                  { label: 'About Us',           href: '/about' },
                  { label: 'Contact Us',         href: '/contact' },
                  { label: 'Terms of Service',   href: '/terms' },
                  { label: 'Privacy Policy',     href: '/privacy' },
                  { label: 'Cookie Policy',      href: '/cookie-policy' },
                  { label: 'Disclaimer',         href: '/disclaimer' },
                ].map((l,i) => (
                  <li key={i}><a href={l.href}>› {l.label}</a></li>
                ))}
              </ul>
            </div>

            {/* Col 6 — Privacy card */}
            <div className="footer-privacy-card">
              <div className="fpc-shield">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="rgba(99,102,241,0.12)" stroke="#4f46e5" strokeWidth="1.5"/>
                </svg>
                <div className="fpc-check">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
              </div>
              <h4>Your Privacy, Our Priority</h4>
              <p>We don't store any of your data or files. All files are instantly deleted after your use completes.</p>
              <div className="fpc-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                100% Safe &amp; Secure
              </div>
            </div>

          </div>

          {/* Stats strip */}
          <div className="footer-stats">
            {[
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>, bg: '#eef2ff', val: '1M+',  lbl: 'Happy Users' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,                bg: '#dcfce7', val: '240+', lbl: 'AI-Powered Tools' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.8"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 0"/><path d="M8 12h8M12 8v8"/></svg>, bg: '#fef3c7', val: '100%', lbl: 'Free Forever' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,                         bg: '#eef2ff', val: '10X',  lbl: 'Faster Results' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,          bg: '#fee2e2', val: '99%',  lbl: 'Satisfaction Rate' },
            ].map((s, i) => (
              <div key={i} className="footer-stat">
                <span className="footer-stat-ico" style={{ background: s.bg }}>{s.icon}</span>
                <div>
                  <strong>{s.val}</strong>
                  <span>{s.lbl}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* ── BOTTOM BAR ── */}
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">

            {/* Brand */}
            <div className="fb-brand-wrap">
              <a href="/" className="footer-brand">
                <Image src="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304371/logo_jzbmgs.png" alt="QuickToolify" className="footer-logo" width={32} height={32} />
                <span className="footer-brand-name">
                  <span className="fb-quick">Quick</span><span className="fb-toolify">Toolify</span>
                </span>
              </a>
              <p className="fb-slogan">Smart Tools. Better Results. Instantly.</p>
            </div>

            {/* Newsletter */}
            <div className="fb-newsletter">
              <p className="fb-nl-title">Stay Updated with New Tools &amp; Features</p>
              <div className="fb-nl-form">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="fb-nl-input"
                />
                <button className="fb-nl-btn" aria-label="Subscribe">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </button>
              </div>
            </div>

            {/* Email envelope illustration */}
            <div className="fb-envelope">✉️</div>

            {/* Copyright */}
            <div className="fb-copy">
              <p>Made with ❤️ for productivity</p>
              <p>© 2026 QuickToolify. All rights reserved.</p>
            </div>

          </div>
        </div>

      </footer>
    </>
  );
}
