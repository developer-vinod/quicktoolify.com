'use client';
import { useEffect, useRef, useState } from 'react';
import { isAdsEnabled } from '@/components/adHelpers';

type AdType = 'native' | '728x90' | '300x250' | '160x600' | 'socialbar' | 'inpagepush' | 'vignette' | '468x60' | '320x50' | '250x300';

interface SmartAdSlotProps {
  type: AdType;
  label?: string;
  className?: string;
  refreshInterval?: number; // in seconds, default 1 for MAX impressions
}

/**
 * SmartAdSlot: ULTRA FAST REFRESH for maximum impression count
 * - 1 second default refresh
 * - Keeps ads in same box, no external effects
 * - Rapid cycling for maximum ad network impressions
 */
export function SmartAdSlot({
  type,
  label = '',
  className = '',
  refreshInterval = 1,
}: SmartAdSlotProps) {
  const [cycleKey, setCycleKey] = useState(0);
  const adContainerRef = useRef<HTMLDivElement>(null);

  // Refresh ad EVERY [refreshInterval] seconds - MAX SPEED!
  useEffect(() => {
    if (!isAdsEnabled() || refreshInterval <= 0) return;

    const intervalMs = refreshInterval * 1000;
    const interval = setInterval(() => {
      setCycleKey((prev) => prev + 1);
    }, intervalMs);

    return () => clearInterval(interval);
  }, [refreshInterval]);

  // Re-inject ads when cycleKey changes
  useEffect(() => {
    if (!isAdsEnabled() || !adContainerRef.current) return;

    const container = adContainerRef.current;
    // Clear existing content
    container.innerHTML = '';

    // Cache busting parameter to force reload on every refresh
    const cacheBust = `cb=${Date.now()}`;

    // Inject scripts manually for proper execution
    const adsterraNativeKey = process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_KEY || '62a04801372140a106e46c78da1dbbcd';
    const adsterra728x90Key = process.env.NEXT_PUBLIC_ADSTERRA_728x90_KEY || '4f22110b23539aa8545bdc4af62dbe47';
    const adsterra300x250Key = process.env.NEXT_PUBLIC_ADSTERRA_300x250_KEY || 'e47928d3c730444390ade2bdbbd2ba07';
    const adsterra160x600Key = process.env.NEXT_PUBLIC_ADSTERRA_160x600_KEY || 'a3ca3f48e5849a4068fb64286f5619be';
    const adsterra468x60Key = process.env.NEXT_PUBLIC_ADSTERRA_468x60_KEY || 'd22f45e1e6e7f910e37e1864d9a1590b';
    const adsterra320x50Key = process.env.NEXT_PUBLIC_ADSTERRA_320x50_KEY || 'c58ef0fd279e9400f9a596e69bc83225';
    const adsterra250x300Key = process.env.NEXT_PUBLIC_ADSTERRA_250x300_KEY || 'e47928d3c730444390ade2bdbbd2ba07'; // reusing 300x250 key for 250x300
    const monetagInpagepushZone = process.env.NEXT_PUBLIC_MONETAG_INPAGEPUSH_ZONE || '9221959';
    const monetagVignetteZone = process.env.NEXT_PUBLIC_MONETAG_VIGNETTE_ZONE || '9221950';

    if (type === 'native') {
      const adContainerDiv = document.createElement('div');
      adContainerDiv.id = `container-${adsterraNativeKey}`;
      container.appendChild(adContainerDiv);

      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('data-cfasync', 'false');
      script.src = `https://verticallysaturate.com/${adsterraNativeKey}/invoke.js?${cacheBust}`;
      container.appendChild(script);
    } else if (type === '728x90') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = `window.atOptions = { key: '${adsterra728x90Key}', format: 'iframe', height: 90, width: 728, params: {} };`;
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.async = true;
      invokeScript.src = `https://verticallysaturate.com/${adsterra728x90Key}/invoke.js?${cacheBust}`;
      container.appendChild(invokeScript);
    } else if (type === '300x250') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = `window.atOptions = { key: '${adsterra300x250Key}', format: 'iframe', height: 250, width: 300, params: {} };`;
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.async = true;
      invokeScript.src = `https://verticallysaturate.com/${adsterra300x250Key}/invoke.js?${cacheBust}`;
      container.appendChild(invokeScript);
    } else if (type === '160x600') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = `window.atOptions = { key: '${adsterra160x600Key}', format: 'iframe', height: 600, width: 160, params: {} };`;
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.async = true;
      invokeScript.src = `https://verticallysaturate.com/${adsterra160x600Key}/invoke.js?${cacheBust}`;
      container.appendChild(invokeScript);
    } else if (type === 'socialbar') {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://verticallysaturate.com/24/2e/76/242e76d3d6b9a9a791d9ca9fdffce128.js?${cacheBust}`;
      container.appendChild(script);
    } else if (type === 'inpagepush') {
      // Monetag In-Page Push
      const script = document.createElement('script');
      script.dataset.zone = monetagInpagepushZone;
      script.src = `https://nap5k.com/tag.min.js?${cacheBust}`;
      container.appendChild(script);
    } else if (type === 'vignette') {
      // Monetag Vignette Banner
      const script = document.createElement('script');
      script.dataset.zone = monetagVignetteZone;
      script.src = `https://n6wxm.com/vignette.min.js?${cacheBust}`;
      container.appendChild(script);
    } else if (type === '468x60') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = `window.atOptions = { key: '${adsterra468x60Key}', format: 'iframe', height: 60, width: 468, params: {} };`;
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.async = true;
      invokeScript.src = `https://verticallysaturate.com/${adsterra468x60Key}/invoke.js?${cacheBust}`;
      container.appendChild(invokeScript);
    } else if (type === '320x50') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = `window.atOptions = { key: '${adsterra320x50Key}', format: 'iframe', height: 50, width: 320, params: {} };`;
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.async = true;
      invokeScript.src = `https://verticallysaturate.com/${adsterra320x50Key}/invoke.js?${cacheBust}`;
      container.appendChild(invokeScript);
    } else if (type === '250x300') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = `window.atOptions = { key: '${adsterra250x300Key}', format: 'iframe', height: 300, width: 250, params: {} };`;
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.async = true;
      invokeScript.src = `https://verticallysaturate.com/${adsterra250x300Key}/invoke.js?${cacheBust}`;
      container.appendChild(invokeScript);
    }
  }, [cycleKey, type]);

  if (!isAdsEnabled()) {
    return (
      <div className={`simple-ad-wrap ${className}`} style={{
        width: '100%',
        minHeight: '90px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f8f9fc',
        borderRadius: '8px',
        margin: '8px 0'
      }}>
        <span style={{ color: '#94a3b8', fontSize: '12px' }}>Ad Preview — {type}</span>
      </div>
    );
  }

  // Special styling for 160x600 skyscraper ads (no margin, fixed size)
  if (type === '160x600') {
    return (
      <div className={className} style={{ width: '160px', height: '600px' }}>
        <div
          ref={adContainerRef}
          style={{
            width: '160px',
            height: '600px',
            display: 'block',
            background: 'linear-gradient(135deg, #f8f9fc 0%, #e9ecef 100%)',
            borderRadius: '8px'
          }}
        />
      </div>
    );
  }

  // Default styling for other ad types
  return (
    <div className={`ad-strip ${className}`} style={{ margin: type === 'native' ? '0' : '24px 0', width: '100%' }}>
      {type !== 'native' && (
        <div className="ad-label" style={{ fontSize: '10px', color: '#94a3b8', marginBottom: '8px' }}>Advertisement</div>
      )}
      <div
        ref={adContainerRef}
        style={{
          width: '100%',
          minHeight: type === '300x250' ? '250px' : type === '250x300' ? '300px' : type === '728x90' ? '90px' : type === '468x60' ? '60px' : type === '320x50' ? '50px' : type === 'native' ? 'auto' : '120px',
          display: 'block',
          background: type === 'native' ? 'transparent' : 'linear-gradient(135deg, #f8f9fc 0%, #e9ecef 100%)',
          borderRadius: type === 'native' ? '0' : '8px',
          padding: type === 'native' ? '0' : '16px',
          boxSizing: 'border-box'
        }}
      />
    </div>
  );
}

/**
 * SmartNativeBanner: ULTRA FAST native banner (1 sec refresh)
 */
export function SmartNativeBanner({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="native" label={label} className={className} refreshInterval={1} />;
}

/**
 * Smart300x250: Fast sidebar banner (1 sec refresh)
 */
export function Smart300x250({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="300x250" label={label} className={className} refreshInterval={1} />;
}

/**
 * Smart728x90: Fast top/bottom banner (1 sec refresh)
 */
export function Smart728x90({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="728x90" label={label} className={className} refreshInterval={1} />;
}

/**
 * Smart160x600: Fast sticky sidebar banner (1.4 sec refresh for ~7 impressions in 10 sec)
 */
export function Smart160x600({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="160x600" label={label} className={className} refreshInterval={1.4} />;
}

/**
 * SmartSocialBar: ULTRA FAST social bar (2 sec refresh)
 */
export function SmartSocialBar({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="socialbar" label={label} className={className} refreshInterval={2} />;
}

/**
 * SmartInPagePush: Monetag In-Page Push ad (no refresh, managed by Monetag)
 */
export function SmartInPagePush({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="inpagepush" label={label} className={className} refreshInterval={0} />;
}

/**
 * SmartVignette: Monetag Vignette Banner (no refresh, managed by Monetag)
 */
export function SmartVignette({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="vignette" label={label} className={className} refreshInterval={0} />;
}

/**
 * Smart468x60: Fast 468x60 banner (1 sec refresh)
 */
export function Smart468x60({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="468x60" label={label} className={className} refreshInterval={1} />;
}

/**
 * Smart320x50: Fast 320x50 mobile banner (1 sec refresh)
 */
export function Smart320x50({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="320x50" label={label} className={className} refreshInterval={1} />;
}

/**
 * Smart250x300: Fast 250x300 banner (1 sec refresh)
 */
export function Smart250x300({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="250x300" label={label} className={className} refreshInterval={1} />;
}

export default SmartAdSlot;
