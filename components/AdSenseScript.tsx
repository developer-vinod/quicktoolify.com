'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';

/**
 * AdSenseScript — loads AdSense JS only on non-admin pages.
 * Prevents Google Vignette ads from appearing on /qt-controller/* pages.
 */
export default function AdSenseScript() {
  const pathname = usePathname();

  // Skip AdSense on admin panel — prevents Google Vignette ads
  if (pathname?.startsWith('/qt-controller')) return null;

  return (
    <Script
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5889664223485881"
      strategy="afterInteractive"
      crossOrigin="anonymous"
    />
  );
}
