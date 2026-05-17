'use client';
import { useEffect } from 'react';

/* ── Vignette (BEST - loads once globally) ── */
export function VignetteAd() {
  useEffect(() => {
    const s = document.createElement('script');
    s.dataset.zone = '9221950';
    s.src = 'https://n6wxm.com/vignette.min.js';
    ([document.documentElement, document.body].filter(Boolean).pop() as HTMLElement).appendChild(s);
  }, []);
  return null;
}

/* ── In-Page Push (loads once globally) ── */
export function InPagePushAd() {
  useEffect(() => {
    const s = document.createElement('script');
    s.dataset.zone = '9221959';
    s.src = 'https://nap5k.com/tag.min.js';
    ([document.documentElement, document.body].filter(Boolean).pop() as HTMLElement).appendChild(s);
  }, []);
  return null;
}

/* ── Social Bar (loads once globally) ── */
export function SocialBarAd() {
  useEffect(() => {
    const s = document.createElement('script');
    s.src = 'https://verticallysaturate.com/24/2e/76/242e76d3d6b9a9a791d9ca9fdffce128.js';
    document.head.appendChild(s);
  }, []);
  return null;
}

/* ── Banner 728x90 (Leaderboard) ── */
export function Banner728x90() {
  useEffect(() => {
    const win = window as any;
    win.atOptions = {
      key: '4f22110b23539aa8545bdc4af62dbe47',
      format: 'iframe',
      height: 90,
      width: 728,
      params: {},
    };
    const s = document.createElement('script');
    s.src = 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js';
    document.getElementById('ad-728x90')?.appendChild(s);
  }, []);
  return (
    <div className="ad-wrap ad-728x90-wrap">
      <div id="ad-728x90" />
    </div>
  );
}

/* ── Banner 300x250 (Rectangle) ── */
export function Banner300x250({ id = 'ad-300x250' }: { id?: string }) {
  useEffect(() => {
    const win = window as any;
    win.atOptions = {
      key: 'e47928d3c730444390ade2bdbbd2ba07',
      format: 'iframe',
      height: 250,
      width: 300,
      params: {},
    };
    const s = document.createElement('script');
    s.src = 'https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js';
    document.getElementById(id)?.appendChild(s);
  }, []);
  return (
    <div className="ad-wrap ad-300x250-wrap">
      <div id={id} />
    </div>
  );
}

/* ── Banner 160x600 (Wide Skyscraper) ── */
export function Banner160x600({ id = 'ad-160x600' }: { id?: string }) {
  useEffect(() => {
    const win = window as any;
    win.atOptions = {
      key: 'a3ca3f48e5849a4068fb64286f5619be',
      format: 'iframe',
      height: 600,
      width: 160,
      params: {},
    };
    const s = document.createElement('script');
    s.src = 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js';
    document.getElementById(id)?.appendChild(s);
  }, []);
  return (
    <div className="ad-wrap ad-160x600-wrap">
      <div id={id} />
    </div>
  );
}

/* ── Native Banner ── */
export function NativeBanner({ id = 'container-62a04801372140a106e46c78da1dbbcd' }: { id?: string }) {
  useEffect(() => {
    const s = document.createElement('script');
    s.async = true;
    s.setAttribute('data-cfasync', 'false');
    s.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js';
    document.getElementById(id)?.parentElement?.appendChild(s);
  }, []);
  return (
    <div className="ad-wrap ad-native-wrap">
      <div id={id} />
    </div>
  );
}
