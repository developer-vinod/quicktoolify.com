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

    const atOptionsScript = document.createElement('script');
    atOptionsScript.text = `window.atOptions = {'key':'a3ca3f48e5849a4068fb64286f5619be','format':'iframe','height':600,'width':160,'params':{}};`;
    container.appendChild(atOptionsScript);

    const invokeScript = document.createElement('script');
    invokeScript.src = 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js';
    container.appendChild(invokeScript);
  }, [mounted, pathname]);

  // Always render the div — hide via CSS on small screens
  return (
    <div
      ref={containerRef}
      id="sticky-right-ad-container"
      className="sticky-side-ad sticky-right-ad"
    />
  );
}
