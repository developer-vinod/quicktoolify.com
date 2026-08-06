'use client';

import AdUnit from '@/components/AdUnit';

/**
 * InFeedAd — In-feed Ad (slot: 1370950622)
 * Matches the look of the surrounding content — blends naturally into lists/grids.
 * Best for: Between tool cards on homepage, category pages, related tools grid
 *
 * AdSense code:
 *   data-ad-format="fluid"
 *   data-ad-layout-key="-gt-1g+2m-3x+8s"
 *   data-ad-slot="1370950622"
 *
 * Usage:
 *   <InFeedAd />
 */

const SLOT       = '1370950622';
const LAYOUT_KEY = '-gt-1g+2m-3x+8s';

interface InFeedAdProps {
  className?: string;
}

export default function InFeedAd({ className = '' }: InFeedAdProps) {
  return (
    <div
      aria-label="Advertisement"
      className={className}
      style={{ overflow: 'hidden' }}  // variable height as required by AdSense
    >
      <AdUnit
        slot={SLOT}
        format="fluid"
        layoutKey={LAYOUT_KEY}
        fullWidthResponsive
        style={{ display: 'block' }}
      />
    </div>
  );
}
