'use client';
import { useState } from 'react';
import Image from 'next/image';
import { SmartNativeBanner } from './SmartAdSlots';

const categories = [
  { name: 'AI Writer Tools',    sub: 'Write, rewrite & generate content with AI.',          count: '15+', color: '#ef4444', bg: '#fee2e2', slug: 'ai-writer-tools',    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.8"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg> },
  { name: 'Image Tools',        sub: 'Edit, convert & enhance images instantly.',           count: '20+', color: '#3b82f6', bg: '#dbeafe', slug: 'image-tools',         icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg> },
  { name: 'SEO Tools',          sub: 'Optimize, analyze & rank higher on search.',         count: '15+', color: '#ec4899', bg: '#fce7f3', slug: 'seo-tools',           icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="1.8"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg> },
  { name: 'PDF Tools',          sub: 'Convert, edit & manage PDFs with ease.',              count: '18+', color: '#8b5cf6', bg: '#ede9fe', slug: 'pdf-tools',           icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h4"/></svg> },
  { name: 'Developer Tools',    sub: 'Code, format, convert & debug like a pro.',          count: '20+', color: '#4f46e5', bg: '#e0e7ff', slug: 'developer-tools',     icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> },
  { name: 'Text Tools',         sub: 'Modify, analyze & improve your text.',               count: '12+', color: '#10b981', bg: '#d1fae5', slug: 'text-tools',          icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="1.8"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg> },
  { name: 'Converter Tools',    sub: 'Convert files, units & formats instantly.',          count: '15+', color: '#7c3aed', bg: '#f5f3ff', slug: 'converter-tools',     icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.8"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg> },
  { name: 'Video Tools',        sub: 'Edit, convert & optimize videos easily.',            count: '10+', color: '#06b6d4', bg: '#cffafe', slug: 'video-tools',         icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.8"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg> },
  { name: 'Audio Tools',        sub: 'Convert, edit & enhance audio files.',               count: '10+', color: '#ec4899', bg: '#fce7f3', slug: 'audio-tools',         icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="1.8"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg> },
  { name: 'Unit Converter',     sub: 'Convert between 1000+ units instantly.',             count: '10+', color: '#6366f1', bg: '#e0e7ff', slug: 'unit-converter',      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.8"><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/></svg> },
  { name: 'Excel Tools',        sub: 'Simplify Excel tasks & boost productivity.',         count: '10+', color: '#16a34a', bg: '#dcfce7', slug: 'excel-tools',         icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg> },
  { name: 'Color Tools',        sub: 'Pick, convert & create perfect colors.',             count: '10+', color: '#f59e0b', bg: '#fef3c7', slug: 'color-tools',         icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 010 20"/><path d="M2 12h20"/></svg> },
  { name: 'Random Tools',       sub: 'Generate, decide & get random results.',             count: '8+',  color: '#10b981', bg: '#d1fae5', slug: 'random-tools',        icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="1.8"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg> },
  { name: 'Web Tools',          sub: 'Analyze, check & improve web performance.',          count: '7+',  color: '#3b82f6', bg: '#dbeafe', slug: 'web-tools',           icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg> },
  { name: 'Date & Time Tools',  sub: 'Calculate, convert & manage dates easily.',          count: '8+',  color: '#ef4444', bg: '#fee2e2', slug: 'date-time-tools',     icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg> },
  { name: 'File Tools',         sub: 'Split, merge, compress & manage files.',             count: '8+',  color: '#f59e0b', bg: '#fef3c7', slug: 'file-tools',          icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.8"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg> },
];

const faqs = [
  { question: 'Is QuickToolify really free?',      a: 'Yes! QuickToolify is 100% free forever. No hidden charges, no premium plans, no credit card required. Every single tool is free forever — always.' },
  { question: 'Do I need to create an account?',   a: 'No account needed. Just open any tool and start using it instantly. No sign-up, no login required.' },
  { question: 'Do you store my data or files?',    a: 'Never. All files are processed in your browser or deleted immediately after use. We never store your data or files on our servers.' },
  { question: 'Are the tools safe to use?',        a: 'Absolutely. All tools are secure, private, and safe. Your data is never shared with third parties. Perfect for users in USA, UK, Canada, and Australia.' },
  { question: 'Can I use QuickToolify on mobile?', answer: 'Yes! QuickToolify is fully responsive and works perfectly on all devices — mobile, tablet, and desktop. Access tools from anywhere in the world.' },
  { question: 'How fast will I get my results?',   a: 'Results are instant. Most tools deliver output in under 5 seconds, powered by AI for accuracy and speed.' },
  { question: 'Do you add watermarks to output files?', a: 'No! All tools provide watermark-free outputs. Your files remain clean and professional.' },
  { question: 'What tools does QuickToolify offer?', a: 'QuickToolify offers 240+ free tools including AI writer, image compressor, PDF converter, background remover, SEO tools, developer tools, text tools, and many more.' },
  { question: 'Is QuickToolify available worldwide?', a: 'Yes! QuickToolify is available globally. Users from USA, UK, Canada, Australia, and all other countries can access all tools for free.' },
  { question: 'Can I use QuickToolify for commercial purposes?', a: 'Yes! All tools are free for both personal and commercial use. No restrictions on how you use your results.' },
];

export default function Sections2() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ═══════════════════════════════════════
          NATIVE BANNER BEFORE PRICING
      ═══════════════════════════════════════ */}
      <SmartNativeBanner label="before-pricing" />

      {/* ═══════════════════════════════════════
          PRICING DARK BANNER
      ═══════════════════════════════════════ */}
      <section className="pricing-dark">
        <div className="container">
          <h2 className="pd-heading">Stop Paying for <span className="pd-purple">Basic Tools</span></h2>
          <p className="pd-sub">Why pay for single tools when you can get everything in one place?</p>

          <div className="pd-cards">
            {/* Other Platforms */}
            <div className="pd-card pd-card-dark">
              <div className="pd-card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                Other Platforms
              </div>
              <ul className="pd-list pd-list-muted">
                <li>Pay per tool</li>
                <li>Limited features</li>
                <li>Hidden charges</li>
                <li>Sign up required</li>
              </ul>
            </div>

            {/* QuickToolify — center highlight */}
            <div className="pd-card pd-card-hero">
              <div className="pd-best-value">BEST VALUE</div>
              <div className="pd-hero-brand">
                <Image src="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304371/logo_jzbmgs.png" alt="" className="pd-logo" width={32} height={32} />
                <span>QuickToolify</span>
              </div>
              <ul className="pd-list pd-list-check">
                <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> 240+ Free Forever AI Tools</li>
                <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> 14+ Powerful Categories</li>
                <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> Free Forever — No Signup Ever</li>
                <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> Instant Results, No Limits</li>
              </ul>
          <a href="/category/image-tools" className="pd-cta">Get All Tools Free →</a>
            </div>

            {/* SaaS Tools */}
            <div className="pd-card pd-card-dark">
              <div className="pd-card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>
                SaaS Tools
              </div>
              <ul className="pd-list pd-list-muted">
                <li>Expensive plans</li>
                <li>Usage limits</li>
                <li>Limited features</li>
                <li>Data not private</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          NATIVE BANNER AFTER PRICING
      ═══════════════════════════════════════ */}
      <SmartNativeBanner label="after-pricing" />

      {/* ═══════════════════════════════════════
          CATEGORIES GRID
      ═══════════════════════════════════════ */}
      <section className="cats-section">
        <div className="container">
          <h2 className="cats-heading">
            240+ Free Forever Tools Across <span className="sec-purple">14 Categories</span>
          </h2>
          <p className="cats-sub">Powerful AI tools for every need. All 100% free forever — no signup, no watermark.</p>
          
          {/* Auto-refreshing ad container - refreshes every 2 seconds for impression tracking */}
          <div className="ad-refresh-wrapper" style={{ width: '100%', margin: '2rem 0', padding: '1rem', border: '1px solid #e5e7eb', borderRadius: '0.5rem' }}>
            <div id="container-62a04801372140a106e46c78da1dbbcd"></div>
          </div>
          <div className="cats-grid">
            {categories.map((cat, i) => (
              <>
                <div key={i} className="cat-card">
                  <div className="cat-top">
                    <span className="cat-ico" style={{ background: cat.bg }}>{cat.icon}</span>
                    <div>
                      <h3 className="cat-name">{cat.name}</h3>
                      <p className="cat-desc">{cat.sub}</p>
                    </div>
                  </div>
                  <p className="cat-count" style={{ color: cat.color }}>{cat.count} Tools</p>
                  <a href={`/category/${cat.slug}`} className="cat-btn" style={{ background: cat.color }}>
                    Explore Tools →
                  </a>
                </div>
                {/* Insert Native Banner after every 6 categories (high engagement spot!) */}
                {(i + 1) % 6 === 0 && i !== categories.length - 1 && (
                  <div className="cat-grid-ad-wrapper" style={{ gridColumn: '1 / -1', width: '100%' }}>
                    <SmartNativeBanner label={`cat-grid-after-${i + 1}`} />
                  </div>
                )}
              </>
            ))}
          </div>

          {/* Stats strip */}
          <div className="cats-stats">
            {[
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>, val: '240+', lbl: 'AI-Powered Tools' },
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>, val: '14+', lbl: 'Powerful Categories' },
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>, val: '1M+', lbl: 'Happy Users' },
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, val: '99%', lbl: 'Satisfaction Rate' },
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M8 8V6a4 4 0 018 0v2"/></svg>, val: '100%', lbl: 'Free Forever — No Signup' },
            ].map((s, i) => (
              <div key={i} className="cats-stat">
                <span className="cats-stat-ico">{s.icon}</span>
                <div>
                  <strong>{s.val}</strong>
                  <span>{s.lbl}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          NATIVE BANNER AFTER CATEGORIES
      ═══════════════════════════════════════ */}
      <SmartNativeBanner label="after-categories" />

      {/* ═══════════════════════════════════════
          WHAT CAN YOU DO
      ═══════════════════════════════════════ */}
      <section className="wcd-section">
        <div className="container">
          <h2 className="sec-heading">What Can You Do with <span className="sec-purple">QuickToolify</span>?</h2>
          <p className="sec-sub">Power your work, studies, and projects with AI.</p>

          <div className="wcd-grid">
            {[
              {
                emoji: '🎓',
                title: 'For Students',
                desc: 'Complete assignments, essays, summaries & research 10x faster. Save hours of study time.',
                bg: 'linear-gradient(135deg,#f5f3ff,#ede9fe)',
                border: 'rgba(124,58,237,0.15)',
              },
              {
                emoji: '📈',
                title: 'For Marketers',
                desc: 'Create content, ads, SEO reports & manage tasks in minutes. Boost productivity & growth.',
                bg: 'linear-gradient(135deg,#fff7ed,#fed7aa)',
                border: 'rgba(249,115,22,0.15)',
              },
              {
                emoji: '💻',
                title: 'For Developers',
                desc: 'Format code, convert data, debug & generate snippets instantly. Build faster, smarter, better.',
                bg: 'linear-gradient(135deg,#eff6ff,#dbeafe)',
                border: 'rgba(59,130,246,0.15)',
              },
              {
                emoji: '🏢',
                title: 'For Businesses',
                desc: 'Automate tasks, generate reports, and streamline daily operations. Save time. Cut costs.',
                bg: 'linear-gradient(135deg,#f0fdf4,#dcfce7)',
                border: 'rgba(22,163,74,0.15)',
              },
            ].map((card, i) => (
              <div key={i} className="wcd-card" style={{ background: card.bg, border: `1.5px solid ${card.border}` }}>
                <div className="wcd-emoji">{card.emoji}</div>
                <h3 className="wcd-title">{card.title}</h3>
                <p className="wcd-desc">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          NATIVE BANNER AFTER WCD
      ═══════════════════════════════════════ */}
      <SmartNativeBanner label="after-wcd" />

      {/* ═══════════════════════════════════════
          FAQ
      ═══════════════════════════════════════ */}
      <section className="faq-section">
        <div className="container">
          <h2 className="sec-heading" style={{ textAlign: 'center' }}>Frequently Asked Questions</h2>
          <p className="sec-sub" style={{ textAlign: 'center' }}>Everything you need to know about QuickToolify.</p>

          <div className="faq-layout">
            <div className="faq-grid">
              {faqs.map((faq, i) => (
                <div key={i} className={`faq-item ${openFaq === i ? 'faq-open' : ''}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <div className="faq-q">
                    <span>{faq.question}</span>
                    <span className="faq-icon">{openFaq === i ? '−' : '+'}</span>
                  </div>
                  {openFaq === i && <p className="faq-a">{faq.answer}</p>}
                </div>
              ))}
            </div>
            <div className="faq-visual">
              <div className="faq-shield">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="rgba(124,58,237,0.08)"/></svg>
                <div className="faq-q-mark">?</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          NATIVE BANNER AFTER FAQ
      ═══════════════════════════════════════ */}
      <SmartNativeBanner label="after-faq" />

      {/* ═══════════════════════════════════════
          NATIVE BANNER BEFORE CTA
      ═══════════════════════════════════════ */}
      <SmartNativeBanner label="before-cta" />

      {/* ═══════════════════════════════════════
          CTA DARK BANNER
      ═══════════════════════════════════════ */}
      <section className="cta-dark">
        <div className="container cta-inner">
          <div className="cta-rocket">🚀</div>
          <div className="cta-text">
            <h2>Ready to Boost Your Productivity?</h2>
            <p>Join 1M+ professionals who trust QuickToolify for fast, accurate &amp; <strong>free forever</strong> AI tools — no signup, no watermark, no limits.</p>
          </div>
          <a href="/category/image-tools" className="pd-cta">Explore All Free Forever Tools →</a>
        </div>
      </section>
    </>
  );
}
