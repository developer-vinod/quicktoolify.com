'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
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
      {/* GlobalAds renders nothing — Auto Ads via layout.tsx */}
      <GlobalAds />
    </>
  );
}
