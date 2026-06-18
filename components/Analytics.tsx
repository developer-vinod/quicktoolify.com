'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { onCLS, onFID, onFCP, onLCP, onTTFB } from 'web-vitals';

// GA4 Measurement ID from environment variable
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || 'G-YOUR_GA4_ID';

/**
 * Client-side analytics component:
 * - GA4 + GTM via Google Tag Manager
 * - Web Vitals monitoring (CLS, FID, FCP, LCP, TTFB)
 */
export default function Analytics() {
  // Track Web Vitals
  useEffect(() => {
    const vitals = {
      onCLS,
      onFID,
      onFCP,
      onLCP,
      onTTFB,
    };

    Object.entries(vitals).forEach(([name, metric]) => {
      metric((data) => {
        // Send to GA4
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', name, {
            value: Math.round(data.value),
            event_category: 'web_vitals',
            event_label: data.id,
            non_interaction: true,
          });
        }
        // Dev logging
        console.debug(`[Web Vitals] ${name}:`, data.value);
      });
    });
  }, []);

  return (
    <>
      {/* GA4 measurement script */}
      {GA4_ID && GA4_ID !== 'G-YOUR_GA4_ID' && (
        <>
          {/* Google Tag Manager (noscript) */}
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GA4_ID}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
          {/* Google Analytics 4 */}
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="afterInteractive"
          />
          <Script
            id="ga4-config"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA4_ID}', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />
        </>
      )}
    </>
  );
}

// Extend window to include gtag for TypeScript
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}
