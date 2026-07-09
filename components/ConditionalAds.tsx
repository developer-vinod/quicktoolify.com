'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import MonetagInPagePush from './MonetagInPagePush';
import {
  AdsterraSocialBar,
  AdsterraVignetteBanner,
  AdsterraBanner728x90,
  AdsterraBanner320x50,
  AdsterraBanner160x600,
  AdsterraOnclickPopunder,
  AdsterraNativeBanner
} from './AdsterraComponents';

// Ad configuration — skip on admin pages
export default function ConditionalAds() {
  const pathname = usePathname();

  // Never show ads on admin area
  if (pathname?.startsWith('/qt-controller')) return null;

  // For all other pages (including homepage), show ads
  return (
    <>
      {/* Monetag Multitag (existing) */}
      <Script
        src="https://quge5.com/88/tag.min.js"
        data-zone="257119"
        data-cfasync="false"
        strategy="afterInteractive"
      />
    </>
  );
}
