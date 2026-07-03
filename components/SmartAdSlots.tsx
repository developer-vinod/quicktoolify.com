'use client';
import { useEffect, useRef, useState } from 'react';
import { isAdsEnabled } from '@/components/adHelpers';
import { AD_PROVIDERS, getProvider } from '@/components/adProviders';

type AdType = 'native' | '728x90' | '300x250' | '160x600' | 'socialbar';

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
  const wrapRef = useRef<HTMLDivElement>(null);
  const [cycleKey, setCycleKey] = useState(0);

  // Refresh ad EVERY [refreshInterval] seconds - MAX SPEED!
  useEffect(() => {
    if (!isAdsEnabled()) return;

    const intervalMs = refreshInterval * 1000;
    const interval = setInterval(() => {
      setCycleKey((prev) => prev + 1);
    }, intervalMs);

    return () => clearInterval(interval);
  }, [refreshInterval]);

  // Inject ad when cycleKey changes
  useEffect(() => {
    if (!isAdsEnabled() || !wrapRef.current) return;

    const wrap = wrapRef.current;
    wrap.innerHTML = '';

    let provider;
    if (type === 'socialbar') {
      // Special case for social bar ad
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://verticallysaturate.com/24/2e/76/242e76d3d6b9a9a791d9ca9fdffce128.js';
      wrap.appendChild(script);
      return;
    } else {
      provider = getProvider(type);
    }
    
    if (!provider) return;

    // Create container div with unique key for each cycle
    const container = document.createElement('div');
    container.id = `smart-ad-${type}-${cycleKey}`;
    container.style.width = '100%';
    container.style.minHeight = provider.height ? `${provider.height}px` : '100px';
    wrap.appendChild(container);

    if (provider.isNative) {
      // Native ad script
      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('data-cfasync', 'false');
      script.src = provider.src;
      wrap.appendChild(script);
    } else {
      // Banner ad with atOptions
      const inlineScript = document.createElement('script');
      inlineScript.textContent = `window.atOptions = {
        key: '${provider.key || ''}',
        format: 'iframe',
        height: ${provider.height || 0},
        width: ${provider.width || 0},
        params: {}
      };`;
      wrap.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.async = true;
      invokeScript.src = provider.src;
      wrap.appendChild(invokeScript);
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

  return (
    <div className={`ad-strip ${className}`} style={{ margin: '24px 0', width: '100%' }}>
      <div className="ad-label" style={{ fontSize: '10px', color: '#94a3b8', marginBottom: '8px' }}>Advertisement</div>
      <div
        ref={wrapRef}
        key={cycleKey}
        style={{
          width: '100%',
          minHeight: type === '160x600' ? '600px' : type === '300x250' ? '250px' : type === '728x90' ? '90px' : '120px',
          display: 'block',
          background: 'linear-gradient(135deg, #f8f9fc 0%, #e9ecef 100%)',
          borderRadius: '8px',
          padding: '16px',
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

export default SmartAdSlot;
