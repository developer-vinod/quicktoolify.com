'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AD_PLACEMENTS } from '@/lib/hilltopZones';

let scriptInjected = false;

export default function StickyLeftAd() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || scriptInjected) return;
    scriptInjected = true;

    (window as any).atOptions = {
      key: AD_PLACEMENTS.stickySidebar.key,
      format: AD_PLACEMENTS.stickySidebar.format,
      height: AD_PLACEMENTS.stickySidebar.height,
      width: AD_PLACEMENTS.stickySidebar.width,
      params: {}
    };

    const s = document.createElement('script');
    s.src = AD_PLACEMENTS.stickySidebar.script;
    s.async = true;
    s.referrerPolicy = 'no-referrer-when-downgrade';
    document.getElementById('sticky-left-ad-container')?.appendChild(s);
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div
      id="sticky-left-ad-container"
      style={{
        position: 'fixed',
        left: '12px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 9999,
        width: `${AD_PLACEMENTS.stickySidebar.width}px`,
        height: `${AD_PLACEMENTS.stickySidebar.height}px`,
        pointerEvents: 'auto',
      }}
    />,
    document.body
  );
}
