'use client';

import { useEffect, useRef, useState } from 'react';

const AD_KEYS: Record<string, string> = {
  '728x90':  '4f22110b23539aa8545bdc4af62dbe47',
  '300x250': 'e47928d3c730444390ade2bdbbd2ba07',
  '160x300': 'fe047140a967c56eee41aa7b301ba509',
  '160x600': 'a3ca3f48e5849a4068fb64286f5619be',
  '468x60':  'd22f45e1e6e7f910e37e1864d9a1590b',
  '320x50':  'c58ef0fd279e9400f9a596e69bc83225',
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

export default function AdsterraUnit({ size, className = '' }: AdsterraUnitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const injectedRef  = useRef(false);
  const [hasContent, setHasContent] = useState(false);

  const key = AD_KEYS[size];
  const dim = AD_SIZES[size];
  const scriptSrc = `//www.highperformanceformat.com/${key}/invoke.js`;

  useEffect(() => {
    if (!containerRef.current || injectedRef.current || !key) return;
    injectedRef.current = true;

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
    invokeScript.type  = 'text/javascript';
    invokeScript.async = true;
    invokeScript.src   = scriptSrc;

    // Show space only when iframe loads successfully
    invokeScript.onload = () => {
      // Check after short delay if iframe was injected
      setTimeout(() => {
        if (containerRef.current) {
          const iframe = containerRef.current.querySelector('iframe');
          if (iframe) setHasContent(true);
        }
      }, 1500);
    };

    containerRef.current.appendChild(invokeScript);

    // Fallback: check for iframe after 3 seconds
    const timer = setTimeout(() => {
      if (containerRef.current) {
        const iframe = containerRef.current.querySelector('iframe');
        if (iframe) setHasContent(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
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
        // No blank space when inactive — only reserve space when ad loads
        minHeight: hasContent ? dim.height : 0,
        overflow: 'hidden',
        contain: 'layout',
        transition: 'min-height 0.3s ease',
      }}
    />
  );
}
