'use client';

import DisplayAd   from '@/components/DisplayAd';
import InArticleAd from '@/components/InArticleAd';
import InFeedAd    from '@/components/InFeedAd';
import MultiplexAd from '@/components/MultiplexAd';

interface SimpleAdSlotsProps {
  position: 'top' | 'middle' | 'bottom' | 'between';
}

/**
 * SimpleAdSlots — Smart ad selector per position.
 *
 * top      → Display Ad (responsive, above tool — highest viewability)
 * between  → In-Article Ad (between sections — native, high CTR)
 * middle   → In-Feed Ad (blends with content grid — high engagement)
 * bottom   → Multiplex Ad (content recommendation grid — high RPM)
 */
export default function SimpleAdSlots({ position }: SimpleAdSlotsProps) {
  if (position === 'top')     return <DisplayAd position="top" />;
  if (position === 'between') return <InArticleAd />;
  if (position === 'middle')  return <InFeedAd />;
  if (position === 'bottom')  return <MultiplexAd />;
  return null;
}
