'use client';
import { useEffect, useRef } from 'react';
import { isAdsEnabled } from '@/components/adHelpers';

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
    if (!isAdsEnabled()) return;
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

  if (!isAdsEnabled()) return null;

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
    if (!isAdsEnabled()) return;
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

  if (!isAdsEnabled()) return null;

  return (
    <div className="ad-strip ad-300-strip">
      <div className="ad-label">Advertisement</div>
      <div ref={wrapRef} style={{ minHeight: 250, width: 300, maxWidth: '100%' }} />
    </div>
  );
}

/* ════════════════════════════════════════
   NATIVE BANNER — Adsterra format with correct container ID
════════════════════════════════════════ */
export function NativeBanner({ label = '' }: { label?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);
  // CRITICAL: Use EXACT container ID that Adsterra script expects
  const containerId = useRef('container-62a04801372140a106e46c78da1dbbcd');

  useEffect(() => {
    if (!isAdsEnabled()) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    const inject = () => {
      if (loaded.current) return;
      loaded.current = true;

      // Create the container div with EXACT ID Adsterra expects
      const containerDiv = document.createElement('div');
      containerDiv.id = containerId.current;
      wrap.appendChild(containerDiv);

      // Inject the Adsterra script with correct format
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

  if (!isAdsEnabled()) return null;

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
    if (!isAdsEnabled()) return;
    const wrap = wrapRef.current;
    if (!wrap || loaded.current) return;
    loaded.current = true;
    injectScript(wrap, 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js', {
      key: 'a3ca3f48e5849a4068fb64286f5619be',
      format: 'iframe', height: 600, width: 160, params: {},
    });
  }, []);
  if (!isAdsEnabled()) return null;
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
    if (!isAdsEnabled()) return;
    const wrap = wrapRef.current;
    if (!wrap || loaded.current) return;
    loaded.current = true;
    injectScript(wrap, 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js', {
      key: 'a3ca3f48e5849a4068fb64286f5619be',
      format: 'iframe', height: 600, width: 160, params: {},
    });
  }, []);
  if (!isAdsEnabled()) return null;
  return (
    <div className="sticky-side-ad sticky-right-ad">
      <div ref={wrapRef} style={{ minHeight: 600, width: 160 }} />
    </div>
  );
}

/* ════════════════════════════════════════
   VIGNETTE BANNER — Best CPM format ($2-8)
════════════════════════════════════════ */
export function VignetteBanner({ label = '' }: { label?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    if (!isAdsEnabled()) return;
    const wrap = wrapRef.current;
    if (!wrap || loaded.current) return;
    loaded.current = true;

    const script = document.createElement('script');
    script.textContent = `
      (function(s){
        s.dataset.zone='9221950';
        s.src='https://n6wxm.com/vignette.min.js';
      })([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))
    `;
    wrap.appendChild(script);
  }, []);

  if (!isAdsEnabled()) return null;

  return <div ref={wrapRef} style={{ minHeight: 50 }} />;
}

/* ════════════════════════════════════════
   IN-PAGE PUSH — Sticky format ($0.5-3)
════════════════════════════════════════ */
export function InPagePushAd({ label = '' }: { label?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    if (!isAdsEnabled()) return;
    const wrap = wrapRef.current;
    if (!wrap || loaded.current) return;
    loaded.current = true;

    const script = document.createElement('script');
    script.textContent = `
      (function(s){
        s.dataset.zone='9221959';
        s.src='https://nap5k.com/tag.min.js';
      })([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))
    `;
    wrap.appendChild(script);
  }, []);

  if (!isAdsEnabled()) return null;

  return <div ref={wrapRef} style={{ minHeight: 50 }} />;
}

/* ════════════════════════════════════════
   SOCIAL BAR — Sidebar format
════════════════════════════════════════ */
export function SocialBarAd({ label = '' }: { label?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    if (!isAdsEnabled()) return;
    const wrap = wrapRef.current;
    if (!wrap || loaded.current) return;
    loaded.current = true;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://verticallysaturate.com/24/2e/76/242e76d3d6b9a9a791d9ca9fdffce128.js';
    wrap.appendChild(script);
  }, []);

  if (!isAdsEnabled()) return null;

  return <div ref={wrapRef} style={{ minHeight: 50 }} />;
}

/* Legacy named exports kept for compatibility */
export function VignetteAd() { return null; }
