'use client';
import { useEffect, useRef } from 'react';

// ── Utility: inject atOptions + invoke script into a container div ──────────
function injectBannerAd(container: HTMLElement, key: string, width: number, height: number) {
  if (container.dataset.injected) return;
  container.dataset.injected = '1';

  const opts = document.createElement('script');
  opts.text = `atOptions={'key':'${key}','format':'iframe','height':${height},'width':${width},'params':{}};`;
  const src = document.createElement('script');
  src.src = `https://verticallysaturate.com/${key}/invoke.js`;
  src.async = true;
  src.referrerPolicy = 'no-referrer-when-downgrade';
  container.appendChild(opts);
  container.appendChild(src);
}

// ── AD 1: After Hero — 728x90 desktop / 320x50 mobile ──────────────────────
export function AdAfterHero() {
  const desktopRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (desktopRef.current) injectBannerAd(desktopRef.current, '4f22110b23539aa8545bdc4af62dbe47', 728, 90);
    if (mobileRef.current)  injectBannerAd(mobileRef.current,  'c58ef0fd279e9400f9a596e69bc83225', 320, 50);
  }, []);

  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '12px 0', background: 'transparent' }}>
      {/* Desktop 728x90 */}
      <div ref={desktopRef} className="hidden md:block" style={{ width: '728px', height: '90px', maxWidth: '100%' }} />
      {/* Mobile 320x50 */}
      <div ref={mobileRef} className="block md:hidden" style={{ width: '320px', height: '50px', maxWidth: '100%' }} />
    </div>
  );
}

// ── AD 2: Native Banner — between sections (full width) ─────────────────────
export function AdBetween1and2() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || ref.current.dataset.injected) return;
    ref.current.dataset.injected = '1';
    const s = document.createElement('script');
    s.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js';
    s.async = true;
    s.setAttribute('data-cfasync', 'false');
    s.referrerPolicy = 'no-referrer-when-downgrade';
    ref.current.appendChild(s);
  }, []);

  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
      <div
        ref={ref}
        id="container-62a04801372140a106e46c78da1dbbcd"
        style={{ width: '100%', maxWidth: '900px', minHeight: '120px' }}
      />
    </div>
  );
}

// ── AD 3: In-Page Push — after categories section ───────────────────────────
export function AdInPagePush() {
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
  return null; // renders as floating push notification — no container needed
}

// ── Default export — mounts all global homepage ad scripts once ─────────────
export default function HomepageAds() {
  return <AdInPagePush />;
}
