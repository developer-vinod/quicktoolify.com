'use client';
import { useEffect, useRef, useState } from 'react';
import { isAdsEnabled } from '@/components/adHelpers';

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
  const [cycleKey, setCycleKey] = useState(0);
  const adContainerRef = useRef<HTMLDivElement>(null);

  // Refresh ad EVERY [refreshInterval] seconds - MAX SPEED!
  useEffect(() => {
    if (!isAdsEnabled()) return;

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
    if (type === 'native') {
      const adContainerDiv = document.createElement('div');
      adContainerDiv.id = 'container-62a04801372140a106e46c78da1dbbcd';
      container.appendChild(adContainerDiv);

      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('data-cfasync', 'false');
      script.src = `https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js?${cacheBust}`;
      container.appendChild(script);
    } else if (type === '728x90') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = `window.atOptions = { key: '4f22110b23539aa8545bdc4af62dbe47', format: 'iframe', height: 90, width: 728, params: {} };`;
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.async = true;
      invokeScript.src = `https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js?${cacheBust}`;
      container.appendChild(invokeScript);
    } else if (type === '300x250') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = `window.atOptions = { key: 'e47928d3c730444390ade2bdbbd2ba07', format: 'iframe', height: 250, width: 300, params: {} };`;
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.async = true;
      invokeScript.src = `https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js?${cacheBust}`;
      container.appendChild(invokeScript);
    } else if (type === '160x600') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = `window.atOptions = { key: 'a3ca3f48e5849a4068fb64286f5619be', format: 'iframe', height: 600, width: 160, params: {} };`;
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.async = true;
      invokeScript.src = `https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js?${cacheBust}`;
      container.appendChild(invokeScript);
    } else if (type === 'socialbar') {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://verticallysaturate.com/24/2e/76/242e76d3d6b9a9a791d9ca9fdffce128.js?${cacheBust}`;
      container.appendChild(script);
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
          minHeight: type === '300x250' ? '250px' : type === '728x90' ? '90px' : type === 'native' ? 'auto' : '120px',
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

export default SmartAdSlot;
