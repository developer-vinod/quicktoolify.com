"use client";
import { categories } from '@/lib/categories';
import Link from 'next/link';
import Image from 'next/image';
import { AdAfterHowItWorks } from './HomepageAds';
import { LIVE_TOOL_SLUGS } from '@/lib/sitemap-urls';

// deduplicate categories by slug (categories.ts may contain duplicates)
const uniqueCategories = categories.filter((cat, idx, arr) => arr.findIndex(c => c.slug === cat.slug) === idx)
const totalTools = new Set(LIVE_TOOL_SLUGS).size
const totalCategories = uniqueCategories.length

export default function Sections() {
  return (
    <>
      {/* ═══════════════════════════════════════
          SECTION 1 — QUICK OVERVIEW
      ═══════════════════════════════════════ */}
      <section className="compare-section">
        <div className="container">
          <div className="sec-tag">QUICK OVERVIEW</div>
          <h2 className="sec-heading">Tools for <span className="sec-purple">everyday tasks</span></h2>
          <p className="sec-sub">Browse the directory, choose a tool, and check its page for supported inputs, limits and data handling before use.</p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6"><h3 className="font-semibold">Files and documents</h3><p className="mt-2 text-slate-600">Find tools for common PDF, document and file tasks.</p></div>
            <div className="rounded-xl border border-slate-200 bg-white p-6"><h3 className="font-semibold">Images and media</h3><p className="mt-2 text-slate-600">Explore image, audio and video tools with their own supported formats.</p></div>
            <div className="rounded-xl border border-slate-200 bg-white p-6"><h3 className="font-semibold">Text, code and web</h3><p className="mt-2 text-slate-600">Browse utilities for writing, development and website checks.</p></div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 2 — HOW IT WORKS
      ═══════════════════════════════════════ */}
      <section className="hiw-section">
        <div className="container">
          <div className="sec-tag sec-tag-gold">HOW IT WORKS</div>
          <h2 className="sec-heading">How It Works in <span className="sec-orange">3 Easy Steps</span></h2>
          <p className="sec-sub">Choose a tool, follow its instructions, and review its requirements before using it.</p>

          <div className="hiw-steps">
            {/* Step 1 */}
            <div className="hiw-step">
              <div className="hiw-num">01</div>
              <div className="hiw-card-visual">
                <div className="hiw-visual-bg" />
                <div className="hiw-icon-wrap hiw-icon-purple">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6">
                    <rect x="3" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="3" y="14" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="14" width="7" height="7" rx="1.5"/>
                  </svg>
                </div>
                <div className="hiw-cursor">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#0f172a"><path d="M4 2l16 10-7 1-4 7z"/></svg>
                </div>
              </div>
              <h3 className="hiw-title">Choose Your Tool</h3>
                <p className="hiw-desc">Browse {totalTools} listed tool pages across {totalCategories} categories and choose a task.</p>
            </div>

            <div className="hiw-arrow">
              <svg width="40" height="16" viewBox="0 0 40 16" fill="none"><path d="M0 8h36M30 2l6 6-6 6" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>

            {/* Step 2 */}
            <div className="hiw-step">
              <div className="hiw-num">02</div>
              <div className="hiw-card-visual">
                <div className="hiw-visual-bg" />
                <div className="hiw-icon-wrap hiw-icon-indigo">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6">
                    <path d="M12 2l2 4h4l-3 3 1 4-4-2-4 2 1-4-3-3h4z"/>
                    <path d="M19 15l2 2M5 15l-2 2"/>
                  </svg>
                </div>
                <div className="hiw-sparkles">✨</div>
              </div>
              <h3 className="hiw-title">Use and Get Results</h3>
              <p className="hiw-desc">Provide the input requested by the selected tool and review its output.</p>
            </div>

            <div className="hiw-arrow">
              <svg width="40" height="16" viewBox="0 0 40 16" fill="none"><path d="M0 8h36M30 2l6 6-6 6" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>

            {/* Step 3 */}
            <div className="hiw-step">
              <div className="hiw-num">03</div>
              <div className="hiw-card-visual">
                <div className="hiw-visual-bg" />
                <div className="hiw-icon-wrap hiw-icon-green">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
              </div>
              <h3 className="hiw-title">Download or Save</h3>
              <p className="hiw-desc">Download, copy, or export your results instantly and use them anywhere.</p>
            </div>
          </div>
        </div>
      </section>

      {/* AD: 160x300 centered — after How It Works, before Why QuickToolify */}
      <AdAfterHowItWorks />

      {/* ═══════════════════════════════════════
          SECTION 3 — WHY QUICKTOOLIFY
      ═══════════════════════════════════════ */}
      <section className="why-section">
        <div className="container">
          <div className="sec-tag">WHY QUICKTOOLIFY?</div>
          <h2 className="sec-heading">A collection of <span className="sec-purple">browser-based utilities</span></h2>
          <p className="sec-sub">QuickToolify brings common file, image, text, code and web tasks together in one directory.</p>

          <div className="why-grid">
            {/* Left big card */}
            <div className="why-big-card">
              <div className="why-big-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h3>Check data handling before using a tool</h3>
              <p>Processing varies by tool. Some work in your browser; others may send input to our servers or an external provider. Review the relevant tool page and Privacy Policy before uploading sensitive information.</p>
              <ul className="why-checklist">
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  Processing method varies by tool
                </li>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  Review tool-specific limits and disclosures
                </li>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  Read the Privacy Policy
                </li>
              </ul>
            </div>

            {/* Right stats card */}
            <div className="why-stats-card">
              <div className="why-stats-top">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
                <span>Built for Everyone</span>
              </div>
              <div className="why-stats-nums">
                <div className="why-stat">
                  <strong>{totalCategories}</strong>
                  <span>Tool Categories</span>
                </div>
                <div className="why-stat-divider" />
                <div className="why-stat">
                  <strong>{totalTools}</strong>
                  <span>Listed Tool Pages</span>
                </div>
              </div>
            </div>

            {/* 3 bottom feature cards */}
            <div className="why-feat-card">
              <span className="why-feat-icon wfi-yellow">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </span>
              <div>
                <h4>Tool-specific workflows</h4>
                <p>Each tool page describes the task it supports and the inputs it accepts.</p>
              </div>
            </div>

            <div className="why-feat-card">
              <span className="why-feat-icon wfi-blue">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
              </span>
              <div>
                <h4>Made for All Skill Levels</h4>
                <p>Simple interface, powerful output. No learning curve required.</p>
              </div>
            </div>

            <div className="why-feat-card">
              <span className="why-feat-icon wfi-purple">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </span>
              <div>
                <h4>Work from Anywhere</h4>
                <p>Use any tool, anytime, anywhere. All you need is an internet connection.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 4 — ALL IN ONE PLATFORM
      ═══════════════════════════════════════ */}
      <section className="aio-section">
        <div className="container aio-grid">

          {/* Left */}
          <div className="aio-left">
            <div className="sec-tag sec-tag-purple">ALL-IN-ONE PLATFORM</div>
            <h2 className="aio-heading">
              Everything You Need,<br />
              In <span className="sec-purple">One Place</span>
            </h2>
            <p className="aio-sub">
              From AI writing to image editing, SEO to development tools — everything is here. No searching, just seamless productivity.
            </p>
            <div className="aio-actions">
              <a href="/tools" className="btn-explore">Explore All Tools →</a>
              <a href="/category/pdf-tools" className="btn-browse">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
                View Popular Tools
              </a>
            </div>
          </div>

          {/* Right — mini app preview */}
          <div className="aio-right">
            <div className="aio-app-card">
              {/* App header */}
              <div className="aio-app-header">
                <Image src="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304371/logo_jzbmgs.png" alt="QuickToolify" className="aio-app-logo" width={32} height={32} loading="lazy" />
                <span className="aio-app-brand"><span style={{color:'#0f172a'}}>Quick</span><span style={{color:'#7c3aed'}}>Toolify</span></span>
              </div>
              {/* Search */}
              <div className="aio-search">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                <span>Search tools...</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              </div>
              {/* Tool icons grid */}
              <div className="aio-tools-grid">
                {[
                  { label: 'AI Writer',   bg: '#ede9fe', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.8"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg> },
                  { label: 'Image Tools', bg: '#dbeafe', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg> },
                  { label: 'SEO Tools',   bg: '#fef3c7', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="1.8"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg> },
                  { label: 'PDF Tools',   bg: '#fee2e2', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg> },
                  { label: 'Dev Tools',   bg: '#e0e7ff', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> },
                ].map((t, i) => (
                  <div key={i} className="aio-tool-item">
                    <span className="aio-tool-ico" style={{background: t.bg}}>{t.icon}</span>
                    <span className="aio-tool-lbl">{t.label}</span>
                  </div>
                ))}
              </div>
              {/* Bottom stats */}
              <div className="aio-app-stats">
                <span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                  {totalTools} listed tools
                </span>
                <span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                  {totalCategories} Categories
                </span>
                <span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                  Tool-specific terms
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Blogs — injected from page.tsx as {featuredBlogs} to avoid hardcoded slugs */}

    </>
  );
}
