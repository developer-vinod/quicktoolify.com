'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SmartNativeBanner } from '@/components/SmartAdSlots';

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname?.startsWith('/qt-controller')) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      {children}

      {/* ── Native Banner — above footer on every page (high fill rate) ── */}
      <div style={{ width: '100%', padding: '8px 0', background: '#f8f9fa' }}>
        <SmartNativeBanner label="above-footer" />
      </div>

      <Footer />
    </>
  );
}
