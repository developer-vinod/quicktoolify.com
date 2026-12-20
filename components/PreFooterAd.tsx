'use client';

import { usePathname } from 'next/navigation';
import AdsterraUnit from '@/components/AdsterraUnit';

/**
 * PreFooterAd — 728x90 Leaderboard above footer on all pages.
 * Mobile: 320x50 banner.
 */
export default function PreFooterAd() {
  const pathname = usePathname();
  if (pathname?.startsWith('/qt-controller')) return null;

  return (
    <div style={{ background: '#f9fafb', borderTop: '1px solid #e5e7eb', padding: '8px 16px', textAlign: 'center' }}>
      <div className="ad-desktop-only">
        <AdsterraUnit size="728x90" />
      </div>
      <div className="ad-mobile-only">
        <AdsterraUnit size="320x50" />
      </div>
    </div>
  );
}
