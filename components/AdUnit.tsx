'use client';

import { useEffect, useRef } from 'react';

const PUB_ID = 'ca-pub-5889664223485881';

interface AdUnitProps {
  slot: string;
  format?: string;
  layout?: string;
  layoutKey?: string;
  style?: React.CSSProperties;
  className?: string;
  fullWidthResponsive?: boolean;
  responsive?: boolean; // alias for fullWidthResponsive
}

/**
 * Core AdSense <ins> component — reused by all ad components.
 * Pushes once on mount. Safe to use multiple times per page.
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
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    pushed.current = true;
    try {
      ((window as unknown as { adsbygoogle: unknown[] }).adsbygoogle =
        (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle || []).push({});
    } catch (_e) {}
  }, []);

  return (
    <ins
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
