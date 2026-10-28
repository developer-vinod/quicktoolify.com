'use client';

import AdUnit from '@/components/AdUnit';
import { useEffect, useState } from 'react';

// Dedicated AdSense unit: StickyRightAd (responsive vertical placement)
const SLOT = '5244870541';

/**
 * StickyRightAd — Fixed right skyscraper on very wide desktops (≥1740px).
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
        position: 'fixed',
        right: '8px',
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
