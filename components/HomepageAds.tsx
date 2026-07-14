'use client';
import { useEffect, useState } from 'react';
import Script from 'next/script';
import { HilltopBanner300, HilltopBannerResponsive } from './SmartAdSlots';

// ─────────────────────────────────────────────────────────────────────────────
// Ad Layout:
//  • Fixed Right-Bottom  → HilltopAds VIDEO (always visible, floating)
//  • Fixed Right-Top     → HilltopAds In-page Push (moved from bottom)
//  • Between Sections    → 3x HilltopAds Banner (300x250 / responsive)
//  • Above Footer        → Adsterra Native Banner (in ConditionalLayout)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Fixed floating VIDEO ad — always visible, right bottom corner
 * Uses HilltopAds VIDEO MultiTag VAST zone #6378996
 */
function FixedVideoAd() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div
      id="ht-fixed-video"
      style={{
        position: 'fixed',
        bottom: '16px',
        right: '16px',
        zIndex: 9999,
        width: '320px',
        background: 'transparent',
        pointerEvents: 'auto',
      }}
    >
      <Script
        id="hilltopads-video-fixed"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `
(function(ivarqh){
  var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
  s.settings=ivarqh||{};
  s.src="//untimely-hello.com/b.XMV/s/dtG/lu0GY/Wxcm/heEm/9/uMZrUQlhkuPNTJYSzaN/zygz5aOJTwYNtbNsjTMv3sOLDEk_5gNnwk";
  s.async=true;
  s.referrerPolicy='no-referrer-when-downgrade';
  l.parentNode.insertBefore(s,l);
})({})`,
        }}
      />
    </div>
  );
}

/**
 * Fixed Right-Top In-page Push — moved from bottom to top-right
 * Uses HilltopAds In-page Push zone #7221221
 */
function FixedTopRightPush() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div
      id="ht-fixed-top-right"
      style={{
        position: 'fixed',
        top: '72px',   /* below navbar */
        right: '12px',
        zIndex: 9998,
        width: '320px',
        pointerEvents: 'auto',
      }}
    >
      <Script
        id="hilltopads-inpage-topright"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `
(function(djt){
  var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
  s.settings=djt||{};
  s.src="//untimely-hello.com/bVXVV.s/dHGSlo0aYkWock/-ecmg9tulZbUelAkhPkTfcqynMljwEFyIM/jWEitANNzrImyrMFTjIsyENwQV";
  s.async=true;
  s.referrerPolicy='no-referrer-when-downgrade';
  l.parentNode.insertBefore(s,l);
})({})`,
        }}
      />
    </div>
  );
}

// ── Inline (between-section) ad components ──────────────────────────────────

/** AD 1 — After Hero, before Section 1 */
export function AdAfterHero() {
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', margin: '12px 0' }}>
      <div className="hidden md:block">
        <HilltopBanner300 label="after-hero" />
      </div>
      <div className="block md:hidden" style={{ width: '100%' }}>
        <HilltopBannerResponsive label="after-hero-mob" />
      </div>
    </div>
  );
}

/** AD 2 — After Section 1, before Section 2 (How It Works) */
export function AdBetween1and2() {
  return (
    <div style={{ width: '100%', margin: '16px 0' }}>
      <HilltopBannerResponsive label="between-1-2" />
    </div>
  );
}

/** AD 3 — After Section 2 (Pricing dark), before Categories */
export function AdBetween2and3() {
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', margin: '16px 0' }}>
      <div className="hidden md:block">
        <HilltopBanner300 label="between-2-3" />
      </div>
      <div className="block md:hidden" style={{ width: '100%' }}>
        <HilltopBannerResponsive label="between-2-3-mob" />
      </div>
    </div>
  );
}

/**
 * Root component — renders fixed floating ads (video + top-right push)
 * Place once in page.tsx
 */
export default function HomepageAds() {
  return (
    <>
      <FixedVideoAd />
      <FixedTopRightPush />
    </>
  );
}
