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
 * HilltopAds 300x250 Banner
 * Zone: MultiTag Banner 300x250 #7221205
 */
export function HilltopBanner300({ label = '', className = '' }: { label?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const injected = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !ref.current || injected.current) return;
    injected.current = true;
    injectScript(
      '//untimely-hello.com/buXUVVsWd.GBlP0/YhWIcS/ne/mv9au/ZWU_lOkxPnTQcHyVMKjEEEytMZDIUntIN/zoIUySMGTtIpwtO/QP',
      ref.current
    );
  }, [mounted]);

  if (!mounted) return null;
  return <div ref={ref} className={className} style={{ width: '300px', height: '250px' }} />;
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
      '//untimely-hello.com/b/X.VXswdGGMlC0yYqW/ch/Pe_mz9sudZMUWllkmPmTNY_zxNtz5gy5tOWDCYatvNljVM/3/OwDEk/4ZNLwT',
      ref.current
    );
  }, [mounted]);

  if (!mounted) return null;
  return <div ref={ref} className={className} style={{ width: '100%', minHeight: '50px' }} />;
}

/**
 * Adsterra Native Banner
 * Script loaded globally in layout.tsx — this just provides the target div.
 * IMPORTANT: Only render ONE instance per page to avoid duplicate-id conflict.
 */
export function SmartNativeBanner({ label = '', className = '' }: { label?: string; className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;
  return (
    <div className={className} style={{ width: '100%' }}>
      <div id="container-62a04801372140a106e46c78da1dbbcd" />
    </div>
  );
}

// ── Backward-compat shims ────────────────────────────────────────────────────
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
