'use client';
import { useEffect, useState } from 'react';
import { HilltopBanner300, HilltopBannerResponsive } from './SmartAdSlots';

// ─────────────────────────────────────────────────────────────────────────────
// HomepageAds — Maximum revenue ad placements
//
// Layout:
//  1. Below Hero      → HilltopAds Responsive (728x90 / 320x50)
//  2. After Section1  → HilltopAds 300x250 (highest CPM, centered)
//  3. After Section2  → HilltopAds Responsive
//  4. Sticky Sidebar  → HilltopAds 300x250 fixed right (desktop ≥1280px only)
//
// NOTE: Adsterra native is loaded GLOBALLY in layout.tsx body already.
//       Its container div is in layout.tsx — no duplicate needed here.
// ─────────────────────────────────────────────────────────────────────────────

/** Sticky right 300×250 — only desktop, does NOT cause layout shift */
function StickySideBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => setShow(window.innerWidth >= 1280);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!show) return null;

  return (
    <div style={{
      position: 'fixed',
      right: '6px',
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 990,
      width: '300px',
    }}>
      <HilltopBanner300 label="sticky-right" />
    </div>
  );
}

/**
 * Below Hero — responsive banner, no fixed height so no blank space if ad fails
 */
export function BelowHeroAd() {
  return (
    <div style={{ width: '100%', margin: '8px 0' }}>
      <HilltopBannerResponsive label="below-hero" />
    </div>
  );
}

/**
 * Mid page — 300×250 on desktop, responsive on mobile
 */
export function MidPageAd() {
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
      {/* 300x250 desktop */}
      <div className="hidden md:block">
        <HilltopBanner300 label="mid-300x250" />
      </div>
      {/* Responsive mobile */}
      <div className="block md:hidden" style={{ width: '100%' }}>
        <HilltopBannerResponsive label="mid-mobile" />
      </div>
    </div>
  );
}

/**
 * Between sections — responsive banner
 */
export function BetweenSectionsAd() {
  return (
    <div style={{ width: '100%', margin: '12px 0' }}>
      <HilltopBannerResponsive label="between-sections" />
    </div>
  );
}

/**
 * Bottom of page — responsive banner
 */
export function BottomAd() {
  return (
    <div style={{ width: '100%', margin: '16px 0' }}>
      <HilltopBannerResponsive label="bottom" />
    </div>
  );
}

/** Sticky sidebar only — rendered at page root */
export default function HomepageAds() {
  return <StickySideBanner />;
}
