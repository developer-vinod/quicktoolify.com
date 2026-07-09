'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { isAdsEnabled } from '@/components/adHelpers';

export default function StickyLeftAd() {
  const [cycleKey, setCycleKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!isAdsEnabled()) return;
    if (pathname?.startsWith('/qt-controller') || pathname === '/') return;
    // Refresh every 1.4 seconds
    const interval = setInterval(() => {
      setCycleKey(prev => prev + 1);
    }, 1400);
    return () => clearInterval(interval);
  }, [pathname]);

  useEffect(() => {
    if (!isAdsEnabled() || !containerRef.current) return;
    if (pathname?.startsWith('/qt-controller') || pathname === '/') return;

    const container = containerRef.current;
    container.innerHTML = '';

    const cacheBust = `cb=${Date.now()}`;

    // Inject left sidebar ad
    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.src = `https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js?${cacheBust}`;
    
    // Create atOptions script
    const atOptionsScript = document.createElement('script');
    atOptionsScript.innerHTML = `
      window.atOptions = {
        'key' : 'a3ca3f48e5849a4068fb64286f5619be',
        'format' : 'iframe',
        'height' : 500,
        'width' : 120,
        'params' : {}
      };
    `;
    container.appendChild(atOptionsScript);
    container.appendChild(script);
  }, [cycleKey, pathname]);

  if (!isAdsEnabled()) return null;
  if (pathname?.startsWith('/qt-controller') || pathname === '/') return null;

  return (
    <div
      ref={containerRef}
      id="sticky-left-ad-container"
      className="sticky-side-ad sticky-left-ad"
    />
  );
}
