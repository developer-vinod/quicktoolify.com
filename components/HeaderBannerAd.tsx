'use client';
import { useEffect, useRef, useState } from 'react';

export default function HeaderBannerAd() {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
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
    s.onload = () => setFilled(true);
    ref.current.appendChild(s);
  }, []);

  // No gap when not filled
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      width: '100%',
      height: filled ? '90px' : '0px',
      overflow: 'hidden',
      transition: 'height 0.3s',
    }}>
      <div ref={ref} style={{ width: '728px', maxWidth: '100%' }} />
    </div>
  );
}
