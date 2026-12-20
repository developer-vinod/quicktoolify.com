'use client';

import AdsterraNativeBanner from '@/components/AdsterraNativeBanner';

interface SimpleAdSlotsProps {
  position: 'top' | 'middle' | 'bottom' | 'between';
}

/**
 * SimpleAdSlots — Adsterra Native Banner at all positions.
 * Switched from AdSense to Adsterra — better India CPM, faster approval.
 *
 * top      → Native Banner above tool
 * between  → Native Banner between sections
 * middle   → Native Banner mid-page
 * bottom   → Native Banner at bottom
 */
export default function SimpleAdSlots({ position }: SimpleAdSlotsProps) {
  // Native Banner at top and between — highest visibility
  if (position === 'top' || position === 'between') {
    return <AdsterraNativeBanner />;
  }
  // Middle and bottom — also native banner
  if (position === 'middle' || position === 'bottom') {
    return <AdsterraNativeBanner />;
  }
  return null;
}
