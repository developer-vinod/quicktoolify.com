'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VideoAdPlayer from '@/components/VideoAdPlayer';
import StickyLeftAd from '@/components/StickyLeftAd';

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
      {/* Sticky 160x600 — fixed left-center, always visible on scroll */}
      <StickyLeftAd />
      {/* Video ad — fixed bottom-right */}
      <VideoAdPlayer />
    </>
  );
}
