'use client';

import DisplayAd   from '@/components/DisplayAd';
import InFeedAd    from '@/components/InFeedAd';
import InArticleAd from '@/components/InArticleAd';
import MultiplexAd from '@/components/MultiplexAd';

/**
 * HomepageAds — Optimized ad placements for the homepage.
 *
 * AdAfterHero       → Display Ad below hero section
 * AdAfterHowItWorks → In-Article Ad after how-it-works
 * AdBetween1and2    → In-Feed Ad between tool category grids (blends with content)
 * AdBottom          → Multiplex Ad at bottom of homepage (content recommendation)
 */

export function AdAfterHero() {
  return <DisplayAd position="top" />;
}

export function AdAfterHowItWorks() {
  return <InArticleAd />;
}

export function AdBetween1and2() {
  return <InFeedAd />;
}

export function AdBottom() {
  return <MultiplexAd />;
}

export default function HomepageAds() {
  return null; // individual named exports used directly
}
