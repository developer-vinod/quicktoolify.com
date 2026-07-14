'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

let scriptInjected = false;

export default function StickyLeftAd() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !ref.current) return;

    if (!scriptInjected) {
      scriptInjected = true;
      const atOptions = {
        key: 'a3ca3f48e5849aa8545bdc4af62dbe47',
        format: 'iframe',
        height: 600,
        width: 160,
        params: {}
      };
      (window as any).atOptions = atOptions;

      const s = document.createElement('script');
      s.src = 'https://verticallysaturate.com/a3ca3f48e5849aa8545bdc4af62dbe47/invoke.js';
      s.async = true;
      document.body.appendChild(s);
    }
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div
      style={{
        position: 'fixed',
        left: '8px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 999999,
        display: 'none',
        backgroundColor: '#f0f0f0',
        border: '2px dashed red',
        padding: '4px',
      }}
      className="xl:block"
    >
      <div ref={ref} style={{ width: '160px', height: '600px' }} />
    </div>,
    document.body
  );
}
