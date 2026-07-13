'use client';
import { useEffect, useRef } from 'react';

export default function StickyLeftAd() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    (window as any).atOptions = {
      key: 'a3ca3f48e5849a4068fb64286f5619be',
      format: 'iframe',
      height: 600,
      width: 160,
      params: {},
    };
    ref.current.innerHTML = '';
    const s = document.createElement('script');
    s.src = 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js';
    ref.current.appendChild(s);
  }, []);

  return <div ref={ref} className="sticky-side-ad sticky-left-ad" />;
}
