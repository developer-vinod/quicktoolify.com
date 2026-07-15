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

    // Observe the DOM for provider-inserted ad wrappers / iframes and move them
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of Array.from(m.addedNodes)) {
          try {
            if (!(node instanceof HTMLElement)) continue;

            // direct iframe (provider script may create an iframe)
            if (node.tagName === 'IFRAME') {
              const iframe = node as HTMLIFrameElement;
              if (iframe.src && iframe.src.includes('verticallysaturate.com')) {
                // move iframe into our container
                ref.current!.appendChild(iframe);
                iframe.style.width = AD_PLACEMENTS.stickySidebar.width + 'px';
                iframe.style.height = AD_PLACEMENTS.stickySidebar.height + 'px';
                iframe.style.position = 'relative';
                continue;
              }
            }

            // provider wrappers which may contain the iframe
            if (node.querySelector) {
              const childIframe = node.querySelector('iframe[src*="verticallysaturate.com"]') as HTMLIFrameElement | null;
              if (childIframe) {
                ref.current!.appendChild(node);
                node.style.width = AD_PLACEMENTS.stickySidebar.width + 'px';
                node.style.height = AD_PLACEMENTS.stickySidebar.height + 'px';
                node.style.position = 'relative';
                continue;
              }
            }
          } catch (e) {
            // ignore
          }
        }
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div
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
        display: 'block',
        willChange: 'transform',
      }}
      className="lg:block"
    >
      <div ref={ref} style={{ width: `${AD_PLACEMENTS.stickySidebar.width}px`, height: `${AD_PLACEMENTS.stickySidebar.height}px`, pointerEvents: 'auto' }} />
    </div>,
    document.body
  );
}
