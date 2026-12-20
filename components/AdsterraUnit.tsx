'use client';

import { useEffect, useRef } from 'react';

// All Adsterra banner keys for quicktoolify.com
const AD_KEYS: Record<string, string> = {
  '728x90':  '4f22110b23539aa8545bdc4af62dbe47',  // Leaderboard — header/footer
  '300x250': 'e47928d3c730444390ade2bdbbd2ba07',  // Medium Rectangle — sidebar/inline
  '160x300': 'fe047140a967c56eee41aa7b301ba509',  // Half Page — sidebar
  '160x600': 'a3ca3f48e5849a4068fb64286f5619be',  // Wide Skyscraper — sidebar
  '468x60':  'd22f45e1e6e7f910e37e1864d9a1590b',  // Banner — between sections
  '320x50':  'c58ef0fd279e9400f9a596e69bc83225',  // Mobile Banner — mobile only
};

const AD_SIZES: Record<string, { width: number; height: number }> = {
  '728x90':  { width: 728, height: 90 },
  '300x250': { width: 300, height: 250 },
  '160x300': { width: 160, height: 300 },
  '160x600': { width: 160, height: 600 },
  '468x60':  { width: 468, height: 60 },
  '320x50':  { width: 320, height: 50 },
};

interface AdsterraUnitProps {
  size: keyof typeof AD_KEYS;
  className?: string;
}

/**
 * AdsterraUnit — renders a specific Adsterra banner by size.
 *
 * Usage:
 *   <AdsterraUnit size="728x90" />   ← Leaderboard
 *   <AdsterraUnit size="300x250" />  ← Medium Rectangle
 *   <AdsterraUnit size="320x50" />   ← Mobile Banner
 */
export default function AdsterraUnit({ size, className = '' }: AdsterraUnitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const injectedRef  = useRef(false);

  const key    = AD_KEYS[size];
  const dim    = AD_SIZES[size];
  const scriptSrc = `//www.highperformanceformat.com/${key}/invoke.js`;

  useEffect(() => {
    if (!containerRef.current || injectedRef.current || !key) return;
    injectedRef.current = true;

    // Set atOptions then inject invoke script
    const optScript = document.createElement('script');
    optScript.type = 'text/javascript';
    optScript.text = `
      atOptions = {
        'key': '${key}',
        'format': 'iframe',
        'height': ${dim.height},
        'width': ${dim.width},
        'params': {}
      };
    `;
    containerRef.current.appendChild(optScript);

    const invokeScript = document.createElement('script');
    invokeScript.type   = 'text/javascript';
    invokeScript.async  = true;
    invokeScript.src    = scriptSrc;
    containerRef.current.appendChild(invokeScript);
  }, [key, dim.height, dim.width, scriptSrc]);

  if (!key) return null;

  return (
    <div
      ref={containerRef}
      className={className}
      aria-label="Advertisement"
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        minHeight: dim.height,
        overflow: 'hidden',
        contain: 'layout',
      }}
    />
  );
}
