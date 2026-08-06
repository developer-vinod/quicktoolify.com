'use client';

import MultiplexAd from '@/components/MultiplexAd';

/**
 * PreFooterAd — Multiplex content recommendation grid above footer.
 * High engagement — shows sponsored content cards (not banner).
 */
export default function PreFooterAd() {
  return (
    <div style={{ background: '#f9fafb', borderTop: '1px solid #e5e7eb', padding: '8px 16px' }}>
      <MultiplexAd />
    </div>
  );
}
