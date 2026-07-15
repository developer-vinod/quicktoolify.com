'use client';
import { useEffect, useRef, useState } from 'react';

// Reuse scriptInjected flag from StickyLeftAd so we don't inject twice
let scriptInjected = false;

export default function StickyRightAd() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !ref.current) return;

    if (!scriptInjected) {
      scriptInjected = true;
      // ──────────────────────────────────────────────────────
      // 📌 RIGHT SIDE STICKY AD: Paste your ad code BELOW this line!
      // Example:
      // const atOptions = {
      //   key: 'YOUR_KEY_HERE',
      //   format: 'iframe',
      //   height: 600,
      //   width: 160,
      //   params: {}
      // };
      // (window as any).atOptions = atOptions;
      // const s = document.createElement('script');
      // s.src = 'YOUR_SCRIPT_URL_HERE';
      // s.async = true;
      // document.body.appendChild(s);
      // ──────────────────────────────────────────────────────
      // Default ad code (replace with your own):
      const atOptions = {
         'key' : 'a3ca3f48e5849a4068fb64286f5619be',
    'format' : 'iframe',
    'height' : 600,
    'width' : 160,
    'params' : {}
      };
      (window as any).atOptions = atOptions;

      const s = document.createElement('script');
      s.src = 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js';
      s.async = true;
      document.body.appendChild(s);
    }
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      style={{
        position: 'fixed',
        right: '16px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 99998,
        display: 'none',
      }}
      className="xl:block"
    >
      {/* ──────────────────────────────────────────────────────
          📌 RIGHT SIDE STICKY AD: Paste your ad HTML BELOW this line!
          Replace this div with your ad container:
      ────────────────────────────────────────────────────── */}
      <div ref={ref} style={{ width: '160px', height: '600px' }} />
      {/* ──────────────────────────────────────────────────────
          END of right ad HTML
      ────────────────────────────────────────────────────── */}
    </div>
  );
}
