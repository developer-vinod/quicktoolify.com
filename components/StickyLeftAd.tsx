'use client';

import AdsterraUnit from '@/components/AdsterraUnit';
import { useEffect, useState } from 'react';

/**
 * StickyLeftAd — Adsterra 160x600 Wide Skyscraper on left side.
 * Only shows on screens ≥ 1740px wide.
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
        position: 'fixed', left: 8, top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 40, width: 160,
      }}
    >
      <AdsterraUnit size="160x600" />
    </div>
  );
}
