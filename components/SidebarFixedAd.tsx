'use client';

import AdUnit from '@/components/AdUnit';

/**
 * SidebarFixedAd — 300×250 inside tool sidebar.
 * Slot ID set via NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR env variable.
 */
export default function SidebarFixedAd() {
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR?.trim();
  if (!slot) return null;

  return (
    <div aria-label="Advertisement" style={{ margin: '16px 0', textAlign: 'center' }}>
      <AdUnit
        slot={slot}
        format="rectangle"
        responsive={false}
        style={{ width: '300px', height: '250px', maxWidth: '100%' }}
      />
    </div>
  );
}
