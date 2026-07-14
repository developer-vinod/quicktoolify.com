'use client';
import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

/**
 * HilltopAds Responsive Banner (728x90 desktop / 320x50 mobile)
 * Zone: MultiTag Banner #6378986
 */
export function HilltopBannerResponsive({ label = '', className = '' }: { label?: string; className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  
  if (!mounted) return null;
  return (
    <>
      <div id={`hilltop-banner-${label || 'responsive'}`} className={className} style={{ width: '100%', minHeight: '100px', backgroundColor: '#ffe0b2', border: '2px solid #ff9800', display: 'flex', justifyContent: 'center', alignItems: 'center' }} />
      <Script
        id={`hilltop-script-${label || 'responsive'}`}
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(voldlj){
              var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
              s.settings=voldlj||{};
              s.src='//untimely-hello.com/bbX.V/s/ddGClHgYOWPch/veEm/9/uQZBUwlHkuPITOYozwNUzwgM5/OkDpYRtwN/jfMH3-0/Dxkq4NNSwa';
              s.async=true;
              s.referrerPolicy='no-referrer-when-downgrade';
              l.parentNode.insertBefore(s,l);
            })({})
          `
        }}
      />
    </>
  );
}

/**
 * HilltopAds Banner Zone #6380876
 * For between sections
 */
export function HilltopBannerBetweenSections({ label = '', className = '' }: { label?: string; className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  
  if (!mounted) return null;
  return (
    <>
      <div id={`hilltop-banner-${label || 'between'}`} className={className} style={{ width: '100%', minHeight: '100px', backgroundColor: '#c8e6c9', border: '2px solid #4caf50', display: 'flex', justifyContent: 'center', alignItems: 'center' }} />
      <Script
        id={`hilltop-script-${label || 'between'}`}
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(voldlj){
              var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
              s.settings=voldlj||{};
              s.src='//untimely-hello.com/b.X-V/szdBG/1D0GYRWIcb/Ce/mE9/urZMU/1-kcPnTiYpzkODDAg4uNbGYstpNDjkMU4SMgD/g/3HNmwv';
              s.async=true;
              s.referrerPolicy='no-referrer-when-downgrade';
              l.parentNode.insertBefore(s,l);
            })({})
          `
        }}
      />
    </>
  );
}

/**
 * HilltopAds Banner Zone #7221221
 * Additional banner option
 */
export function HilltopBanner7221221({ label = '', className = '' }: { label?: string; className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  
  if (!mounted) return null;
  return (
    <>
      <div id={`hilltop-banner-${label || '7221221'}`} className={className} style={{ width: '100%', minHeight: '100px', backgroundColor: '#bbdefb', border: '2px solid #2196f3', display: 'flex', justifyContent: 'center', alignItems: 'center' }} />
      <Script
        id={`hilltop-script-${label || '7221221'}`}
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(voldlj){
              var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
              s.settings=voldlj||{};
              s.src='//untimely-hello.com/bPX.VLs/dIGwln0iYKW/cv/geEm/9/u/Z-U/l/k/PGTTtcEyQMbj/ETyPMsjrE/tVNGzMiXyWMrTmIOywNZQu';
              s.async=true;
              s.referrerPolicy='no-referrer-when-downgrade';
              l.parentNode.insertBefore(s,l);
            })({})
          `
        }}
      />
    </>
  );
}

// ─── Backward Compatibility Exports (No-Op Components) ─────────────────────────

// Fallback for old SmartNativeBanner imports (no longer in use)
export function SmartNativeBanner({ label = '', className = '' }: { label?: string; className?: string }) {
  return null;
}

// Fallback for old HilltopBanner300 imports
export function HilltopBanner300({ label = '', className = '' }: { label?: string; className?: string }) {
  return null;
}

// ─── Backward-compatible Shims ──────────────────────────────────────────────────
export function Smart300x250({ label = '', className = '' }: { label?: string; className?: string }) {
  return <HilltopBannerResponsive label={label} className={className} />;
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
  return <HilltopBannerResponsive label={label} className={className} />;
}
export function Smart160x600({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function SmartSocialBar({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function SmartInPagePush({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function SmartVignette({ label = '', className = '' }: { label?: string; className?: string }) { return null; }

export { HilltopBannerResponsive as SmartAdSlot };
export default HilltopBannerResponsive;
