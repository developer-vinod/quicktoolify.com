'use client';
import { useEffect, useRef } from 'react';

function injectBanner(el: HTMLDivElement, key: string, w: number, h: number) {
  if (el.dataset.injected) return;
  el.dataset.injected = '1';
  setTimeout(() => {
    const opts = document.createElement('script');
    opts.text = `atOptions={'key':'${key}','format':'iframe','height':${h},'width':${w},'params':{}};`;
    const src = document.createElement('script');
    src.src = `https://verticallysaturate.com/${key}/invoke.js`;
    src.async = true;
    src.referrerPolicy = 'no-referrer-when-downgrade';
    el.appendChild(opts);
    el.appendChild(src);
  }, 200);
}

// ── AD 1: After Hero — 728x90 desktop / 320x50 mobile ──────────────────────
export function AdAfterHero() {
  const deskRef = useRef<HTMLDivElement>(null);
  const mobRef  = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (deskRef.current) injectBanner(deskRef.current, '4f22110b23539aa8545bdc4af62dbe47', 728, 90);
    if (mobRef.current)  injectBanner(mobRef.current,  'c58ef0fd279e9400f9a596e69bc83225', 320, 50);
  }, []);
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
      <div ref={deskRef} className="hidden md:block" style={{ width: '728px', maxWidth: '100%', minHeight: '90px' }} />
      <div ref={mobRef}  className="block md:hidden" style={{ width: '320px', maxWidth: '100%', minHeight: '50px' }} />
    </div>
  );
}

// ── AD 2: After "How It Works" (Section 2) — 300x250 centered ──────────────
export function AdAfterHowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) injectBanner(ref.current, 'a3ca3f48e5849a4068fb64286f5619be', 160, 300);
  }, []);
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '20px 0' }}>
      <div ref={ref} style={{ width: '160px', minHeight: '300px' }} />
    </div>
  );
}

// ── AD 3: Between Sections1 & Sections2 — 728x90 desktop / 320x50 mobile ──
export function AdBetween1and2() {
  const deskRef = useRef<HTMLDivElement>(null);
  const mobRef  = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (deskRef.current) injectBanner(deskRef.current, '4f22110b23539aa8545bdc4af62dbe47', 728, 90);
    if (mobRef.current)  injectBanner(mobRef.current,  'c58ef0fd279e9400f9a596e69bc83225', 320, 50);
  }, []);
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
      <div ref={deskRef} className="hidden md:block" style={{ width: '728px', maxWidth: '100%', minHeight: '90px' }} />
      <div ref={mobRef}  className="block md:hidden" style={{ width: '320px', maxWidth: '100%', minHeight: '50px' }} />
    </div>
  );
}

// ── AD 4: Native Banner — injected by Footer.tsx above footer ───────────────
// (no component needed here — handled in Footer.tsx)

// ── In-Page Push — global floating notification ─────────────────────────────
function AdInPagePush() {
  useEffect(() => {
    if (document.getElementById('inpage-push-loaded')) return;
    const marker = document.createElement('span');
    marker.id = 'inpage-push-loaded';
    document.body.appendChild(marker);
    try {
      const s = document.createElement('script');
      s.dataset.zone = '9221959';
      s.src = 'https://nap5k.com/tag.min.js';
      document.body.appendChild(s);
    } catch (e) {}
  }, []);
  return null;
}

export default function HomepageAds() {
  return <AdInPagePush />;
}
