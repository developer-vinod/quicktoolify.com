'use client';

import { usePathname } from 'next/navigation';
import MultiplexAd from '@/components/MultiplexAd';

/**
 * PreFooterAd — Multiplex content recommendation grid above footer.
 * High engagement — shows sponsored content cards (not banner).
 *
 * Suppressed on /tools/* pages because those pages already render
 * MultiplexAd via <SimpleAdSlots position="bottom" />, which would
 * place two identical Multiplex units (same slot 3746098457) on the
 * same page simultaneously.  All other pages (homepage, blog, category,
 * static) get the placement as before.
 */
export default function PreFooterAd() {
  const pathname = usePathname();

  // Tool pages handle their own bottom ad via SimpleAdSlots position="bottom"
  if (pathname?.startsWith('/tools/')) return null;

  return (
    <div style={{ background: '#f9fafb', borderTop: '1px solid #e5e7eb', padding: '8px 16px' }}>
      <MultiplexAd />
    </div>
  );
}
