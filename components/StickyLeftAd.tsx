'use client';

import { useEffect } from 'react';
import { isAdsEnabled } from '@/components/adHelpers';

export default function StickyLeftAd() {
  useEffect(() => {
    if (!isAdsEnabled()) return;

    // Inject left sidebar ad
    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js';
    
    const container = document.getElementById('sticky-left-ad-container');
    if (container) {
      // Create atOptions script
      const atOptionsScript = document.createElement('script');
      atOptionsScript.innerHTML = `
        window.atOptions = {
          'key' : 'a3ca3f48e5849a4068fb64286f5619be',
          'format' : 'iframe',
          'height' : 600,
          'width' : 160,
          'params' : {}
        };
      `;
      container.appendChild(atOptionsScript);
      container.appendChild(script);
    }
  }, []);

  if (!isAdsEnabled()) return null;

  return (
    <div
      id="sticky-left-ad-container"
      className="fixed left-2 top-1/4 z-40 hidden lg:block w-40"
    />
  );
}
