'use client';
import { useEffect, useRef, useState } from 'react';
import { isAdsEnabled, isNativeBannerEnabled } from '@/components/adHelpers';
import { AD_PROVIDERS } from '@/components/adProviders';

/* Helper to inject script with unique ID to force fresh ad loads */
function injectFreshScript(el: HTMLDivElement, src: string, options?: Record<string, any>, containerId?: string) {
  if (!el) return;
  // Clear previous ad
  el.innerHTML = '';
  
  // Create unique container for this load
  const containerDiv = document.createElement('div');
  if (containerId) containerDiv.id = containerId;
  el.appendChild(containerDiv);
  
  if (options) {
    const inline = document.createElement('script');
    inline.textContent = `window.atOptions = ${JSON.stringify(options)};`;
    containerDiv.appendChild(inline);
  }
  
  const s = document.createElement('script');
  s.async = true;
  if (src.includes('vertically')) s.setAttribute('data-cfasync', 'false');
  s.src = src;
  containerDiv.appendChild(s);
}

/* Fast-cycling base wrapper (reused by all ads!) */
function FastCyclingAd({
  label,
  src,
  options,
  containerId,
  minHeight,
  maxWidth,
  className,
}: {
  label: string;
  src: string;
  options?: Record<string, any>;
  containerId?: string;
  minHeight: number;
  maxWidth?: string;
  className?: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Cycle every 2.5 seconds for fresh impressions!
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % 10); // 10 cycles for extra freshness
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Re-inject ad every time index changes
  useEffect(() => {
    if (wrapRef.current && isAdsEnabled()) {
      injectFreshScript(wrapRef.current, src, options, containerId);
    }
  }, [currentIndex, src, options, containerId]);

  if (!isAdsEnabled()) return null;

  return (
    <div className={className || 'ad-strip'}>
      <div className="ad-label">Advertisement</div>
      <div 
        ref={wrapRef} 
        style={{ 
          minHeight,
          width: '100%',
          ...(maxWidth ? { maxWidth } : {}),
        }} 
      />
    </div>
  );
}

/* BANNER 728x90 (fast cycling!) */
export function Banner728({ label = '' }: { label?: string }) {
  const provider = AD_PROVIDERS['native']; // Use native (higher CPM!)
  return (
    <FastCyclingAd
      label={label}
      src={provider.src}
      minHeight={100}
      maxWidth="100%"
      className="ad-strip ad-native-strip"
      containerId="container-62a04801372140a106e46c78da1dbbcd"
    />
  );
}

/* BANNER 300x250 (fast cycling!) */
export function Banner300({ label = '' }: { label?: string }) {
  const provider = AD_PROVIDERS['300x250'];
  return (
    <FastCyclingAd
      label={label}
      src={provider.src}
      options={{
        key: provider.key,
        format: 'iframe',
        height: provider.height,
        width: provider.width,
        params: {},
      }}
      minHeight={250}
      maxWidth="300px"
      className="ad-strip ad-300-strip"
    />
  );
}

/* NATIVE BANNER (fast cycling!) */
export function NativeBanner({ label = '' }: { label?: string }) {
  const provider = AD_PROVIDERS['native'];
  return (
    <FastCyclingAd
      label={label}
      src={provider.src}
      minHeight={100}
      maxWidth="100%"
      className="ad-strip ad-native-strip"
      containerId="container-62a04801372140a106e46c78da1dbbcd"
    />
  );
}

/* STICKY LEFT 160x600 (fast cycling!) */
export function StickyLeftAd() {
  const provider = AD_PROVIDERS['160x600'];
  return (
    <div className="sticky-side-ad sticky-left-ad">
      <FastCyclingAd
        label="sticky-left"
        src={provider.src}
        options={{
          key: provider.key,
          format: 'iframe',
          height: provider.height,
          width: provider.width,
          params: {},
        }}
        minHeight={600}
        className=""
      />
    </div>
  );
}

/* STICKY RIGHT 160x600 (fast cycling!) */
export function StickyRightAd() {
  const provider = AD_PROVIDERS['160x600'];
  return (
    <div className="sticky-side-ad sticky-right-ad">
      <FastCyclingAd
        label="sticky-right"
        src={provider.src}
        options={{
          key: provider.key,
          format: 'iframe',
          height: provider.height,
          width: provider.width,
          params: {},
        }}
        minHeight={600}
        className=""
      />
    </div>
  );
}

/* VIGNETTE BANNER (Best CPM - keep as-is, no cycling) */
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

/* IN-PAGE PUSH (keep as-is, no cycling) */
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

/* SOCIAL BAR (keep as-is, no cycling) */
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
