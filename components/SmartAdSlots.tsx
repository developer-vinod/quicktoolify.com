'use client';
import { useEffect, useRef, useState } from 'react';

// ─── HilltopAds Zone IDs ───────────────────────────────────────────────────
// Banner 300x250 : 7221205-7221209
// In-page Push   : 7221221-7221225
// Popunder       : 7221197-7221201
// In-page Push 2 : 6380876-6380877
// Video VAST     : 6378996-6378997
// Banner         : 6378986-6378987
// ──────────────────────────────────────────────────────────────────────────

interface NativeBannerProps {
  label?: string;
  className?: string;
}

/**
 * Adsterra Native Banner — blends with content, high fill rate
 */
export function SmartNativeBanner({ label = '', className = '' }: NativeBannerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !ref.current) return;
    const container = ref.current;
    container.innerHTML = '';

    const adDiv = document.createElement('div');
    adDiv.id = `adsterra-native-${label}-${Math.random().toString(36).slice(2)}`;
    container.appendChild(adDiv);

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js';
    container.appendChild(script);
  }, [mounted, label]);

  if (!mounted) return null;

  return (
    <div
      className={`adsterra-native-wrap ${className}`}
      style={{ width: '100%', overflow: 'hidden', minHeight: '90px' }}
    >
      <div ref={ref} style={{ width: '100%' }} />
    </div>
  );
}

/**
 * HilltopAds 300x250 Banner — highest CPM display format
 * Renders a visible 300×250 container + loads the MultiTag banner script
 */
export function HilltopBanner300({ label = '', className = '' }: { label?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !ref.current) return;
    const container = ref.current;
    if (container.dataset.loaded) return;
    container.dataset.loaded = 'true';

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
    script.text = `(function(giee){
      var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
      s.settings=giee||{};
      s.src="//untimely-hello.com/buXUVVsWd.GBlP0\\/YhWIcS\\/ne\\/mv9au\\/ZWU_lOkxPnTQcHyVMKjEEEytMZDIUntIN\\/zoIUySMGTtIpwtO\\/QP";
      s.async=true;s.referrerPolicy='no-referrer-when-downgrade';
      l.parentNode.insertBefore(s,l);
    })({})`;
    container.appendChild(script);
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      className={`hilltop-banner-300 ${className}`}
      style={{
        width: '300px',
        minHeight: '250px',
        margin: '0 auto',
        overflow: 'hidden',
        background: 'transparent',
      }}
      ref={ref}
    />
  );
}

/**
 * HilltopAds Responsive Banner — adapts to container width
 */
export function HilltopBannerResponsive({ label = '', className = '' }: { label?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !ref.current) return;
    const container = ref.current;
    if (container.dataset.loaded) return;
    container.dataset.loaded = 'true';

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.text = `(function(ivarqh){
      var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
      s.settings=ivarqh||{};
      s.src="//untimely-hello.com/b\\/X.VXswdGGMlC0yYqW\\/ch\\/Pe_mz9sudZMUWllkmPmTNY_zxNtz5gy5tOWDCYatvNljVM\\/3\\/OwDEk\\/4ZNLwT";
      s.async=true;s.referrerPolicy='no-referrer-when-downgrade';
      l.parentNode.insertBefore(s,l);
    })({})`;
    container.appendChild(script);
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      className={`hilltop-banner-resp ${className}`}
      style={{ width: '100%', minHeight: '90px', overflow: 'hidden' }}
      ref={ref}
    />
  );
}

// ── Backward-compat exports (used on tool pages) ─────────────────────────

/** Smart ad: native banner (Adsterra) */
export function Smart300x250({ label = '', className = '' }: { label?: string; className?: string }) {
  return <HilltopBanner300 label={label} className={className} />;
}

/** All other format shims — kept to avoid import errors */
export function Smart728x90({ label = '', className = '' }: { label?: string; className?: string }) { return <HilltopBannerResponsive label={label} className={className} />; }
export function Smart160x600({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function SmartSocialBar({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function SmartInPagePush({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function SmartVignette({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function Smart468x60({ label = '', className = '' }: { label?: string; className?: string }) { return <HilltopBannerResponsive label={label} className={className} />; }
export function Smart320x50({ label = '', className = '' }: { label?: string; className?: string }) { return <HilltopBannerResponsive label={label} className={className} />; }
export function Smart250x300({ label = '', className = '' }: { label?: string; className?: string }) { return <HilltopBanner300 label={label} className={className} />; }

export { SmartNativeBanner as SmartAdSlot };
export default SmartNativeBanner;
