'use client';
import { useEffect, useState } from 'react';
import Script from 'next/script';

// ─── HilltopAds Approved Zones ────────────────────────────────────────────
// Banner 300x250  : 7221205-7221209  → script: untimely-hello.com (giee)
// MultiTag InPage : 7221221-7221225  → script: untimely-hello.com (djt)
// Popunder        : 7221197-7221201  → script: physicaldad.com
// In-page Push    : 6380876-6380877  → script: untimely-hello.com (ivarqh)
// Video VAST      : 6378996-6378997
// Banner          : 6378986-6378987
// ─────────────────────────────────────────────────────────────────────────

/**
 * HilltopAds 300x250 — uses Next.js Script tag (no escaped-slash bug)
 * Each instance gets a unique id so multiple can coexist on the page.
 */
export function HilltopBanner300({ label = '', className = '' }: { label?: string; className?: string }) {
  const [mounted, setMounted] = useState(false);
  const id = `ht-300-${label}`;

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div className={className} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      {/* Target div that HilltopAds banner script writes into */}
      <div id={id} style={{ width: '300px', height: '250px' }} />
      <Script
        id={`ht-script-300-${label}`}
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `
(function(giee){
  var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
  s.settings=giee||{};
  s.src="//untimely-hello.com/buXUVVsWd.GBlP0/YhWIcS/ne/mv9au/ZWU_lOkxPnTQcHyVMKjEEEytMZDIUntIN/zoIUySMGTtIpwtO/QP";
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
 * HilltopAds Responsive Banner (728x90 desktop / 320x50 mobile)
 */
export function HilltopBannerResponsive({ label = '', className = '' }: { label?: string; className?: string }) {
  const [mounted, setMounted] = useState(false);
  const id = `ht-resp-${label}`;

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div className={className} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      <div id={id} style={{ width: '100%', minHeight: '60px' }} />
      <Script
        id={`ht-script-resp-${label}`}
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `
(function(ivarqh){
  var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
  s.settings=ivarqh||{};
  s.src="//untimely-hello.com/b/X.VXswdGGMlC0yYqW/ch/Pe_mz9sudZMUWllkmPmTNY_zxNtz5gy5tOWDCYatvNljVM/3/OwDEk/4ZNLwT";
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
 * Adsterra Native Banner
 * NOTE: The global script is already in layout.tsx body.
 * This component just renders the required target div.
 */
export function SmartNativeBanner({ label = '', className = '' }: { label?: string; className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div className={className} style={{ width: '100%' }}>
      {/* Adsterra writes into this specific container id */}
      <div id="container-62a04801372140a106e46c78da1dbbcd" />
    </div>
  );
}

// ── Backward-compat shims ─────────────────────────────────────────────────
export function Smart300x250({ label = '', className = '' }: { label?: string; className?: string }) {
  return <HilltopBanner300 label={label} className={className} />;
}
export function Smart728x90({ label = '', className = '' }: { label?: string; className?: string }) {
  return <HilltopBannerResponsive label={label} className={className} />;
}
export function Smart468x60({ label = '', className = '' }: { label?: string; className?: string }) {
  return <HilltopBannerResponsive label={label} className={className} />;
}
export function Smart320x50({ label = '', className = '' }: { label?: string; className?: string }) {
  return <HilltopBannerResponsive label={label} className={className} />;
}
export function Smart250x300({ label = '', className = '' }: { label?: string; className?: string }) {
  return <HilltopBanner300 label={label} className={className} />;
}
export function Smart160x600({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function SmartSocialBar({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function SmartInPagePush({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function SmartVignette({ label = '', className = '' }: { label?: string; className?: string }) { return null; }

export { SmartNativeBanner as SmartAdSlot };
export default SmartNativeBanner;
