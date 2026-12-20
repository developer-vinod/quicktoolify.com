'use client';

import { usePathname } from 'next/navigation';
import AdsterraNativeBanner from '@/components/AdsterraNativeBanner';

/**
 * PreFooterAd — Adsterra Native Banner above footer on all pages.
 */
export default function PreFooterAd() {
  const pathname = usePathname();

  // Skip on admin
  if (pathname?.startsWith('/qt-controller')) return null;

  return (
    <div style={{ background: '#f9fafb', borderTop: '1px solid #e5e7eb', padding: '8px 16px' }}>
      <AdsterraNativeBanner />
    </div>
  );
}
