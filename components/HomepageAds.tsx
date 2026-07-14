'use client';
import { useEffect, useState } from 'react';
import { HilltopBanner300, HilltopBannerResponsive } from './SmartAdSlots';

// ─────────────────────────────────────────────────────────────────────────────
// Homepage Ad Layout (final):
//
//  [Header]
//  [Below Header 728x90]        ← in Header.tsx (every page)
//  [Hero]
//  [AD 1] After Hero 300x250    ← AdAfterHero
//  [Section 1]
//  [AD 2] Responsive Banner     ← AdBetween1and2
//  [Section 2]
//  [Native Banner Adsterra]     ← in ConditionalLayout (every page, above footer)
//  [Footer]
//  [Video Ad fixed bottom-right]← in ConditionalLayout via VideoAdPlayer (every page)
//  [In-page Push + Popunder]    ← in layout.tsx globally (every page)
// ─────────────────────────────────────────────────────────────────────────────

// ── Fixed VIDEO ad — right-bottom, always visible ────────────────────────────
// NOTE: This is only used on homepage. VideoAdPlayer in ConditionalLayout
// handles every page. HomepageAds renders nothing extra for video.
// ─────────────────────────────────────────────────────────────────────────────

/** AD 1 — After Hero, 300x250 desktop / responsive mobile */
export function AdAfterHero() {
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '8px 0' }}>
      <div className="hidden md:block">
        <HilltopBanner300 label="after-hero" />
      </div>
      <div className="block md:hidden" style={{ width: '100%' }}>
        <HilltopBannerResponsive label="after-hero-mob" />
      </div>
    </div>
  );
}

/** AD 2 — After Section 1, responsive banner */
export function AdBetween1and2() {
  return (
    <div style={{ width: '100%', padding: '8px 0' }}>
      <HilltopBannerResponsive label="between-1-2" />
    </div>
  );
}

/** Default export — nothing extra needed on homepage (global ads handle rest) */
export default function HomepageAds() {
  return null;
}
