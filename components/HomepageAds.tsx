'use client';
import { useEffect, useState } from 'react';
import { HilltopBannerResponsive, HilltopBannerBetweenSections } from './SmartAdSlots';

/** AD 1 — After Hero, responsive banner */
export function AdAfterHero() {
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '8px 0' }}>
      <HilltopBannerResponsive label="after-hero" />
    </div>
  );
}

/** AD 2 — After Section 1, between sections banner */
export function AdBetween1and2() {
  return (
    <div style={{ width: '100%', padding: '8px 0' }}>
      <HilltopBannerBetweenSections label="between-1-2" />
    </div>
  );
}

/** Default export — nothing extra needed on homepage (global ads handle rest) */
export default function HomepageAds() {
  return null;
}
