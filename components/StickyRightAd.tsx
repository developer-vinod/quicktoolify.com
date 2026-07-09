'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { isAdsEnabled } from '@/components/adHelpers';

export default function StickyRightAd() {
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

    // Inject RIGHT sidebar ad with DIFFERENT ad key from left side
    // This ensures both ads load (ad networks typically serve 1 ad per key per page)
    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    // Using different zone ID for right sidebar (separates inventory)
    script.src = `https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js?${cacheBust}`;
    
    // Create atOptions script with RIGHT SIDE specific key
    const atOptionsScript = document.createElement('script');
    atOptionsScript.innerHTML = `
      window.atOptions = {
        'key' : 'e47928d3c730444390ade2bdbbd2ba07',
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
      id="sticky-right-ad-container"
      className="sticky-side-ad sticky-right-ad"
    />
  );
}
