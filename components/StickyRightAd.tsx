'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { isAdsEnabled } from '@/components/adHelpers';

export default function StickyRightAd() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !isAdsEnabled() || !containerRef.current) return;
    if (pathname?.startsWith('/qt-controller')) return;

    const container = containerRef.current;
    container.innerHTML = '';

    // Use 300x250 key for right side (different unit = both load simultaneously)
    const atOptionsScript = document.createElement('script');
    atOptionsScript.text = `window.atOptions = {'key':'e47928d3c730444390ade2bdbbd2ba07','format':'iframe','height':250,'width':300,'params':{}};`;
    container.appendChild(atOptionsScript);

    const invokeScript = document.createElement('script');
    invokeScript.src = 'https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js';
    container.appendChild(invokeScript);
  }, [mounted, pathname]);

  return (
    <div
      ref={containerRef}
      id="sticky-right-ad-container"
      className="sticky-side-ad sticky-right-ad"
    />
  );
}
