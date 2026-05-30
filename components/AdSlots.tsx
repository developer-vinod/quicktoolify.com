'use client';
import { useEffect, useId } from 'react';

/* ── helper: inject script into a container div ── */
function injectScript(containerId: string, src: string, options?: Record<string, any>) {
  const el = document.getElementById(containerId);
  if (!el || el.dataset.loaded) return;
  el.dataset.loaded = '1';
  if (options) (window as any).atOptions = options;
  const s = document.createElement('script');
  s.src = src;
  el.appendChild(s);
}

/* ════════════════════════════════════════
   GLOBAL ADS — mount once
════════════════════════════════════════ */
export function VignetteAd() {
  useEffect(() => {
    if ((window as any).__vignetteLoaded) return;
    (window as any).__vignetteLoaded = true;
    const s = document.createElement('script');
    s.dataset.zone = '9221950';
    s.src = 'https://n6wxm.com/vignette.min.js';
    document.body.appendChild(s);
  }, []);
  return null;
}

export function InPagePushAd() {
  useEffect(() => {
    if ((window as any).__inpagePushLoaded) return;
    (window as any).__inpagePushLoaded = true;
    const s = document.createElement('script');
    s.dataset.zone = '9221959';
    s.src = 'https://nap5k.com/tag.min.js';
    document.body.appendChild(s);
  }, []);
  return null;
}

export function SocialBarAd() {
  useEffect(() => {
    if ((window as any).__socialBarLoaded) return;
    (window as any).__socialBarLoaded = true;
    const s = document.createElement('script');
    s.src = 'https://verticallysaturate.com/24/2e/76/242e76d3d6b9a9a791d9ca9fdffce128.js';
    document.head.appendChild(s);
  }, []);
  return null;
}

/* ════════════════════════════════════════
   STICKY LEFT + RIGHT SKYSCRAPERS 160x600
════════════════════════════════════════ */
export function StickyLeftAd() {
  useEffect(() => {
    injectScript('sticky-left-ad', 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js', {
      key: 'a3ca3f48e5849a4068fb64286f5619be',
      format: 'iframe', height: 600, width: 160, params: {},
    });
  }, []);
  return (
    <div className="sticky-side-ad sticky-left-ad">
      <div id="sticky-left-ad" />
    </div>
  );
}

export function StickyRightAd() {
  useEffect(() => {
    injectScript('sticky-right-ad', 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js', {
      key: 'a3ca3f48e5849a4068fb64286f5619be',
      format: 'iframe', height: 600, width: 160, params: {},
    });
  }, []);
  return (
    <div className="sticky-side-ad sticky-right-ad">
      <div id="sticky-right-ad" />
    </div>
  );
}

/* ════════════════════════════════════════
   BANNER 728x90 — unique ID each render
════════════════════════════════════════ */
export function Banner728({ label = '' }: { label?: string }) {
  const uid = `ad728-${label || Math.random().toString(36).slice(2, 7)}`;
  useEffect(() => {
    injectScript(uid, 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js', {
      key: '4f22110b23539aa8545bdc4af62dbe47',
      format: 'iframe', height: 90, width: 728, params: {},
    });
  }, [uid]);
  return (
    <div className="ad-strip ad-728-strip">
      <div className="ad-label">Advertisement</div>
      <div id={uid} />
    </div>
  );
}

/* ════════════════════════════════════════
   BANNER 300x250 — unique ID each render
════════════════════════════════════════ */
export function Banner300({ label = '' }: { label?: string }) {
  const uid = `ad300-${label || Math.random().toString(36).slice(2, 7)}`;
  useEffect(() => {
    injectScript(uid, 'https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js', {
      key: 'e47928d3c730444390ade2bdbbd2ba07',
      format: 'iframe', height: 250, width: 300, params: {},
    });
  }, [uid]);
  return (
    <div className="ad-strip ad-300-strip">
      <div className="ad-label">Advertisement</div>
      <div id={uid} />
    </div>
  );
}

/* ════════════════════════════════════════
   NATIVE BANNER — unique ID each render
════════════════════════════════════════ */
export function NativeBanner({ label = '' }: { label?: string }) {
  const uid = `adnative-${label || Math.random().toString(36).slice(2, 7)}`;
  useEffect(() => {
    const el = document.getElementById(uid);
    if (!el || el.dataset.loaded) return;
    el.dataset.loaded = '1';
    const s = document.createElement('script');
    s.async = true;
    s.setAttribute('data-cfasync', 'false');
    s.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js';
    el.appendChild(s);
  }, [uid]);
  return (
    <div className="ad-strip ad-native-strip">
      <div className="ad-label">Advertisement</div>
      <div id={uid} />
    </div>
  );
}
