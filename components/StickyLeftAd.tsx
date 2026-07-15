'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AD_PLACEMENTS } from '@/lib/hilltopZones';

let scriptInjected = false;

export default function StickyLeftAd() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !ref.current) return;

    try {
      if (!scriptInjected) {
        scriptInjected = true;
        const atOptions = {
          key: AD_PLACEMENTS.stickySidebar.key,
          format: AD_PLACEMENTS.stickySidebar.format,
          height: AD_PLACEMENTS.stickySidebar.height,
          width: AD_PLACEMENTS.stickySidebar.width,
          params: {}
        };
        (window as any).atOptions = atOptions;

        const s = document.createElement('script');
        s.src = AD_PLACEMENTS.stickySidebar.script;
        s.async = true;
        s.referrerPolicy = 'no-referrer-when-downgrade';
        document.body.appendChild(s);
      }
    } catch (e) {
      console.error('StickyLeftAd: failed to inject provider script', e);
    }

    const moveNodeIntoContainer = (node: HTMLElement) => {
      if (!ref.current || !node.parentElement) return;

      if (node.tagName === 'IFRAME') {
        const iframe = node as HTMLIFrameElement;
        if (iframe.src && iframe.src.includes(AD_PLACEMENTS.stickySidebar.key)) {
          ref.current.appendChild(iframe);
          iframe.classList.add('sticky-left-ad');
          iframe.style.width = AD_PLACEMENTS.stickySidebar.width + 'px';
          iframe.style.height = AD_PLACEMENTS.stickySidebar.height + 'px';
          iframe.style.position = 'relative';
          iframe.style.left = '0';
          iframe.style.top = '0';
          iframe.style.transform = 'none';
          return true;
        }
      }

      if (node.querySelector) {
        const childIframe = node.querySelector(`iframe[src*="${AD_PLACEMENTS.stickySidebar.key}"]`) as HTMLIFrameElement | null;
        if (childIframe) {
          ref.current.appendChild(node);
          node.classList.add('sticky-left-ad');
          childIframe.classList.add('sticky-left-ad');
          node.style.width = AD_PLACEMENTS.stickySidebar.width + 'px';
          node.style.height = AD_PLACEMENTS.stickySidebar.height + 'px';
          node.style.position = 'relative';
          node.style.left = '0';
          node.style.top = '0';
          node.style.transform = 'none';
          return true;
        }
      }

      return false;
    };

    const scanExisting = () => {
      try {
        const nodes = Array.from(document.body.querySelectorAll<HTMLElement>('iframe[src*="verticallysaturate.com"], div[id^="adstera-"], .tad-wrap, .tad-container'));
        nodes.forEach((n) => {
          try { moveNodeIntoContainer(n); } catch (e) { /* ignore individual node errors */ }
        });
      } catch (e) {
        console.error('StickyLeftAd: scanExisting failed', e);
      }
    };

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of Array.from(m.addedNodes)) {
          if (!(node instanceof HTMLElement)) continue;
          try {
            moveNodeIntoContainer(node);
          } catch (e) {
            // ignore
          }
        }
      }
    });

    scanExisting();
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div
      className="sticky-left-ad-portal lg:block"
      style={{
        position: 'fixed',
        left: '12px',
        top: '50%',
        bottom: 'auto',
        transform: 'translateY(-50%)',
        zIndex: 2147483647,
        backgroundColor: 'transparent',
        padding: '4px',
        pointerEvents: 'none',
        willChange: 'transform',
      }}
    >
      <div ref={ref} className="sticky-left-ad-inner" style={{ width: `${AD_PLACEMENTS.stickySidebar.width}px`, height: `${AD_PLACEMENTS.stickySidebar.height}px`, pointerEvents: 'auto' }} />
    </div>,
    document.body
  );
}
