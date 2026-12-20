'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';

/**
 * AdsterraScript — loads Adsterra ads on non-admin pages.
 * Social Bar: auto-shows on all pages (bottom sticky notification style)
 * Popunder: fires once per session on user click
 * AdSense removed — switched to Adsterra for better India CPM + no approval wait
 */
export default function AdSenseScript() {
  const pathname = usePathname();

  // Skip all ads on admin panel
  if (pathname?.startsWith('/qt-controller')) return null;

  return (
    <>
      {/* Adsterra Popunder — fires on first click, before </head> */}
      <Script
        id="adsterra-popunder"
        strategy="afterInteractive"
        src="https://afders.org/1/1c0abda07f934dd231e21613cdbe9113"
        data-cfasync="false"
      />

      {/* Adsterra Social Bar — sticky notification bar, before </body> */}
      <Script
        id="adsterra-social-bar"
        strategy="lazyOnload"
        src="https://bicea.org/14/242e76d3d6b9a9a791d9ca9fdffce128"
        data-cfasync="false"
      />
    </>
  );
}
