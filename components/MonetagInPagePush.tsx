
'use client';

import Script from 'next/script';

export default function MonetagInPagePush() {
  return (
    <Script
      id="monetag-in-page-push"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          (function(s){
            s.dataset.zone='9221959';
            s.src='https://nap5k.com/tag.min.js';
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

