'use client';

import AdUnit from '@/components/AdUnit';

/**
 * PreFooterAd — Leaderboard above footer.
 * Slot ID set via NEXT_PUBLIC_ADSENSE_SLOT_FOOTER env variable.
 */
export default function PreFooterAd() {
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER?.trim();
  if (!slot) return null;

  return (
    <div aria-label="Advertisement"
      style={{ textAlign: 'center', padding: '16px 0', background: '#f9fafb', borderTop: '1px solid #e5e7eb' }}>
      <AdUnit slot={slot} format="horizontal" responsive={true}
        style={{ display: 'inline-block', maxWidth: '100%' }} />
    </div>
  );
}
