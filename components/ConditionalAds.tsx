'use client';

import { usePathname } from 'next/navigation';
import MobileStickyAd from '@/components/MobileStickyAd';
import StickyLeftAd from '@/components/StickyLeftAd';
import StickyRightAd from '@/components/StickyRightAd';
import PreFooterAd from '@/components/PreFooterAd';

/**
 * ConditionalAds — Global ad placements injected into layout.
 * - StickyLeft/RightAd: Fixed skyscrapers on very wide desktops (≥1740px)
 * - MobileStickyAd: Bottom sticky banner on mobile (≤768px)
 * - PreFooterAd: Above-footer leaderboard (all screens)
 *
 * These render via layout.tsx so they appear on every page.
 */
export default function ConditionalAds() {
  const pathname = usePathname();

  // Keep admin screens free of manual ads and sticky overlays.
  if (pathname?.startsWith('/qt-controller')) return null;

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
