'use client';

import { useEffect } from 'react';
import { isAdsEnabled } from '@/components/adHelpers';

export default function StickyRightAd() {
  useEffect(() => {
    if (!isAdsEnabled()) return;

    // Inject right sidebar ad
    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js';
    
    const container = document.getElementById('sticky-right-ad-container');
    if (container) {
      // Create atOptions script
      const atOptionsScript = document.createElement('script');
      atOptionsScript.innerHTML = `
        window.atOptions = {
          'key' : 'e47928d3c730444390ade2bdbbd2ba07',
          'format' : 'iframe',
          'height' : 250,
          'width' : 300,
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
      id="sticky-right-ad-container"
      className="fixed right-2 top-1/4 z-40 hidden lg:block w-80"
    />
  );
}
