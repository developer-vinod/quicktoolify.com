'use client';

import AdUnit from '@/components/AdUnit';

// Replace with your AdSense slot ID for a 728x90 leaderboard unit
const HEADER_BANNER_SLOT = 'XXXXXXXXXX';

/**
 * HeaderBannerAd — Leaderboard banner (728×90) below site header.
 * One of the highest-CPM placements.
 * Create a "Leaderboard (728×90)" unit in AdSense → paste slot ID above.
 */
export default function HeaderBannerAd() {
  if (HEADER_BANNER_SLOT === 'XXXXXXXXXX') return null;

  return (
    <div
      aria-label="Advertisement"
      style={{ textAlign: 'center', padding: '6px 0', background: '#fafafa', borderBottom: '1px solid #f0f0f0' }}
    >
      <AdUnit
        slot={HEADER_BANNER_SLOT}
        format="horizontal"
        responsive={true}
        style={{ display: 'inline-block', width: '728px', height: '90px', maxWidth: '100%' }}
      />
    </div>
  );
}
