'use client';
import { usePathname } from 'next/navigation';
import StickyLeftAd from './StickyLeftAd';
import StickyRightAd from './StickyRightAd';

// Conditionally show ads (skip admin panel)
export default function ConditionalAds() {
  const pathname = usePathname();

  if (pathname?.startsWith('/qt-controller')) return null;

  return (
    <>
      <StickyLeftAd />
      <StickyRightAd />
    </>
  );
}
