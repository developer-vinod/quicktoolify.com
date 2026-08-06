'use client';

import DisplayAd   from '@/components/DisplayAd';
import InArticleAd from '@/components/InArticleAd';
import MultiplexAd from '@/components/MultiplexAd';

interface SimpleAdSlotsProps {
  position: 'top' | 'middle' | 'bottom' | 'between';
}

/**
 * SimpleAdSlots — Smart ad selector per position.
 *
 * top      → Display Ad (responsive, above tool)
 * middle   → In-Article Ad (native, blends with content sections)
 * between  → In-Article Ad (between sections — high CTR)
 * bottom   → Multiplex Ad (content recommendation grid — high engagement)
 */
export default function SimpleAdSlots({ position }: SimpleAdSlotsProps) {
  if (position === 'top')    return <DisplayAd position="top" />;
  if (position === 'middle') return <InArticleAd />;
  if (position === 'between') return <InArticleAd />;
  if (position === 'bottom') return <MultiplexAd />;
  return null;
}
