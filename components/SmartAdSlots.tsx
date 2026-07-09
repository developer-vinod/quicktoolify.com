'use client';
import { useEffect, useRef, useState } from 'react';
import { isAdsEnabled } from '@/components/adHelpers';

type AdType = 'native' | '728x90' | '300x250' | '160x600' | 'socialbar' | 'inpagepush' | 'vignette' | '468x60' | '320x50' | '250x300' | 'popunder';

interface SmartAdSlotProps {
  type: AdType;
  label?: string;
  className?: string;
}

/**
 * SmartAdSlot: LEGAL AND SAFE - loads ads ONCE only!
 */
export function SmartAdSlot({
  type,
  label = '',
  className = '',
}: SmartAdSlotProps) {
  const adContainerRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  // Set isMounted to true after component mounts (client-side only)
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Load ads ONCE, on mount only (SAFE & LEGAL)
  useEffect(() => {
    if (!isAdsEnabled() || !adContainerRef.current || !isMounted) return;

    const container = adContainerRef.current;
    // Clear existing content
    container.innerHTML = '';

    if (type === 'native') {
      const adContainerDiv = document.createElement('div');
      adContainerDiv.id = 'container-62a04801372140a106e46c78da1dbbcd';
      container.appendChild(adContainerDiv);

      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('data-cfasync', 'false');
      script.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js';
      container.appendChild(script);
    } else if (type === '728x90') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = "window.atOptions = {'key': '4f22110b23539aa8545bdc4af62dbe47','format': 'iframe','height': 90,'width': 728,'params': {}};";
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.src = 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js';
      container.appendChild(invokeScript);
    } else if (type === '300x250') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = "window.atOptions = { key: 'e47928d3c730444390ade2bdbbd2ba07', format: 'iframe', height: 250, width: 300, params: {} };";
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.src = 'https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js';
      container.appendChild(invokeScript);
    } else if (type === '160x600') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = "window.atOptions = {'key': 'a3ca3f48e5849a4068fb64286f5619be','format': 'iframe','height': 600,'width': 160,'params': {}};";
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.src = 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js';
      container.appendChild(invokeScript);
    } else if (type === 'socialbar') {
      const script = document.createElement('script');
      script.src = 'https://verticallysaturate.com/24/2e/76/242e76d3d6b9a9a791d9ca9fdffce128.js';
      container.appendChild(script);
    } else if (type === 'inpagepush') {
      const s = document.createElement('script');
      s.dataset.zone = '9221959';
      s.src = 'https://nap5k.com/tag.min.js';
      const parent = [document.documentElement, document.body].filter(Boolean).pop();
      if (parent) parent.appendChild(s);
    } else if (type === 'vignette') {
      const s = document.createElement('script');
      s.dataset.zone = '9221950';
      s.src = 'https://n6wxm.com/vignette.min.js';
      const parent = [document.documentElement, document.body].filter(Boolean).pop();
      if (parent) parent.appendChild(s);
    } else if (type === '468x60') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = "window.atOptions = { key: 'd22f45e1e6e7f910e37e1864d9a1590b', format: 'iframe', height: 60, width: 468, params: {} };";
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.src = 'https://verticallysaturate.com/d22f45e1e6e7f910e37e1864d9a1590b/invoke.js';
      container.appendChild(invokeScript);
    } else if (type === '320x50') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = "window.atOptions = {'key': 'c58ef0fd279e9400f9a596e69bc83225','format': 'iframe','height': 50,'width': 320,'params': {}};";
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.src = 'https://verticallysaturate.com/c58ef0fd279e9400f9a596e69bc83225/invoke.js';
      container.appendChild(invokeScript);
    } else if (type === '250x300') {
      const inlineScript = document.createElement('script');
      inlineScript.textContent = "window.atOptions = { key: 'e47928d3c730444390ade2bdbbd2ba07', format: 'iframe', height: 300, width: 250, params: {} };";
      container.appendChild(inlineScript);

      const invokeScript = document.createElement('script');
      invokeScript.src = 'https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js';
      container.appendChild(invokeScript);
    } else if (type === 'popunder') {
      const script = document.createElement('script');
      script.src = 'https://verticallysaturate.com/1c/0a/bd/1c0abda07f934dd231e21613cdbe9113.js';
      container.appendChild(script);
    }
  }, [type, isMounted]);

  // Always show ads for testing
  if (!isMounted) {
    return null; // No preview when not yet mounted
  }

  // Exact dimensions for each ad type
  const getAdStyles = () => {
    switch (type) {
      case '728x90':
        return { width: '728px', height: '90px', maxWidth: '100%' };
      case '320x50':
        return { width: '320px', height: '50px', maxWidth: '100%' };
      case '160x600':
        return { width: '160px', height: '600px' };
      case '300x250':
        return { width: '300px', height: '250px' };
      case '468x60':
        return { width: '468px', height: '60px' };
      case '250x300':
        return { width: '250px', height: '300px' };
      default:
        return { width: '100%', height: 'auto' };
    }
  };

  const adStyles = getAdStyles();

  // Special styling for 160x600 skyscraper ads
  if (type === '160x600') {
    return (
      <div className={className} style={{ ...adStyles, backgroundColor: '#f0f0f0', border: '1px solid #ccc' }}>
        <div
          ref={adContainerRef}
          style={{ ...adStyles, display: 'block' }}
        />
      </div>
    );
  }

  // Don't render a container for socialbar, inpagepush, vignette, or popunder since they attach to body
  if (type === 'socialbar' || type === 'inpagepush' || type === 'vignette' || type === 'popunder') {
    return <div ref={adContainerRef} />;
  }

  // Default styling for other ad types
  return (
    <div className={`ad-strip ${className}`} style={{ margin: type === 'native' ? '0' : '0', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div
        ref={adContainerRef}
        style={{ ...adStyles, display: 'block', backgroundColor: '#f0f0f0', border: '1px solid #ccc' }}
      />
    </div>
  );
}

/**
 * SmartNativeBanner: Loads ONCE only
 */
export function SmartNativeBanner({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="native" label={label} className={className} />;
}

/**
 * Smart300x250: Loads ONCE only
 */
export function Smart300x250({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="300x250" label={label} className={className} />;
}

/**
 * Smart728x90: Loads ONCE only
 */
export function Smart728x90({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="728x90" label={label} className={className} />;
}

/**
 * Smart160x600: Loads ONCE only
 */
export function Smart160x600({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="160x600" label={label} className={className} />;
}

/**
 * SmartSocialBar: Loads ONCE only
 */
export function SmartSocialBar({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="socialbar" label={label} className={className} />;
}

/**
 * SmartInPagePush: Loads ONCE only
 */
export function SmartInPagePush({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="inpagepush" label={label} className={className} />;
}

/**
 * SmartVignette: Loads ONCE only
 */
export function SmartVignette({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="vignette" label={label} className={className} />;
}

/**
 * Smart468x60: Loads ONCE only
 */
export function Smart468x60({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="468x60" label={label} className={className} />;
}

/**
 * Smart320x50: Loads ONCE only
 */
export function Smart320x50({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="320x50" label={label} className={className} />;
}

/**
 * Smart250x300: Loads ONCE only
 */
export function Smart250x300({ label = '', className = '' }: { label?: string, className?: string }) {
  return <SmartAdSlot type="250x300" label={label} className={className} />;
}

export default SmartAdSlot;
