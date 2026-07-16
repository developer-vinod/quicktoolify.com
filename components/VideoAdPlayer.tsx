'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

let injected = false;

export default function VideoAdPlayer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || injected) return;
    injected = true;
    try {
      const s = document.createElement('script');
      s.settings = {} as any;
      s.src = '//untimely-hello.com/b-X.VRsqdRGOlR0/Y_WMcs/leLm/9/uoZmUkl/kjPwTjYgzKNKzwgS5WOfTwY/tNN/jAM/3GOwDok-5HNAwa';
      s.async = true;
      s.referrerPolicy = 'no-referrer-when-downgrade';
      // append to our fixed container — never use l.parentNode.insertBefore
      document.getElementById('video-ad-container')?.appendChild(s);
    } catch (e) {}
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div
      id="video-ad-container"
      style={{
        position: 'fixed',
        bottom: '16px',
        right: '16px',
        zIndex: 9998,
        width: '300px',
        maxWidth: '90vw',
        pointerEvents: 'auto',
      }}
    />,
    document.body
  );
}
