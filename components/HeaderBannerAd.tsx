'use client';
import { useEffect, useRef, useState } from 'react';

export default function HeaderBannerAd() {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    console.debug('HeaderBannerAd mounting');
    (window as any).atOptions = {
      key: '4f22110b23539aa8545bdc4af62dbe47',
      format: 'iframe',
      height: 90,
      width: 728,
      params: {},
    };
    ref.current.innerHTML = '';

    const s = document.createElement('script');
    s.type = 'text/javascript';
    s.async = true;
    s.referrerPolicy = 'no-referrer-when-downgrade';
    s.dataset.ad = 'header-728x90';
    s.src = 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js';
    s.onload = () => {
      console.debug('HeaderBannerAd script loaded');
      setFilled(true);
    };
    s.onerror = () => {
      console.error('HeaderBannerAd failed to load:', s.src);
      setFilled(false);
    };

    ref.current.appendChild(s);
  }, []);

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      width: '100%',
      minHeight: '90px',
      height: '90px',
      overflow: 'hidden',
      transition: 'height 0.3s',
    }}>
      <div ref={ref} style={{ width: '728px', maxWidth: '100%' }}>
        {!filled ? (
          <div style={{ width: '100%', height: '90px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#607d8b', background: 'rgba(248,250,252,0.95)', border: '1px solid rgba(96,125,139,0.2)', borderRadius: '10px' }}>
            Loading banner ad...
          </div>
        ) : null}
      </div>
    </div>
  );
}
