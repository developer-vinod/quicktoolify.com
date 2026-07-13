'use client';
import { useEffect, useRef } from 'react';

export default function StickyRightAd() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = '';
    const s1 = document.createElement('script');
    s1.text = `window.atOptions={'key':'e47928d3c730444390ade2bdbbd2ba07','format':'iframe','height':250,'width':300,'params':{}};`;
    ref.current.appendChild(s1);
    const s2 = document.createElement('script');
    s2.src = 'https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js';
    ref.current.appendChild(s2);
  }, []);

  return <div ref={ref} className="sticky-side-ad sticky-right-ad" />;
}
