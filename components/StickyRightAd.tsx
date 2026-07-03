'use client';

import { useEffect, useState, useRef } from 'react';
import { isAdsEnabled } from '@/components/adHelpers';

export default function StickyRightAd() {
  const [cycleKey, setCycleKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAdsEnabled()) return;
    // Refresh every 1.4 seconds
    const interval = setInterval(() => {
      setCycleKey(prev => prev + 1);
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isAdsEnabled() || !containerRef.current) return;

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
        'height' : 600,
        'width' : 160,
        'params' : {}
      };
    `;
    container.appendChild(atOptionsScript);
    container.appendChild(script);
  }, [cycleKey]);

  if (!isAdsEnabled()) return null;

  return (
    <div
      ref={containerRef}
      id="sticky-right-ad-container"
      className="sticky-side-ad sticky-right-ad"
    />
  );
}
