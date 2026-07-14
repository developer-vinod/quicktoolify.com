'use client';
import { useEffect, useRef, useState } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// Each ad component injects its OWN script instance.
// We do NOT use dataset.loaded guard across shared scripts —
// each container gets its own fresh script tag.
// ─────────────────────────────────────────────────────────────────────────────

function injectScript(src: string, targetEl: HTMLElement) {
  const s = document.createElement('script');
  s.async = true;
  (s as any).referrerPolicy = 'no-referrer-when-downgrade';
  s.src = src;
  // Use HilltopAds recommended pattern: insert before last script
  const scripts = document.scripts;
  const last = scripts[scripts.length - 1];
  if (last && last.parentNode) {
    last.parentNode.insertBefore(s, last);
  } else {
    targetEl.appendChild(s);
  }
}

/**
 * HilltopAds Responsive Banner (728x90 desktop / 320x50 mobile)
 * Zone: MultiTag Banner #6378986
 */
export function HilltopBannerResponsive({ label = '', className = '' }: { label?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const injected = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !ref.current || injected.current) return;
    injected.current = true;
    injectScript(
      '//untimely-hello.com/bbX.V/s/ddGClHgYOWPch/veEm/9/uQZBUwlHkuPITOYozwNUzwgM5/OkDpYRtwN/jfMH3-0/Dxkq4NNSwa',
      ref.current
    );
  }, [mounted]);

  if (!mounted) return null;
  return <div ref={ref} className={className} style={{ width: '100%', minHeight: '100px', backgroundColor: '#ffe0b2', border: '2px solid #ff9800', display: 'flex', justifyContent: 'center', alignItems: 'center' }} />;
}

/**
 * HilltopAds Banner Zone #6380876
 * For between sections
 */
export function HilltopBannerBetweenSections({ label = '', className = '' }: { label?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const injected = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !ref.current || injected.current) return;
    injected.current = true;
    injectScript(
      '//untimely-hello.com/b.X-V/szdBG/1D0GYRWIcb/Ce/mE9/urZMU/1-kcPnTiYpzkODDAg4uNbGYstpNDjkMU4SMgD/g/3HNmwv',
      ref.current
    );
  }, [mounted]);

  if (!mounted) return null;
  return <div ref={ref} className={className} style={{ width: '100%', minHeight: '100px', backgroundColor: '#c8e6c9', border: '2px solid #4caf50', display: 'flex', justifyContent: 'center', alignItems: 'center' }} />;
}

/**
 * HilltopAds Banner Zone #7221221
 * Additional banner option
 */
export function HilltopBanner7221221({ label = '', className = '' }: { label?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const injected = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !ref.current || injected.current) return;
    injected.current = true;
    injectScript(
      '//untimely-hello.com/bPX.VLs/dIGwln0iYKW/cv/geEm/9/u/Z-U/l/k/PGTTtcEyQMbj/ETyPMsjrE/tVNGzMiXyWMrTmIOywNZQu',
      ref.current
    );
  }, [mounted]);

  if (!mounted) return null;
  return <div ref={ref} className={className} style={{ width: '100%', minHeight: '100px', backgroundColor: '#bbdefb', border: '2px solid #2196f3', display: 'flex', justifyContent: 'center', alignItems: 'center' }} />;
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
