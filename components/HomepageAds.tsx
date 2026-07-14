'use client';
import { useEffect, useState } from 'react';
import { HilltopBanner300, HilltopBannerResponsive } from './SmartAdSlots';

// ─────────────────────────────────────────────────────────────────────────────
// Helper — injects a HilltopAds script into a given container div
// Uses DOM injection (no Next.js Script tag) — works reliably in client components
// ─────────────────────────────────────────────────────────────────────────────
function injectHilltopScript(containerId: string, src: string, settingsVar: string) {
  const container = document.getElementById(containerId);
  if (!container || container.dataset.loaded) return;
  container.dataset.loaded = 'true';

  // The script that HilltopAds provides — we reconstruct it cleanly
  const s = document.createElement('script');
  s.async = true;
  s.referrerPolicy = 'no-referrer-when-downgrade';
  // Use Function constructor to avoid any string escape issues — src is passed as plain string
  s.src = src;
  container.appendChild(s);
}

// ─────────────────────────────────────────────────────────────────────────────
// Fixed VIDEO ad — right-bottom, always visible
// Zone: VIDEO MultiTag VAST #6378996
// ─────────────────────────────────────────────────────────────────────────────
function FixedVideoAd() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    // Wait for DOM to be ready
    const timer = setTimeout(() => {
      const container = document.getElementById('ht-video-container');
      if (!container || container.dataset.loaded) return;
      container.dataset.loaded = 'true';

      // Replicate exact HilltopAds script pattern
      const d = document;
      const s = d.createElement('script');
      const l = d.scripts[d.scripts.length - 1];
      s.async = true;
      (s as any).referrerPolicy = 'no-referrer-when-downgrade';
      s.src = '//untimely-hello.com/b.XMV/s/dtG/lu0GY/Wxcm/heEm/9/uMZrUQlhkuPNTJYSzaN/zygz5aOJTwYNtbNsjTMv3sOLDEk_5gNnwk';
      if (l && l.parentNode) {
        l.parentNode.insertBefore(s, l);
      } else {
        document.body.appendChild(s);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '16px',
        right: '16px',
        zIndex: 9999,
        width: '320px',
        minHeight: '180px',
        background: 'transparent',
        pointerEvents: 'auto',
      }}
    >
      <div id="ht-video-container" style={{ width: '100%' }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Fixed In-page Push — right-top (below navbar)
// Zone: MultiTag In-page Push #7221221
// ─────────────────────────────────────────────────────────────────────────────
function FixedTopRightPush() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const timer = setTimeout(() => {
      const container = document.getElementById('ht-push-container');
      if (!container || container.dataset.loaded) return;
      container.dataset.loaded = 'true';

      const d = document;
      const s = d.createElement('script');
      const l = d.scripts[d.scripts.length - 1];
      s.async = true;
      (s as any).referrerPolicy = 'no-referrer-when-downgrade';
      s.src = '//untimely-hello.com/bVXVV.s/dHGSlo0aYkWock/-ecmg9tulZbUelAkhPkTfcqynMljwEFyIM/jWEitANNzrImyrMFTjIsyENwQV';
      if (l && l.parentNode) {
        l.parentNode.insertBefore(s, l);
      } else {
        document.body.appendChild(s);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '72px',
        right: '12px',
        zIndex: 9998,
        pointerEvents: 'auto',
      }}
    >
      <div id="ht-push-container" />
    </div>
  );
}

// ── Between-section banner ads ───────────────────────────────────────────────

/** AD 1 — After Hero */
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

/** AD 2 — Between Section 1 and Section 2 */
export function AdBetween1and2() {
  return (
    <div style={{ width: '100%', margin: '16px 0' }}>
      <HilltopBannerResponsive label="between-1-2" />
    </div>
  );
}

/** AD 3 — After Section 2 */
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

/** Root — fixed floating video + top-right push */
export default function HomepageAds() {
  return (
    <>
      <FixedVideoAd />
      <FixedTopRightPush />
    </>
  );
}
