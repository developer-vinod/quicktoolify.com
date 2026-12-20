'use client';

import AdsterraUnit from '@/components/AdsterraUnit';
import { useEffect, useState } from 'react';

/**
 * MobileStickyAd — Adsterra 320x50 Mobile Banner fixed at bottom.
 * Shows on mobile screens ≤ 768px.
 */
export default function MobileStickyAd() {
  const [isMobile, setIsMobile]  = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!isMobile || dismissed) return null;

  return (
    <div
      aria-label="Advertisement"
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        zIndex: 50, background: '#fff',
        borderTop: '1px solid #e5e7eb',
        textAlign: 'center', padding: '4px 0 2px',
        boxShadow: '0 -2px 8px rgba(0,0,0,0.08)',
      }}
    >
      <button
        onClick={() => setDismissed(true)}
        aria-label="Close ad"
        style={{
          position: 'absolute', top: 4, right: 6,
          background: 'rgba(0,0,0,0.15)', border: 'none',
          borderRadius: '50%', width: 20, height: 20,
          cursor: 'pointer', fontSize: 11, color: '#555',
          zIndex: 51, lineHeight: '20px', textAlign: 'center',
        }}
      >✕</button>
      <AdsterraUnit size="320x50" />
    </div>
  );
}
