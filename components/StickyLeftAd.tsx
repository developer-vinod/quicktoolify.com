'use client';
import { useEffect, useRef } from 'react';

export default function StickyLeftAd() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = '';
    const s1 = document.createElement('script');
    s1.text = `window.atOptions={'key':'a3ca3f48e5849a4068fb64286f5619be','format':'iframe','height':600,'width':160,'params':{}};`;
    ref.current.appendChild(s1);
    const s2 = document.createElement('script');
    s2.src = 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js';
    ref.current.appendChild(s2);
  }, []);

  return <div ref={ref} className="sticky-side-ad sticky-left-ad" />;
}
