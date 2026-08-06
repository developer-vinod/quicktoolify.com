'use client';

import InArticleAd from '@/components/InArticleAd';
import MultiplexAd from '@/components/MultiplexAd';
import DisplayAd   from '@/components/DisplayAd';

/**
 * ToolPageAds — Standard ad block placed between FAQ and CTABanner on every tool page.
 *
 * Layout:
 *   ┌─────────────────────────────┐
 *   │   In-Article Ad             │  ← native, blends with content (high CTR)
 *   │   Multiplex Ad              │  ← content recommendation grid (high engagement)
 *   └─────────────────────────────┘
 *
 * Usage: Add <ToolPageAds /> just before <CTABanner /> in every tool page.
 *
 * Already covered by SimpleAdSlots position="bottom" which now renders MultiplexAd.
 * This component gives explicit control for pages that want both InArticle + Multiplex.
 */
export default function ToolPageAds() {
  return (
    <>
      <InArticleAd />
      <MultiplexAd />
    </>
  );
}

/**
 * ToolTopAd — Display ad right after ToolHeader, before the tool UI.
 * Use this instead of <SimpleAdSlots position="top" /> for clarity.
 */
export function ToolTopAd() {
  return <DisplayAd position="top" />;
}

/**
 * ToolMidAd — In-Article ad between sections (after HowItWorks / before FAQ).
 * Use this instead of <SimpleAdSlots position="middle" /> for clarity.
 */
export function ToolMidAd() {
  return <InArticleAd />;
}

/**
 * ToolBetweenAd — In-Article ad between content blocks.
 * Use this instead of <SimpleAdSlots position="between" /> for clarity.
 */
export function ToolBetweenAd() {
  return <InArticleAd />;
}
