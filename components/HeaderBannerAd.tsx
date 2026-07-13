'use client';
import { useEffect, useRef } from 'react';

export default function HeaderBannerAd() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = '';
    const s1 = document.createElement('script');
    s1.text = `window.atOptions={'key':'4f22110b23539aa8545bdc4af62dbe47','format':'iframe','height':90,'width':728,'params':{}};`;
    ref.current.appendChild(s1);
    const s2 = document.createElement('script');
    s2.src = 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js';
    ref.current.appendChild(s2);
  }, []);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', width: '100%', minHeight: '90px', overflow: 'hidden' }}>
      <div ref={ref} style={{ width: '728px', height: '90px', maxWidth: '100%' }} />
    </div>
  );
}
