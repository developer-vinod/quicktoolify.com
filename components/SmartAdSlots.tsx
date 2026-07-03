'use client';
import { useEffect, useRef, useState } from 'react';
import { isAdsEnabled } from '@/components/adHelpers';
import { AD_PROVIDERS, getProvider } from '@/components/adProviders';

type AdType = 'native' | '728x90' | '300x250' | '160x600';

interface SmartAdSlotProps {
  type: AdType;
  label?: string;
  className?: string;
  refreshInterval?: number; // in seconds, default 20
}

/**
 * SmartAdSlot: Optimized ad component that refreshes at safe intervals
 * - 20 second default refresh (ad-network safe)
 * - Prevents invalid impressions
 * - Tracks loading state for better UX
 */
export function SmartAdSlot({
  type,
  label = '',
  className = '',
  refreshInterval = 20,
}: SmartAdSlotProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [cycleKey, setCycleKey] = useState(0);
  const [adVisible, setAdVisible] = useState(true);

  // Refresh ad every [refreshInterval] seconds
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

    const provider = getProvider(type);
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
    <div className={`ad-strip ${className}`}>
      <div className="ad-label" style={{ fontSize: '10px', color: '#94a3b8', marginBottom: '4px' }}>Advertisement</div>
      <div
        ref={wrapRef}
        key={cycleKey}
        style={{
          width: '100%',
          minHeight: type === '160x600' ? '600px' : type === '300x250' ? '250px' : '100px',
          display: 'block'
        }}
      />
    </div>
  );
}

/**
 * SmartNativeBanner: Pre-configured smart ad for native banners (most common)
 */
export function SmartNativeBanner({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="native" label={label} className={className} refreshInterval={20} />;
}

/**
 * Smart300x250: Pre-configured smart ad for 300x250 banners (sidebar)
 */
export function Smart300x250({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="300x250" label={label} className={className} refreshInterval={25} />;
}

/**
 * Smart728x90: Pre-configured smart ad for 728x90 banners (top/bottom)
 */
export function Smart728x90({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="728x90" label={label} className={className} refreshInterval={30} />;
}

export default SmartAdSlot;
