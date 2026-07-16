'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

let injected = false;

export default function StickyLeftAd() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || injected) return;
    injected = true;
    setTimeout(() => {
      const el = document.getElementById('sticky-left-ad-container');
      if (!el) return;
      const opts = document.createElement('script');
      opts.text = `atOptions={'key':'a3ca3f48e5849a4068fb64286f5619be','format':'iframe','height':600,'width':160,'params':{}};`;
      const src = document.createElement('script');
      src.src = 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js';
      src.async = true;
      src.referrerPolicy = 'no-referrer-when-downgrade';
      el.appendChild(opts);
      el.appendChild(src);
    }, 300);
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div
      id="sticky-left-ad-container"
      style={{
        position: 'fixed',
        left: '0',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 9999,
        width: '160px',
        height: '600px',
        pointerEvents: 'auto',
        overflow: 'hidden',
      }}
    />,
    document.body
  );
}
