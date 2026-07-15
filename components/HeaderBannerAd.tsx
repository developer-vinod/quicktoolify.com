'use client';
import { useEffect, useRef, useState } from 'react';

export default function HeaderBannerAd() {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    console.debug('HeaderBannerAd mounting');

    let iframe: HTMLIFrameElement | null = null;
    const onLoad = () => {
      console.debug('HeaderBannerAd iframe loaded');
      setFilled(true);
    };

    try {
      ref.current.innerHTML = '';
      iframe = document.createElement('iframe');
      iframe.width = '728';
      iframe.height = '90';
      iframe.frameBorder = '0';
      iframe.scrolling = 'no';
      iframe.style.border = '0';
      iframe.style.overflow = 'hidden';
      iframe.style.maxWidth = '100%';
      // Safer sandbox: allow-scripts but do NOT allow-same-origin to prevent escapes
      iframe.sandbox.add('allow-scripts');
      iframe.dataset.ad = 'header-728x90-iframe';

      iframe.addEventListener('load', onLoad);

      const inner = `<!DOCTYPE html><html><head><base target="_blank"></head><body style="margin:0;padding:0;overflow:hidden;">
      <script>window.atOptions = { key: '4f22110b23539aa8545bdc4af62dbe47', format: 'iframe', height: 90, width: 728, params: {} };</script>
      <script src="https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js"></script>
    </body></html>`;

      // Use srcdoc to avoid accessing contentDocument (prevents cross-origin issues)
      iframe.srcdoc = inner;
      ref.current.appendChild(iframe);
    } catch (err) {
      console.error('HeaderBannerAd failed to create iframe safely', err);
      setFilled(false);
      return;
    }

    return () => {
      iframe.removeEventListener('load', onLoad);
    };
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

