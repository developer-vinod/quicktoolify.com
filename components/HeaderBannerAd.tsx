'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { isAdsEnabled } from '@/components/adHelpers';

export default function HeaderBannerAd() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !isAdsEnabled() || !containerRef.current) return;
    if (pathname?.startsWith('/qt-controller')) return;

    const container = containerRef.current;
    container.innerHTML = '';

    // Desktop: 728x90
    const atOptionsScript = document.createElement('script');
    atOptionsScript.text = `window.atOptions = {'key':'4f22110b23539aa8545bdc4af62dbe47','format':'iframe','height':90,'width':728,'params':{}};`;
    container.appendChild(atOptionsScript);

    const invokeScript = document.createElement('script');
    invokeScript.src = 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js';
    container.appendChild(invokeScript);
  }, [mounted, pathname]);

  return (
    <div
      className="header-banner-ad"
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        minHeight: '90px',
        background: 'transparent',
        overflow: 'hidden',
      }}
    >
      <div ref={containerRef} style={{ width: '728px', height: '90px', maxWidth: '100%' }} />
    </div>
  );
}
