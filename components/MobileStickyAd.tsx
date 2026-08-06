'use client';

import AdUnit from '@/components/AdUnit';
import { useEffect, useState } from 'react';

const SLOT = '2084432349'; // Display ad — works as mobile banner too

/**
 * MobileStickyAd — Sticky bottom banner on mobile (≤768px).
 * Uses Display ad slot with horizontal format.
 */
export default function MobileStickyAd() {
  const [isMobile,  setIsMobile]  = useState(false);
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
        textAlign: 'center', padding: '2px 0',
      }}
    >
      <button
        onClick={() => setDismissed(true)}
        aria-label="Close ad"
        style={{
          position: 'absolute', top: 2, right: 6,
          background: 'rgba(0,0,0,0.15)', border: 'none',
          borderRadius: '50%', width: 20, height: 20,
          cursor: 'pointer', fontSize: 11, color: '#555', zIndex: 51,
        }}
      >✕</button>
      <AdUnit
        slot={SLOT}
        format="auto"
        fullWidthResponsive
        style={{ display: 'block', maxWidth: '100%' }}
      />
    </div>
  );
}
