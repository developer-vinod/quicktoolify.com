'use client';

import AdUnit from '@/components/AdUnit';
import { useEffect, useState } from 'react';

// Replace with your AdSense slot ID for a 160x600 or 300x600 vertical unit
const STICKY_LEFT_SLOT = 'XXXXXXXXXX';

/**
 * StickyLeftAd — Fixed left skyscraper (desktop only, ≥1400px viewport)
 * High-earning placement — visible throughout user session.
 * Create a "Skyscraper (160×600)" or "Half Page (300×600)" unit in AdSense.
 */
export default function StickyLeftAd() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Only show on very wide screens to avoid layout shift
    const check = () => setShow(window.innerWidth >= 1400);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!show || STICKY_LEFT_SLOT === 'XXXXXXXXXX') return null;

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
      }}
    >
      <AdUnit slot={STICKY_LEFT_SLOT} format="vertical" responsive={false} style={{ width: '160px', height: '600px' }} />
    </div>
  );
}
