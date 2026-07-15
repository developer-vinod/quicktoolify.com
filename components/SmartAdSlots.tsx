'use client';
import { useEffect, useRef, useState } from 'react';

function injectHilltopScript(scriptSrc: string, containerRef: React.RefObject<HTMLDivElement>) {
  if (typeof window === 'undefined' || !containerRef.current) return;

  const existingScript = document.querySelector(`script[src="${scriptSrc}"]`);
  if (existingScript) return; // Avoid duplicates

  const d = document;
  const s = d.createElement('script');
  const l = d.scripts[d.scripts.length - 1];
  s.src = scriptSrc;
  s.async = true;
  s.referrerPolicy = 'no-referrer-when-downgrade';
  if (l && l.parentNode) {
    l.parentNode.insertBefore(s, l);
  } else {
    d.body.appendChild(s);
  }
}

/**
 * HilltopAds Responsive Banner (728x90 desktop / 320x50 mobile)
 * Zone: MultiTag Banner #6378986
 */
export function HilltopBannerResponsive({ label = '', className = '' }: { label?: string; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (mounted) {
      injectHilltopScript(
        '//untimely-hello.com/bbX.V/s/ddGClHgYOWPch/veEm/9/uQZBUwlHkuPITOYozwNUzwgM5/OkDpYRtwN/jfMH3-0/Dxkq4NNSwa',
        containerRef
      );
    }
  }, [mounted]);

  if (!mounted) return null;
  return (
    <div
      ref={containerRef}
      id={`hilltop-banner-${label || 'responsive'}`}
      className={className}
      style={{
        width: '100%',
        minHeight: '100px',
        backgroundColor: '#ffe0b2',
        border: '2px solid #ff9800',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    />
  );
}

/**
 * HilltopAds Banner Zone #6380876
 * For between sections
 */
export function HilltopBannerBetweenSections({ label = '', className = '' }: { label?: string; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (mounted) {
      injectHilltopScript(
        '//untimely-hello.com/b.X-V/szdBG/1D0GYRWIcb/Ce/mE9/urZMU/1-kcPnTiYpzkODDAg4uNbGYstpNDjkMU4SMgD/g/3HNmwv',
        containerRef
      );
    }
  }, [mounted]);

  if (!mounted) return null;
  return (
    <div
      ref={containerRef}
      id={`hilltop-banner-${label || 'between'}`}
      className={className}
      style={{
        width: '100%',
        minHeight: '100px',
        backgroundColor: '#c8e6c9',
        border: '2px solid #4caf50',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    />
  );
}

/**
 * HilltopAds Banner Zone #7221221
 * Additional banner option
 */
export function HilltopBanner7221221({ label = '', className = '' }: { label?: string; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (mounted) {
      injectHilltopScript(
        '//untimely-hello.com/bPX.VLs/dIGwln0iYKW/cv/geEm/9/u/Z-U/l/k/PGTTtcEyQMbj/ETyPMsjrE/tVNGzMiXyWMrTmIOywNZQu',
        containerRef
      );
    }
  }, [mounted]);

  if (!mounted) return null;
  return (
    <div
      ref={containerRef}
      id={`hilltop-banner-${label || '7221221'}`}
      className={className}
      style={{
        width: '100%',
        minHeight: '100px',
        backgroundColor: '#bbdefb',
        border: '2px solid #2196f3',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    />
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
