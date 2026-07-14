'use client';
import { useEffect, useRef, useState } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// All HilltopAds scripts injected via useEffect DOM injection.
// Reason: Next.js <Script> inside 'use client' components renders as visible
// text in the DOM instead of executing. useEffect injection is the correct way.
// ─────────────────────────────────────────────────────────────────────────────

function injectScript(src: string, container: HTMLElement) {
  const d = document;
  const s = d.createElement('script');
  const l = d.scripts[d.scripts.length - 1];
  s.async = true;
  (s as any).referrerPolicy = 'no-referrer-when-downgrade';
  s.src = src;
  if (l && l.parentNode) {
    l.parentNode.insertBefore(s, l);
  } else {
    container.appendChild(s);
  }
}

/**
 * HilltopAds 300x250 Banner
 * Zone: MultiTag Banner 300x250 #7221205
 */
export function HilltopBanner300({ label = '', className = '' }: { label?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !ref.current) return;
    const el = ref.current;
    if (el.dataset.loaded) return;
    el.dataset.loaded = 'true';

    injectScript(
      '//untimely-hello.com/buXUVVsWd.GBlP0/YhWIcS/ne/mv9au/ZWU_lOkxPnTQcHyVMKjEEEytMZDIUntIN/zoIUySMGTtIpwtO/QP',
      el
    );
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={ref}
      className={className}
      style={{ width: '300px', minHeight: '0', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
    />
  );
}

/**
 * HilltopAds Responsive Banner
 * Zone: MultiTag Banner #6378986
 */
export function HilltopBannerResponsive({ label = '', className = '' }: { label?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !ref.current) return;
    const el = ref.current;
    if (el.dataset.loaded) return;
    el.dataset.loaded = 'true';

    injectScript(
      '//untimely-hello.com/b/X.VXswdGGMlC0yYqW/ch/Pe_mz9sudZMUWllkmPmTNY_zxNtz5gy5tOWDCYatvNljVM/3/OwDEk/4ZNLwT',
      el
    );
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={ref}
      className={className}
      style={{ width: '100%', minHeight: '0' }}
    />
  );
}

/**
 * Adsterra Native Banner
 * Container div only — script already loaded globally in layout.tsx
 * Uses unique id per label to avoid duplicate-id issue
 */
export function SmartNativeBanner({ label = '', className = '' }: { label?: string; className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  // Adsterra needs this specific container id to inject into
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
