'use client';

import { useEffect, useRef } from 'react';

interface AdUnitProps {
  slot: string;           // AdSense ad unit slot ID e.g. "1234567890"
  format?: 'auto' | 'rectangle' | 'vertical' | 'horizontal';
  style?: React.CSSProperties;
  className?: string;
  responsive?: boolean;
}

const PUB_ID = 'ca-pub-5889664223485881';

/**
 * Reusable AdSense ad unit component.
 * Usage: <AdUnit slot="1234567890" format="auto" responsive />
 */
export default function AdUnit({
  slot,
  format = 'auto',
  style,
  className = '',
  responsive = true,
}: AdUnitProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    pushed.current = true;
    try {
      // Push ad after mount
      ((window as unknown as { adsbygoogle: unknown[] }).adsbygoogle =
        (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle || []).push({});
    } catch (e) {
      // AdSense not loaded yet — auto-ads script will handle it
    }
  }, []);

  return (
    <div className={`adsense-unit-wrap ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block', ...(style ?? {}) }}
        data-ad-client={PUB_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </div>
  );
}
