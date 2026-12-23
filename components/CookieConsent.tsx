'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

/**
 * CookieConsent — DPDP Act 2023 compliant consent banner.
 * Shows on first visit, remembers choice for 1 year.
 * Required for DPDP compliance (May 2027 deadline).
 */
export default function CookieConsent() {
  const [show, setShow]       = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    // Check if user has already consented
    const consent = localStorage.getItem('qt_cookie_consent');
    if (!consent) {
      // Show after 1 second (don't block initial render)
      const timer = setTimeout(() => setShow(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  function acceptAll() {
    localStorage.setItem('qt_cookie_consent', JSON.stringify({
      analytics: true, ads: true, fingerprint: true, date: Date.now()
    }));
    setShow(false);
  }

  function acceptEssential() {
    localStorage.setItem('qt_cookie_consent', JSON.stringify({
      analytics: false, ads: false, fingerprint: false, date: Date.now()
    }));
    setShow(false);
  }

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        zIndex: 9999,
        background: '#1e293b',
        color: '#e2e8f0',
        padding: expanded ? '20px 24px' : '14px 20px',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.3)',
        borderTop: '2px solid #6366f1',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        fontSize: 13,
      }}
    >
      {/* Main row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <span style={{ fontWeight: 700, color: '#fff', marginRight: 6 }}>🍪 We use cookies</span>
          <span style={{ color: '#94a3b8' }}>
            QuickToolify uses cookies for analytics, ads, and visitor tracking.
            {' '}
            <button
              onClick={() => setExpanded(!expanded)}
              style={{ background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', textDecoration: 'underline', fontSize: 13, padding: 0 }}
            >
              {expanded ? 'Show less' : 'Learn more'}
            </button>
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
          <button
            onClick={acceptEssential}
            style={{
              padding: '7px 16px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer',
              background: 'transparent', border: '1px solid #475569', color: '#94a3b8',
            }}
          >
            Essential only
          </button>
          <button
            onClick={acceptAll}
            style={{
              padding: '7px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer',
              background: '#6366f1', border: 'none', color: '#fff',
              boxShadow: '0 2px 8px rgba(99,102,241,0.4)',
            }}
          >
            Accept All
          </button>
        </div>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid #334155' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
            {[
              { name: '✅ Essential', desc: 'Site functionality, security', required: true },
              { name: '📊 Analytics', desc: 'Google Analytics 4 — page views', required: false },
              { name: '🎯 Advertising', desc: 'Adsterra — personalized ads', required: false },
              { name: '🔏 Fingerprinting', desc: 'FingerprintJS — unique visitor ID', required: false },
            ].map(item => (
              <div key={item.name} style={{ background: '#0f172a', borderRadius: 8, padding: '10px 12px' }}>
                <div style={{ fontWeight: 600, color: '#fff', marginBottom: 3 }}>{item.name}</div>
                <div style={{ color: '#64748b', fontSize: 11 }}>{item.desc}</div>
                {item.required && <div style={{ color: '#16a34a', fontSize: 10, marginTop: 2 }}>Always active</div>}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 10, fontSize: 11, color: '#475569' }}>
            As per India&apos;s DPDP Act 2023, you have the right to withdraw consent at any time.{' '}
            <Link href="/privacy" style={{ color: '#6366f1' }}>Privacy Policy</Link>
            {' · '}
            <Link href="/terms" style={{ color: '#6366f1' }}>Terms</Link>
          </div>
        </div>
      )}
    </div>
  );
}
