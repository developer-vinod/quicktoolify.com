'use client';

import { useEffect } from 'react';
import { isAdsEnabled } from '@/components/adHelpers';

export default function StickyRightAd() {
  useEffect(() => {
    if (!isAdsEnabled()) return;

    // Inject RIGHT sidebar ad with DIFFERENT ad key from left side
    // This ensures both ads load (ad networks typically serve 1 ad per key per page)
    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    // Using different zone ID for right sidebar (separates inventory)
    script.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js';
    
    const container = document.getElementById('sticky-right-ad-container');
    if (container) {
      // Create atOptions script with RIGHT SIDE specific key
      const atOptionsScript = document.createElement('script');
      atOptionsScript.innerHTML = `
        window.atOptions = {
          'key' : '62a04801372140a106e46c78da1dbbcd',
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
      id="sticky-right-ad-container"
      className="sticky-side-ad sticky-right-ad"
    />
  );
}
