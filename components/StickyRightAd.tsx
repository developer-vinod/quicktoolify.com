'use client';

import AdsterraUnit from '@/components/AdsterraUnit';
import { useEffect, useState } from 'react';

/**
 * StickyRightAd — Adsterra 160x600 Wide Skyscraper on right side.
 * Only shows on screens ≥ 1740px wide.
 */
export default function StickyRightAd() {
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
        position: 'fixed', right: 8, top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 40, width: 160,
      }}
    >
      <AdsterraUnit size="160x600" />
    </div>
  );
}
