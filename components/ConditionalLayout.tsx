'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeaderBannerAd from '@/components/HeaderBannerAd';

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname?.startsWith('/qt-controller')) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      {/* 728x90 Banner — right below header on every page */}
      <HeaderBannerAd />
      {children}
      <Footer />
    </>
  );
}
