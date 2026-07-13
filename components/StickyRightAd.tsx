'use client';
import { useEffect, useRef } from 'react';

export default function StickyRightAd() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    (window as any).atOptions = {
      key: 'e47928d3c730444390ade2bdbbd2ba07',
      format: 'iframe',
      height: 250,
      width: 300,
      params: {},
    };
    ref.current.innerHTML = '';
    const s = document.createElement('script');
    s.src = 'https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js';
    ref.current.appendChild(s);
  }, []);

  return <div ref={ref} className="sticky-side-ad sticky-right-ad" />;
}
