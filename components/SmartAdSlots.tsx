'use client';
import { useEffect, useRef, useState } from 'react';

type AdType = 'native' | '728x90' | '300x250' | '160x600' | 'socialbar' | 'inpagepush' | 'vignette' | '468x60' | '320x50' | '250x300' | 'popunder';

interface SmartAdSlotProps {
  type: AdType;
  label?: string;
  className?: string;
}

/**
 * SmartAdSlot — ONLY native type is active.
 * All other formats return null (removed: socialbar, vignette, inpagepush,
 * popunder, 728x90, 160x600, 300x250, 320x50, 468x60, 250x300)
 */
export function SmartAdSlot({ type, label = '', className = '' }: SmartAdSlotProps) {
  const adContainerRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => { setIsMounted(true); }, []);

  useEffect(() => {
    // Only load native banner — all other formats disabled
    if (type !== 'native') return;
    if (!adContainerRef.current || !isMounted) return;

    const container = adContainerRef.current;
    container.innerHTML = '';

    // Adsterra Native Banner
    const adDiv = document.createElement('div');
    adDiv.id = 'container-62a04801372140a106e46c78da1dbbcd';
    container.appendChild(adDiv);

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js';
    container.appendChild(script);
  }, [type, isMounted]);

  // Only render for native type
  if (type !== 'native') return null;
  if (!isMounted) return null;

  return (
    <div className={`ad-strip ${className}`} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div ref={adContainerRef} style={{ width: '100%' }} />
    </div>
  );
}

// ── Named exports (backward compat) ─────────────────────────────────────────

/** Adsterra Native Banner — ACTIVE */
export function SmartNativeBanner({ label = '', className = '' }: { label?: string; className?: string }) {
  return <SmartAdSlot type="native" label={label} className={className} />;
}

/** DISABLED — returns null */
export function Smart300x250({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function Smart728x90({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function Smart160x600({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function SmartSocialBar({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function SmartInPagePush({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function SmartVignette({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function Smart468x60({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function Smart320x50({ label = '', className = '' }: { label?: string; className?: string }) { return null; }
export function Smart250x300({ label = '', className = '' }: { label?: string; className?: string }) { return null; }

export default SmartAdSlot;
