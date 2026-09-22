'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { onCLS, onFID, onFCP, onLCP, onTTFB } from 'web-vitals';

// GA4 Measurement ID from environment variable
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || 'G-YOUR_GA4_ID';

/**
 * Client-side analytics component:
 * - GA4 + GTM via Google Tag Manager
 * - Web Vitals monitoring (CLS, FID, FCP, LCP, TTFB)
 * - Custom traffic tracking to Supabase
 */
export default function Analytics() {
  const pathname = usePathname();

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
          
          // Get more detailed referrer info
          let refererSource = 'direct';
          let refererMedium = 'direct';
          const referrer = document.referrer;
          
          if (referrer) {
            try {
              const referrerUrl = new URL(referrer);
              const referrerHost = referrerUrl.hostname.replace('www.', '');
              
              // Classify referral sources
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
            } catch (e) {
              // Invalid referrer URL, default to direct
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
              screen_height: window.screen.height
            })
          });
        } catch (e) {
          // Silently fail - don't break user experience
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
