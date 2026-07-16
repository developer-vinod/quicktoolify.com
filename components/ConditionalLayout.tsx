'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyLeftAd from '@/components/StickyLeftAd';
import GlobalAds from '@/components/GlobalAds';

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname?.startsWith('/qt-controller')) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      {children}
      <Footer />
      {/* Ad #6: Sticky 160x600 — fixed left edge, always visible on scroll */}
      <StickyLeftAd />
      {/* Ads #1,2,3,7: Social Bar, Vignette, In-Page Push, Popunder — all pages */}
      <GlobalAds />
    </>
  );
}
