'use client';

import { usePathname } from 'next/navigation';
import AdsPreviewToggle from '@/components/AdsPreviewToggle';
import GlobalAds from '@/components/GlobalAds';
import StickySkyscraper from '@/components/StickySkyscraper';
import MobileStickyAd from '@/components/MobileStickyAd';

export default function ConditionalAds() {
  const pathname = usePathname();

  // Don't show ads on admin pages
  if (pathname && pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <AdsPreviewToggle />
      <GlobalAds />
      <StickySkyscraper />
      <MobileStickyAd />
    </>
  );
}
