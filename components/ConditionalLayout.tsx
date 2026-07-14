'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VideoAdPlayer from '@/components/VideoAdPlayer';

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

      {/* ── Floating Video Ad — fixed bottom-right, every page ── */}
      <VideoAdPlayer />
    </>
  );
}
