'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';

// Monetag Multitag — skip on admin pages entirely
// Installation requires:
//   1. Inline self-invoking script in <head>  → done in app/layout.tsx
//   2. The tag.min.js file served from root   → public/tag.min.js
//   3. This async <script> tag loaded on page → below
export default function ConditionalAds() {
  const pathname = usePathname();

  // Never show ads on admin area
  if (pathname?.startsWith('/qt-controller') || pathname === '/') return null;

  return (
    <>
      {/* Monetag Multitag — async loader (step 2 of installation) */}
      <Script
        src="https://quge5.com/88/tag.min.js"
        data-zone="257119"
        data-cfasync="false"
        strategy="afterInteractive"
      />
    </>
  );
}
