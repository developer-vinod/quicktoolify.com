'use client';

import AdUnit from '@/components/AdUnit';

/**
 * InArticleAd — In-article Ad (slot: 9057868952)
 * Blends naturally between paragraphs/sections. High CTR native format.
 * Best for: Between FAQ items, between How-It-Works steps, between tool sections
 *
 * AdSense code:
 *   data-ad-layout="in-article"
 *   data-ad-format="fluid"
 *   data-ad-slot="9057868952"
 *
 * Usage:
 *   <InArticleAd />
 */

const SLOT = '9057868952';

interface InArticleAdProps {
  className?: string;
}

export default function InArticleAd({ className = '' }: InArticleAdProps) {
  return (
    <div
      aria-label="Advertisement"
      className={className}
      style={{ margin: '24px 0', overflow: 'hidden', minHeight: 120, contain: 'layout' }}
    >
      <AdUnit
        slot={SLOT}
        format="fluid"
        layout="in-article"
        fullWidthResponsive
        style={{ display: 'block', textAlign: 'center' }}
      />
    </div>
  );
}
