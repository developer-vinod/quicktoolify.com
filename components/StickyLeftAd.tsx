'use client';

import AdUnit from '@/components/AdUnit';
import { useEffect, useState } from 'react';

// Dedicated AdSense unit: StickyLeftAd (responsive vertical placement)
const SLOT = '2610260503';

/**
 * StickyLeftAd — Fixed left skyscraper on very wide desktops (≥1740px).
 * Uses responsive display slot — AdSense auto-sizes to 160x600 or 300x600
 */
export default function StickyLeftAd() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => setShow(window.innerWidth >= 1740);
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
