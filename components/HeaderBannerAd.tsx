'use client';
import { useEffect, useRef } from 'react';

export default function HeaderBannerAd() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.injected) return;
    el.dataset.injected = '1';

    const opts = document.createElement('script');
    opts.text = `atOptions={'key':'4f22110b23539aa8545bdc4af62dbe47','format':'iframe','height':90,'width':728,'params':{}};`;
    const src = document.createElement('script');
    src.src = 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js';
    src.async = true;
    src.referrerPolicy = 'no-referrer-when-downgrade';
    el.appendChild(opts);
    el.appendChild(src);
  }, []);

  // ref div has NO React children — only ad scripts append into it
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '4px 0' }}>
      <div ref={ref} style={{ width: '728px', maxWidth: '100%', minHeight: '90px' }} />
    </div>
  );
}
