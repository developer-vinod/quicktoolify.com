'use client';

import { useEffect } from 'react';

const PUB_ID = 'ca-pub-5889664223485881';

interface AdUnitProps {
  slot: string;
  format?: string;
  layout?: string;
  layoutKey?: string;
  style?: React.CSSProperties;
  className?: string;
  fullWidthResponsive?: boolean;
  responsive?: boolean;
}

declare global {
  interface Window {
    adsbygoogle: Array<Record<string, unknown>>;
  }
}

/**
 * AdUnit — Core AdSense <ins> component.
 * Uses a data attribute to prevent double-push on re-renders.
 */
export default function AdUnit({
  slot,
  format = 'auto',
  layout,
  layoutKey,
  style,
  className = '',
  fullWidthResponsive = true,
  responsive,
}: AdUnitProps) {
  const fwr = responsive !== undefined ? responsive : fullWidthResponsive;
  const insId = `adsense-${slot}-${Math.random().toString(36).slice(2, 7)}`;

  useEffect(() => {
    const el = document.getElementById(insId);
    if (!el) return;
    // Only push if this specific ins hasn't been pushed yet
    if (el.getAttribute('data-ad-status') === 'filled' ||
        el.getAttribute('data-ad-status') === 'unfilled') return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch (_e) {
      // adsbygoogle not loaded yet — Auto Ads script will handle it
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ins
      id={insId}
      className={`adsbygoogle ${className}`}
      style={{ display: 'block', ...style }}
      data-ad-client={PUB_ID}
      data-ad-slot={slot}
      data-ad-format={format}
      {...(layout    ? { 'data-ad-layout':     layout    } : {})}
      {...(layoutKey ? { 'data-ad-layout-key': layoutKey } : {})}
      data-full-width-responsive={fwr ? 'true' : 'false'}
    />
  );
}
