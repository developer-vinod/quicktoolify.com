'use client';

import AdUnit from '@/components/AdUnit';
import { useEffect, useState } from 'react';

// Using Display ad slot (responsive) — works as vertical unit too
// This slot serves whatever size AdSense deems best for this placement
const SLOT = '2084432349';

/**
 * StickyLeftAd — Fixed left skyscraper (desktop only, ≥1400px viewport)
 * Uses responsive display slot — AdSense auto-sizes to 160x600 or 300x600
 */
export default function StickyLeftAd() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => setShow(window.innerWidth >= 1400);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!show) return null;

  return (
    <div
      aria-label="Advertisement"
      style={{
        position: 'fixed',
        left: '8px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 40,
        width: '160px',
        minHeight: '600px',
      }}
    >
      <AdUnit
        slot={SLOT}
        format="auto"
        fullWidthResponsive={false}
        style={{ display: 'block', width: '160px', height: '600px' }}
      />
    </div>
  );
}
