"use client";
import { SmartNativeBanner } from './SmartAdSlots';
import Image from 'next/image';
import { categories } from '@/lib/categories';
import Link from 'next/link';

// deduplicate categories by slug (categories.ts may contain duplicates)
const uniqueCategories = categories.filter((cat, idx, arr) => arr.findIndex(c => c.slug === cat.slug) === idx)
const totalTools = categories.reduce((s, c) => s + c.tools.length, 0)
const totalLiveTools = categories.reduce((s, c) => s + c.tools.filter(t => t.isLive).length, 0)
const totalCategories = uniqueCategories.length

export default function Sections() {
  return (
    <>
      {/* ═══════════════════════════════════════
          NATIVE AD BEFORE SECTION 1
      ═══════════════════════════════════════ */}
      <SmartNativeBanner label="before-s1" />

      {/* ═══════════════════════════════════════
          SECTION 1 — COMPARISON TABLE
      ═══════════════════════════════════════ */}
      {/* AdSense-like advertisement to increase impressions - placed before comparison section */}
      <div className="ad-container w-full my-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <script async data-cfasync="false" src="https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js"></script>
        <div id="container-62a04801372140a106e46c78da1dbbcd" className="min-h-[120px] flex items-center justify-center"></div>
      </div>
      <section className="compare-section">
        <div className="container">
          <div className="sec-tag">WHY QUICKTOOLIFY?</div>
          <h2 className="sec-heading">Why <span className="sec-purple">QuickToolify</span> Stands Above the Rest</h2>
          <p className="sec-sub">See how we compare with other popular platforms.</p>

          <div className="compare-table">
            {/* Header row */}
            <div className="ct-header">
              <div className="ct-col ct-feat-col"><span className="ct-feat-title">Features</span></div>
              <div className="ct-col ct-us">
                <Image src="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304371/logo_jzbmgs.png" alt="QuickToolify" className="ct-logo-img" width={32} height={32} />
                <span className="ct-brand-name"><span style={{color:'#0f172a'}}>Quick</span><span style={{color:'#7c3aed'}}>Toolify</span></span>
              </div>
              <div className="ct-col ct-other">
                <span className="ct-other-icon">🔧</span> Toolify.ai
              </div>
              <div className="ct-col ct-other">SmallSEOTools</div>
              <div className="ct-col ct-other">iLovePDF</div>
            </div>

            {/* Feature rows */}
            {[
              {
                feat: 'AI-Powered Tools', sub: 'Smarter, faster & accurate results',
                icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
                us: `${totalTools}+ AI Tools`, t: '120+ Tools', s: 'Limited', i: 'Limited',
                usTick: true, tTick: true, sTick: false, iTick: false,
              },
              {
                feat: '100% Free Forever', sub: 'All tools, no hidden charges, always free',
                icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M8 8V6a4 4 0 018 0v2"/></svg>,
                us: 'Free Forever', t: 'Limited Access', s: 'Ads & Limits', i: 'Limited',
                usTick: true, tTick: false, sTick: false, iTick: false,
              },
              {
                feat: 'No Account Required', sub: 'Use instantly, no sign up',
                icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
                us: 'Yes', t: 'Sign Up Required', s: 'Not Required', i: 'Not Required',
                usTick: true, tTick: false, sTick: true, iTick: true,
              },
              {
                feat: 'No Data Stored', sub: 'Your files are never saved',
                icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
                us: 'Never Stored', t: 'May Store Data', s: 'Stored for Some Tools', i: 'Stored',
                usTick: true, tTick: false, sTick: false, iTick: false,
              },
              {
                feat: 'Instant Delete', sub: 'Files deleted after use',
                icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>,
                us: 'Instantly', t: 'Manual / Delayed', s: 'Not Always', i: 'Delayed',
                usTick: true, tTick: false, sTick: false, iTick: false,
              },
              {
                feat: 'Lightning Fast Speed', sub: 'Results delivered in seconds',
                icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
                us: 'Instant Results', t: 'Moderate Speed', s: 'Slow at Times', i: 'Average',
                usTick: true, tTick: false, sTick: false, iTick: false,
              },
              {
                feat: 'Tool Categories', sub: 'Across 14+ powerful categories',
                icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
                us: '14+ Categories', t: '10+ Categories', s: 'Different Niche', i: 'PDF Focused',
                usTick: true, tTick: true, sTick: false, iTick: false,
              },
              {
                feat: 'Result Quality', sub: 'Faster, precise & reliable',
                icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>,
                us: '★★★★★', t: '★★★★☆', s: '★★★☆☆', i: '★★★★☆',
                usTick: true, tTick: true, sTick: false, iTick: true, isRating: true,
              },
            ].map((row, i) => (
              <div key={i} className={`ct-row ${i % 2 === 0 ? 'ct-row-even' : ''}`}>
                <div className="ct-col ct-feat-col">
                  <span className="ct-feat-icon">{row.icon}</span>
                  <div>
                    <strong>{row.feat}</strong>
                    <span>{row.sub}</span>
                  </div>
                </div>
                <div className="ct-col ct-us">
                  {row.isRating
                    ? <span className="ct-stars ct-stars-gold">{row.us}</span>
                    : <><span className="ct-tick ct-tick-purple"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg></span><span className="ct-val ct-val-bold">{row.us}</span></>
                  }
                </div>
                <div className="ct-col ct-other">
                  {row.isRating
                    ? <span className="ct-stars ct-stars-gold">{row.t}</span>
                    : <><span className={`ct-tick ${row.tTick ? 'ct-tick-gray' : 'ct-tick-empty'}`}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={row.tTick ? '#64748b' : '#cbd5e1'} strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg></span><span className="ct-val">{row.t}</span></>
                  }
                </div>
                <div className="ct-col ct-other">
                  {row.isRating
                    ? <span className="ct-stars ct-stars-muted">{row.s}</span>
                    : <><span className={`ct-tick ${row.sTick ? 'ct-tick-gray' : 'ct-tick-empty'}`}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={row.sTick ? '#64748b' : '#cbd5e1'} strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg></span><span className="ct-val">{row.s}</span></>
                  }
                </div>
                <div className="ct-col ct-other">
                  {row.isRating
                    ? <span className="ct-stars ct-stars-muted">{row.i}</span>
                    : <><span className={`ct-tick ${row.iTick ? 'ct-tick-gray' : 'ct-tick-empty'}`}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={row.iTick ? '#64748b' : '#cbd5e1'} strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg></span><span className="ct-val">{row.i}</span></>
                  }
                </div>
              </div>
            ))}

            {/* Bottom banner */}
            <div className="ct-footer">
              <span className="ct-crown">👑</span>
              <p>
                <span className="ct-footer-brand">QuickToolify</span> offers more, costs less, and respects your privacy.<br />
                That's why professionals trust QuickToolify.
              </p>
              <span className="ct-rocket">🚀</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          NATIVE AD AFTER SECTION 1
      ═══════════════════════════════════════ */}
      <SmartNativeBanner label="after-s1" />

      {/* ═══════════════════════════════════════
          SECTION 2 — HOW IT WORKS
      ═══════════════════════════════════════ */}
      <section className="hiw-section">
        <div className="container">
          <div className="sec-tag sec-tag-gold">HOW IT WORKS</div>
          <h2 className="sec-heading">How It Works in <span className="sec-orange">3 Easy Steps</span></h2>
          <p className="sec-sub">Get started in seconds. No sign-up, no hassle.<br />Just choose a tool, use it, and get instant results.</p>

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
                <p className="hiw-desc">Browse {totalTools}+ AI-powered tools across {totalCategories}+ categories and pick the one you need.</p>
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
              <p className="hiw-desc">Enter your input, let AI do the magic, and receive accurate results in seconds.</p>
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

      {/* ═══════════════════════════════════════
          NATIVE AD AFTER SECTION 2
      ═══════════════════════════════════════ */}
      <SmartNativeBanner label="after-s2" />

      {/* ═══════════════════════════════════════
          SECTION 3 — WHY QUICKTOOLIFY
      ═══════════════════════════════════════ */}
      <section className="why-section">
        <div className="container">
          <div className="sec-tag">WHY QUICKTOOLIFY?</div>
          <h2 className="sec-heading">The Smart Choice for <span className="sec-purple">Professionals</span></h2>
          <p className="sec-sub">Whether you're a developer, student, marketer, or business owner,<br />QuickToolify is built to simplify your work and save your time.</p>

          {/* Auto-refreshing ad container - rotates ads every 2 seconds safely */}
          <div className="ad-container w-full my-6 p-4 bg-gray-50 rounded-lg border border-gray-200 min-h-[120px] flex items-center justify-center">
            <div id="rotating-ad-container"></div>
          </div>

          <script dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const adContainer = document.getElementById('rotating-ad-container');
                if (!adContainer) return;

                // Load initial ad
                function loadAd() {
                  // Clear previous ad content to avoid duplicate scripts
                  adContainer.innerHTML = '';
                  
                  // Create new invoke script
                  const script = document.createElement('script');
                  script.async = true;
                  script.dataset.cfasync = 'false';
                  script.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js';
                  
                  // Create ad container div
                  const adDiv = document.createElement('div');
                  adDiv.id = 'container-62a04801372140a106e46c78da1dbbcd';
                  
                  // Append elements to DOM
                  adContainer.appendChild(adDiv);
                  adContainer.appendChild(script);
                }

                // Load first ad immediately
                loadAd();
                // Refresh ad every 2 seconds to generate new valid impressions
                setInterval(loadAd, 2000);
              })();
            `
          }} />
          <div className="why-grid">
            {/* Left big card */}
            <div className="why-big-card">
              <div className="why-big-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h3>Enterprise-Grade Security You Can Trust</h3>
              <p>We care about your privacy. Your data and files are never stored. Every file is instantly deleted after your use is complete. 100% safe and secure.</p>
              <ul className="why-checklist">
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  We Don't Store Any Data or Files
                </li>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  Instant Delete After Use Complete
                </li>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  100% Private &amp; Secure
                </li>
              </ul>
            </div>

            {/* Right stats card */}
            <div className="why-stats-card">
              <div className="why-stats-top">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
                <span>Loved by Professionals</span>
              </div>
              <div className="why-stats-nums">
                <div className="why-stat">
                  <strong>99%</strong>
                  <span>Satisfaction Rate</span>
                </div>
                <div className="why-stat-divider" />
                <div className="why-stat">
                  <strong>1M+</strong>
                  <span>Happy Users</span>
                </div>
              </div>
            </div>

            {/* 3 bottom feature cards */}
            <div className="why-feat-card">
              <span className="why-feat-icon wfi-yellow">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </span>
              <div>
                <h4>Lightning Fast Results</h4>
                <p>Get AI-powered results in seconds and boost your productivity instantly.</p>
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
          NATIVE AD AFTER SECTION 3
      ═══════════════════════════════════════ */}
      <SmartNativeBanner label="after-s3" />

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
              <a href="/category/image-tools" className="btn-explore">Explore All Tools →</a>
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
                <Image src="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304371/logo_jzbmgs.png" alt="QuickToolify" className="aio-app-logo" width={32} height={32} />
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
                  {totalTools}+ Tools ({totalLiveTools} live)
                </span>
                <span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                  {totalCategories}+ Categories
                </span>
                <span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                  Free Forever
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════
          NATIVE AD AFTER SECTION 4
      ═══════════════════════════════════════ */}
      <SmartNativeBanner label="after-s4" />

      {/* Featured Blogs Section */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="container">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-4xl font-extrabold text-gray-900">📚 Featured Guides</h2>
              <p className="text-gray-600 mt-2 text-lg">Free tutorials to help you work faster</p>
            </div>
            <Link href="/blog" className="text-orange-600 font-semibold hover:text-orange-700">
              View All Articles →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'How to Compress Images Without Losing Quality',
                excerpt: 'Learn the best free tools to optimize images for your website while keeping them sharp and fast loading.',
                category: 'Image Tools',
                slug: 'compress-images-free-online-guide',
                img: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png'
              },
              {
                title: 'PDF to Word Conversion: The Complete Free Guide',
                excerpt: 'Convert your PDFs to editable Word documents for free with no watermark and no sign up required.',
                category: 'PDF Tools',
                slug: 'pdf-to-word-converter-guide',
                img: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png'
              },
              {
                title: 'Top 10 Free SEO Tools Every Content Creator Needs',
                excerpt: 'Boost your content ranking with these 100% free SEO tools for research, optimization, and analysis.',
                category: 'SEO Tools',
                slug: 'top-10-free-seo-tools',
                img: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png'
              }
            ].map((blog) => (
              <Link key={blog.slug} href={`/blog/${blog.slug}`} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all group">
                <div className="p-4">
                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl h-32 flex items-center justify-center mb-4">
                    <Image src={blog.img} alt={blog.title} width={80} height={80} className="object-contain" />
                  </div>
                  <span className="inline-block px-3 py-1 bg-orange-100 text-orange-800 text-xs font-semibold rounded-full mb-3">
                    {blog.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">{blog.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
