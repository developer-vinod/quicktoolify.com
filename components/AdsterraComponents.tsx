
'use client';

import Script from 'next/script';

// 1. Social Bar
export function AdsterraSocialBar() {
  return (
    <Script
      src="https://verticallysaturate.com/24/2e/76/242e76d3d6b9a9a791d9ca9fdffce128.js"
      strategy="afterInteractive"
    />
  );
}

// 2. Vignette Banner
export function AdsterraVignetteBanner() {
  return (
    <Script
      id="adsterra-vignette"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          (function(s){
            s.dataset.zone='9221950';
            s.src='https://n6wxm.com/vignette.min.js';
          })(
            [document.documentElement, document.body]
              .filter(Boolean)
              .pop()
              .appendChild(document.createElement('script'))
          )
        `,
      }}
    />
  );
}

// 3. Native Banner (with container)
export function AdsterraNativeBanner() {
  return (
    <div className="ad-container native-banner-container">
      <Script
        async
        data-cfasync="false"
        src="https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js"
        strategy="afterInteractive"
      />
      <div id="container-62a04801372140a106e46c78da1dbbcd"></div>
    </div>
  );
}

// 4. Banner 728x90 (Desktop)
export function AdsterraBanner728x90() {
  return (
    <div className="ad-container banner-728x90-container hidden md:block">
      <Script
        id="adsterra-728x90"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            atOptions = {
              'key' : '4f22110b23539aa8545bdc4af62dbe47',
              'format' : 'iframe',
              'height' : 90,
              'width' : 728,
              'params' : {}
            };
          `,
        }}
      />
      <Script
        src="https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js"
        strategy="afterInteractive"
      />
    </div>
  );
}

// 5. Banner 320x50 (Mobile)
export function AdsterraBanner320x50() {
  return (
    <div className="ad-container banner-320x50-container md:hidden">
      <Script
        id="adsterra-320x50"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            atOptions = {
              'key' : 'c58ef0fd279e9400f9a596e69bc83225',
              'format' : 'iframe',
              'height' : 50,
              'width' : 320,
              'params' : {}
            };
          `,
        }}
      />
      <Script
        src="https://verticallysaturate.com/c58ef0fd279e9400f9a596e69bc83225/invoke.js"
        strategy="afterInteractive"
      />
    </div>
  );
}

// 6. Banner 160x600 (Sticky Sidebar)
export function AdsterraBanner160x600({ side }: { side: 'left' | 'right' }) {
  return (
    <div className={`ad-container sticky-sidebar-${side} hidden lg:block`}>
      <Script
        id="adsterra-160x600"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            atOptions = {
              'key' : 'a3ca3f48e5849a4068fb64286f5619be',
              'format' : 'iframe',
              'height' : 600,
              'width' : 160,
              'params' : {}
            };
          `,
        }}
      />
      <Script
        src="https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js"
        strategy="afterInteractive"
      />
    </div>
  );
}

// 7. Onclick (Popunder)
export function AdsterraOnclickPopunder() {
  return (
    <Script
      src="https://verticallysaturate.com/1c/0a/bd/1c0abda07f934dd231e21613cdbe9113.js"
      strategy="afterInteractive"
    />
  );
}

