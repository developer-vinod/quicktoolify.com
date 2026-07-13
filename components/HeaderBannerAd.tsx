'use client';
import { useEffect, useRef } from 'react';

export default function HeaderBannerAd() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    // Set atOptions on window FIRST
    (window as any).atOptions = {
      key: '4f22110b23539aa8545bdc4af62dbe47',
      format: 'iframe',
      height: 90,
      width: 728,
      params: {},
    };
    ref.current.innerHTML = '';
    const s = document.createElement('script');
    s.src = 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js';
    ref.current.appendChild(s);
  }, []);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', width: '100%', overflow: 'hidden', background: 'transparent' }}>
      <div ref={ref} style={{ width: '728px', height: '90px', maxWidth: '100%' }} />
    </div>
  );
}
