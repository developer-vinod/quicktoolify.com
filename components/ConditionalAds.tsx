'use client';

import MobileStickyAd from '@/components/MobileStickyAd';
import StickyLeftAd from '@/components/StickyLeftAd';
import StickyRightAd from '@/components/StickyRightAd';
import PreFooterAd from '@/components/PreFooterAd';

/**
 * ConditionalAds — Global ad placements injected into layout.
 * - StickyLeft/RightAd: Fixed skyscrapers on ultra-wide desktops (≥1400px)
 * - MobileStickyAd: Bottom sticky banner on mobile (≤768px)
 * - PreFooterAd: Above-footer leaderboard (all screens)
 *
 * These render via layout.tsx so they appear on every page.
 */
export default function ConditionalAds() {
  return (
    <>
      {/* Desktop: Fixed side skyscrapers (very wide screens only) */}
      <StickyLeftAd />
      <StickyRightAd />

      {/* Mobile: Bottom sticky banner */}
      <MobileStickyAd />

      {/* All screens: Large banner above footer */}
      <PreFooterAd />
    </>
  );
}
