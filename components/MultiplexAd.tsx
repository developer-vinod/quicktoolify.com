'use client';

import AdUnit from '@/components/AdUnit';

/**
 * MultiplexAd — Multiplex / Content Recommendation Ad (slot: 3746098457)
 * Grid of native content-recommendation style ads — very high engagement.
 * Best for: Bottom of tool pages (after WhyChoose/FAQ), bottom of category pages
 *
 * AdSense code:
 *   data-ad-format="autorelaxed"
 *   data-ad-slot="3746098457"
 *
 * Note: Needs enough space — renders as a grid of 4-8 sponsored cards.
 * Min recommended width: 300px. Ideal: full content width.
 *
 * Usage:
 *   <MultiplexAd />
 */

const SLOT = '3746098457';

interface MultiplexAdProps {
  className?: string;
}

export default function MultiplexAd({ className = '' }: MultiplexAdProps) {
  return (
    <div
      aria-label="Sponsored content"
      className={className}
      style={{ margin: '32px 0 16px', overflow: 'hidden' }}
    >
      <AdUnit
        slot={SLOT}
        format="autorelaxed"
        fullWidthResponsive
        style={{ display: 'block' }}
      />
    </div>
  );
}
