'use client';
import { useEffect } from 'react';

export default function GlobalAds() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ((window as any).__adsLoaded) return;
    (window as any).__adsLoaded = true;

    function addScript(src: string, attrs?: Record<string, string>) {
      try {
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.referrerPolicy = 'no-referrer-when-downgrade';
        if (attrs) Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
        document.body.appendChild(s);
      } catch (e) {}
    }

    // 1. Social Bar
    addScript('https://verticallysaturate.com/24/2e/76/242e76d3d6b9a9a791d9ca9fdffce128.js');

    // 2. Vignette Banner
    try {
      const s = document.createElement('script');
      s.dataset.zone = '9221950';
      s.src = 'https://n6wxm.com/vignette.min.js';
      document.body.appendChild(s);
    } catch (e) {}

    // 3. In-Page Push
    try {
      const s = document.createElement('script');
      s.dataset.zone = '9221959';
      s.src = 'https://nap5k.com/tag.min.js';
      document.body.appendChild(s);
    } catch (e) {}

    // 7. Onclick Popunder
    addScript('https://verticallysaturate.com/1c/0a/bd/1c0abda07f934dd231e21613cdbe9113.js');

  }, []);

  return null;
}
