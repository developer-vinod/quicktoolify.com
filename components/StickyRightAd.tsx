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
    if (pathname?.startsWith('/qt-controller')) return;
    // No auto-refresh — Adsterra TOS violation + breaks ad loading
  }, [pathname]);

  useEffect(() => {
    if (!isAdsEnabled() || !containerRef.current) return;
    if (pathname?.startsWith('/qt-controller')) return;

    const container = containerRef.current;
    container.innerHTML = '';

    const container = containerRef.current;
    container.innerHTML = '';

    // Inject atOptions FIRST (must be before invoke.js)
    const atOptionsScript = document.createElement('script');
    atOptionsScript.text = `window.atOptions = {'key':'a3ca3f48e5849a4068fb64286f5619be','format':'iframe','height':600,'width':160,'params':{}};`;
    container.appendChild(atOptionsScript);

    // Then inject invoke script
    const invokeScript = document.createElement('script');
    invokeScript.src = 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js';
    container.appendChild(invokeScript);
  }, [cycleKey, pathname]);

  if (!isAdsEnabled()) return null;
  if (pathname?.startsWith('/qt-controller')) return null;

  return (
    <div
      ref={containerRef}
      id="sticky-right-ad-container"
      className="sticky-side-ad sticky-right-ad"
    />
  );
}
