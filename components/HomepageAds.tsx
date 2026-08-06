'use client';

import AdUnit from '@/components/AdUnit';

/**
 * HomepageAds — High-earning ad placements specifically for the homepage.
 *
 * Homepage slots (replace with your actual AdSense slot IDs):
 *   AFTER_HERO      → Below hero section        (Leaderboard / Responsive)
 *   AFTER_HOW       → After how-it-works block  (Rectangle 300x250)
 *   BETWEEN         → Between category grids    (In-article / Native)
 *
 * Create these in AdSense → Ads → By ad unit → New ad unit
 */

// ─── PASTE YOUR HOMEPAGE SLOT IDs HERE ───────────────────────────────────────
const SLOTS = {
  AFTER_HERO:  'XXXXXXXXXX',  // Leaderboard (728×90) or Responsive Auto
  AFTER_HOW:   'XXXXXXXXXX',  // Medium Rectangle (300×250)
  BETWEEN:     'XXXXXXXXXX',  // In-article (native-looking, high CTR)
};
// ─────────────────────────────────────────────────────────────────────────────

export function AdAfterHero() {
  if (SLOTS.AFTER_HERO === 'XXXXXXXXXX') return null;
  return (
    <div aria-label="Advertisement" style={{ textAlign: 'center', margin: '16px 0' }}>
      <AdUnit slot={SLOTS.AFTER_HERO} format="horizontal" responsive />
    </div>
  );
}

export function AdAfterHowItWorks() {
  if (SLOTS.AFTER_HOW === 'XXXXXXXXXX') return null;
  return (
    <div aria-label="Advertisement" style={{ textAlign: 'center', margin: '20px 0' }}>
      <AdUnit slot={SLOTS.AFTER_HOW} format="rectangle" responsive />
    </div>
  );
}

export function AdBetween1and2() {
  if (SLOTS.BETWEEN === 'XXXXXXXXXX') return null;
  return (
    <div aria-label="Advertisement" style={{ textAlign: 'center', margin: '20px 0' }}>
      <AdUnit
        slot={SLOTS.BETWEEN}
        format="fluid"
        style={{ display: 'block', textAlign: 'center' }}
        responsive
      />
    </div>
  );
}

export default function HomepageAds() {
  return null; // Individual exports used directly — this default is a no-op
}
