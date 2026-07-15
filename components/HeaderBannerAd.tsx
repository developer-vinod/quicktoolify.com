'use client';
import { useEffect, useRef, useState } from 'react';

export default function HeaderBannerAd() {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    console.debug('HeaderBannerAd mounting');

    ref.current.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.width = '728';
    iframe.height = '90';
    iframe.frameBorder = '0';
    iframe.scrolling = 'no';
    iframe.style.border = '0';
    iframe.style.overflow = 'hidden';
    iframe.style.maxWidth = '100%';
    iframe.sandbox.add('allow-scripts');
    iframe.sandbox.add('allow-same-origin');
    iframe.dataset.ad = 'header-728x90-iframe';

    const onLoad = () => {
      console.debug('HeaderBannerAd iframe loaded');
      setFilled(true);
    };
    iframe.addEventListener('load', onLoad);

    ref.current.appendChild(iframe);

    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) {
      console.error('HeaderBannerAd iframe document unavailable');
      setFilled(false);
      return;
    }

    doc.open();
    doc.write(`<!DOCTYPE html><html><head><base target="_blank"></head><body style="margin:0;padding:0;overflow:hidden;">
      <script>window.atOptions = { key: '4f22110b23539aa8545bdc4af62dbe47', format: 'iframe', height: 90, width: 728, params: {} };</script>
      <script src="https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js"></script>
    </body></html>`);
    doc.close();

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
