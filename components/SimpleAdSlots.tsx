'use client';

import AdsterraUnit from '@/components/AdsterraUnit';
import AdsterraNativeBanner from '@/components/AdsterraNativeBanner';

interface SimpleAdSlotsProps {
  position: 'top' | 'middle' | 'bottom' | 'between';
}

/**
 * SimpleAdSlots — Adsterra ads at different positions.
 *
 * top      → 728x90 Leaderboard (above tool area) — high viewability
 * between  → Native Banner (blends with sections) — high CTR
 * middle   → 300x250 Medium Rectangle (mid-page) — highest CPM
 * bottom   → 728x90 Leaderboard (below tool) — good for desktop
 */
export default function SimpleAdSlots({ position }: SimpleAdSlotsProps) {
  if (position === 'top') {
    return (
      <div style={{ margin: '12px 0 20px', textAlign: 'center' }}>
        {/* Desktop: 728x90, Mobile: 320x50 via CSS */}
        <div className="ad-desktop-only">
          <AdsterraUnit size="728x90" />
        </div>
        <div className="ad-mobile-only">
          <AdsterraUnit size="320x50" />
        </div>
      </div>
    );
  }

  if (position === 'between') {
    return (
      <div style={{ margin: '20px 0' }}>
        <AdsterraNativeBanner />
      </div>
    );
  }

  if (position === 'middle') {
    return (
      <div style={{ margin: '20px 0', textAlign: 'center' }}>
        <AdsterraUnit size="300x250" />
      </div>
    );
  }

  if (position === 'bottom') {
    return (
      <div style={{ margin: '24px 0 8px', textAlign: 'center' }}>
        <div className="ad-desktop-only">
          <AdsterraUnit size="468x60" />
        </div>
        <div className="ad-mobile-only">
          <AdsterraUnit size="320x50" />
        </div>
      </div>
    );
  }

  return null;
}
