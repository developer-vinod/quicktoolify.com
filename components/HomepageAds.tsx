'use client';
import { useEffect, useRef, useState } from 'react';
import { SmartNativeBanner, HilltopBanner300, HilltopBannerResponsive } from './SmartAdSlots';

// ─────────────────────────────────────────────────────────────────────────────
// HomepageAds — All high-CPM ad placements for the homepage
// Strategy:
//  1. Below Hero    → Native Banner (Adsterra, blends with content)
//  2. Mid Page      → 300×250 Banner (HilltopAds, highest CPM)
//  3. Between Secs  → Responsive Banner (HilltopAds)
//  4. Bottom        → Native Banner (Adsterra)
//  5. Sticky Sidebar→ 300×250 on desktop (highest RPM placement)
// ─────────────────────────────────────────────────────────────────────────────

/** Sticky right-side 300×250 — only on desktop (≥1280px) */
function StickySideBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => setShow(window.innerWidth >= 1280);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!show) return null;

  return (
    <div
      style={{
        position: 'fixed',
        right: '8px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 999,
        width: '160px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        pointerEvents: 'none',
      }}
    >
      <div style={{ pointerEvents: 'auto' }}>
        <HilltopBanner300 label="sticky-right" />
      </div>
    </div>
  );
}

/** Below-hero ad strip — native banner blends naturally */
export function BelowHeroAd() {
  return (
    <div style={{ width: '100%', margin: '12px 0 8px' }}>
      <SmartNativeBanner label="home-below-hero" />
    </div>
  );
}

/** Mid-page 300×250 — centered, highest CPM */
export function MidPageAd() {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '24px 0',
        width: '100%',
      }}
    >
      {/* Desktop: 300×250 */}
      <div className="hidden md:block">
        <HilltopBanner300 label="home-mid-300x250" />
      </div>
      {/* Mobile: responsive banner */}
      <div className="block md:hidden" style={{ width: '100%' }}>
        <HilltopBannerResponsive label="home-mid-mobile" />
      </div>
    </div>
  );
}

/** Between-sections responsive banner */
export function BetweenSectionsAd() {
  return (
    <div style={{ width: '100%', margin: '16px 0' }}>
      <HilltopBannerResponsive label="home-between" />
    </div>
  );
}

/** Bottom-of-page native banner */
export function BottomAd() {
  return (
    <div style={{ width: '100%', margin: '20px 0 8px' }}>
      <SmartNativeBanner label="home-bottom" />
    </div>
  );
}

/** Complete homepage ad suite including sticky sidebar */
export default function HomepageAds() {
  return <StickySideBanner />;
}
