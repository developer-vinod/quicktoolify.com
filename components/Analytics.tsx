'use client';

import Script from 'next/script';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { onCLS, onFID, onFCP, onLCP, onTTFB } from 'web-vitals';
import { Analytics as VercelAnalytics } from '@vercel/analytics/react';

// GA4 Measurement ID from environment variable
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || 'G-YOUR_GA4_ID';

// FingerprintJS — get stable visitor ID (browser fingerprint, no login needed)
// Lazy loaded only once per session, stored in sessionStorage
async function getVisitorId(): Promise<string | null> {
  try {
    const cached = sessionStorage.getItem('qt_visitor_id');
    if (cached) return cached;

    // Dynamic import — loads only in browser, no SSR
    const FingerprintJS = await import('@fingerprintjs/fingerprintjs');
    const fp = await FingerprintJS.load();
    const result = await fp.get();
    const visitorId = result.visitorId;
    sessionStorage.setItem('qt_visitor_id', visitorId);
    return visitorId;
  } catch {
    return null;
  }
}

/**
 * Client-side analytics component:
 * - GA4 via gtag (fires page_view on every client-side navigation)
 * - FingerprintJS for unique visitor ID (bot detection + accurate analytics)
 * - Web Vitals monitoring (CLS, FID, FCP, LCP, TTFB)
 * - Custom traffic tracking to Supabase (bot-filtered)
 */
export default function Analytics() {
  const pathname = usePathname();


  // ── GA4 page_view on client-side navigation ───────────────────────────────
  // gtag('config') in the inline Script below fires only on hard load.
  // Next.js App Router uses client-side navigation — subsequent route
  // changes do NOT reload the page and do NOT re-fire the config call.
  // We send an explicit page_view event here on every pathname change
  // to ensure GA4 receives one event per navigation.
  //
  // The first mount is skipped because gtag('config') in the inline
  // script already sends a page_view for the initial route. Without
  // skipping it, the initial load would be double-counted.
  //
  // IMPORTANT: GA4 Enhanced Measurement "Page views" may also send
  // page_view events via the gtag SDK. Check GA4 > Admin > Data Streams
  // > Enhanced Measurement to see if "Page changes based on browser
  // history events" is enabled. If it is, you may get duplicate events.
  // Disable that toggle and rely on this manual tracking instead.
  const firstRender = useRef(true)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (
      typeof window !== 'undefined' &&
      window.gtag &&
      GA4_ID &&
      GA4_ID !== 'G-YOUR_GA4_ID'
    ) {
      window.gtag('event', 'page_view', {
        page_path: pathname,
        page_location: window.location.href,
      })
    }
  }, [pathname])

  // Track traffic to Supabase on page load
  useEffect(() => {
    if (pathname && typeof window !== 'undefined') {

      // ── Client-side bot detection ─────────────────────────────────────────
      // Prevents bots / headless browsers from polluting GA4 + Supabase analytics.
      const ua = window.navigator.userAgent.toLowerCase()
      const botPatterns = [
        'bot', 'crawler', 'spider', 'scraper', 'headlesschrome',
        'phantomjs', 'selenium', 'puppeteer', 'lighthouse', 'pagespeed',
        'uptimerobot', 'pingdom', 'gtmetrix', 'checkly', 'ahrefsbot',
        'semrush', 'dotbot', 'mj12bot',
      ]
      const isBot = botPatterns.some(p => ua.includes(p))
      // No screen = headless browser
      const isHeadless = window.screen.width === 0 || window.screen.height === 0

      if (isBot || isHeadless) return // Silently skip bots

      // Log traffic to our custom API
      const logTraffic = async () => {
        try {
          const url = new URL(window.location.href);
          
          // Get FingerprintJS visitor ID for accurate unique visitor tracking
          const visitorId = await getVisitorId();

          // Get more detailed referrer info
          let refererSource = 'direct';
          let refererMedium = 'direct';
          const referrer = document.referrer;
          
          if (referrer) {
            try {
              const referrerUrl = new URL(referrer);
              const referrerHost = referrerUrl.hostname.replace('www.', '');
              
              const socialDomains = [
                'facebook.com', 'fb.com', 'instagram.com', 'twitter.com', 'x.com',
                'linkedin.com', 'reddit.com', 'pinterest.com', 'youtube.com',
                'tiktok.com', 'whatsapp.com', 'telegram.org'
              ];
              
              const searchDomains = [
                'google.com', 'bing.com', 'yahoo.com', 'duckduckgo.com',
                'baidu.com', 'yandex.com', 'ask.com', 'aol.com'
              ];
              
              if (socialDomains.some(domain => referrerHost.includes(domain))) {
                refererSource = referrerHost;
                refererMedium = 'social';
              } else if (searchDomains.some(domain => referrerHost.includes(domain))) {
                refererSource = referrerHost;
                refererMedium = 'organic';
              } else {
                refererSource = referrerHost;
                refererMedium = 'referral';
              }
            } catch {
              // Invalid referrer URL
            }
          }
          
          await fetch('/api/traffic', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              path: pathname,
              referer: document.referrer,
              utm_source: url.searchParams.get('utm_source') || refererSource,
              utm_medium: url.searchParams.get('utm_medium') || refererMedium,
              utm_campaign: url.searchParams.get('utm_campaign'),
              utm_term: url.searchParams.get('utm_term'),
              utm_content: url.searchParams.get('utm_content'),
              user_agent: window.navigator.userAgent,
              screen_width: window.screen.width,
              screen_height: window.screen.height,
              visitor_id: visitorId,         // FingerprintJS unique ID
            })
          });
        } catch {
          // Silently fail
        }
      };
      
      logTraffic();
    }
  }, [pathname]);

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
      {/* Vercel Web Analytics */}
      <VercelAnalytics />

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
