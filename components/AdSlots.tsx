'use client';
import { useEffect, useRef } from 'react';

/* ── helper: inject script into a container div ── */
function injectScript(el: HTMLDivElement, src: string, options?: Record<string, any>) {
  if (!el || el.dataset.loaded) return;
  el.dataset.loaded = '1';
  if (options) {
    const inline = document.createElement('script');
    inline.textContent = `window.atOptions = ${JSON.stringify(options)};`;
    el.appendChild(inline);
  }
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  el.appendChild(s);
}

/* ════════════════════════════════════════
   BANNER 728x90 → Replaced with Native Banner (higher CPM)
════════════════════════════════════════ */
export function Banner728({ label = '' }: { label?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const inject = () => {
      if (loaded.current) return;
      loaded.current = true;
      // Native Banner replaces 728x90 for higher CPM
      const s = document.createElement('script');
      s.async = true;
      s.setAttribute('data-cfasync', 'false');
      s.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js';
      wrap.appendChild(s);
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) { inject(); obs.disconnect(); } },
        { rootMargin: '300px' }
      );
      obs.observe(wrap);
      return () => obs.disconnect();
    } else {
      inject();
    }
  }, []);

  return (
    <div className="ad-strip ad-native-strip">
      <div className="ad-label">Advertisement</div>
      <div ref={wrapRef} style={{ minHeight: 100, maxWidth: '100%' }} />
    </div>
  );
}

/* ════════════════════════════════════════
   BANNER 300x250
════════════════════════════════════════ */
export function Banner300({ label = '' }: { label?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const inject = () => {
      if (loaded.current) return;
      loaded.current = true;
      injectScript(wrap, 'https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js', {
        key: 'e47928d3c730444390ade2bdbbd2ba07',
        format: 'iframe', height: 250, width: 300, params: {},
      });
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) { inject(); obs.disconnect(); } },
        { rootMargin: '300px' }
      );
      obs.observe(wrap);
      return () => obs.disconnect();
    } else {
      inject();
    }
  }, []);

  return (
    <div className="ad-strip ad-300-strip">
      <div className="ad-label">Advertisement</div>
      <div ref={wrapRef} style={{ minHeight: 250, width: 300, maxWidth: '100%' }} />
    </div>
  );
}

/* ════════════════════════════════════════
   NATIVE BANNER — supports multiple instances
════════════════════════════════════════ */
export function NativeBanner({ label = '' }: { label?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);
  // Unique container id so multiple instances don't collide
  const containerId = useRef(`container-native-${label || Math.random().toString(36).slice(2)}`);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const inject = () => {
      if (loaded.current) return;
      loaded.current = true;

      // Create the named container div that Adsterra native script targets
      const containerDiv = document.createElement('div');
      // Use a unique container id per instance so multiple native banners work
      containerDiv.id = containerId.current;
      wrap.appendChild(containerDiv);

      const s = document.createElement('script');
      s.async = true;
      s.setAttribute('data-cfasync', 'false');
      s.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js';
      wrap.appendChild(s);
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) { inject(); obs.disconnect(); } },
        { rootMargin: '300px' }
      );
      obs.observe(wrap);
      return () => obs.disconnect();
    } else {
      inject();
    }
  }, []);

  return (
    <div className="ad-strip ad-native-strip">
      <div className="ad-label">Advertisement</div>
      <div ref={wrapRef} style={{ minHeight: 100 }} />
    </div>
  );
}

/* ════════════════════════════════════════
   STICKY LEFT + RIGHT SKYSCRAPERS 160x600
════════════════════════════════════════ */
export function StickyLeftAd() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || loaded.current) return;
    loaded.current = true;
    injectScript(wrap, 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js', {
      key: 'a3ca3f48e5849a4068fb64286f5619be',
      format: 'iframe', height: 600, width: 160, params: {},
    });
  }, []);
  return (
    <div className="sticky-side-ad sticky-left-ad">
      <div ref={wrapRef} style={{ minHeight: 600, width: 160 }} />
    </div>
  );
}

export function StickyRightAd() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || loaded.current) return;
    loaded.current = true;
    injectScript(wrap, 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js', {
      key: 'a3ca3f48e5849a4068fb64286f5619be',
      format: 'iframe', height: 600, width: 160, params: {},
    });
  }, []);
  return (
    <div className="sticky-side-ad sticky-right-ad">
      <div ref={wrapRef} style={{ minHeight: 600, width: 160 }} />
    </div>
  );
}

/* Legacy named exports kept for compatibility */
export function VignetteAd() { return null; }
export function InPagePushAd() { return null; }
export function SocialBarAd() { return null; }
