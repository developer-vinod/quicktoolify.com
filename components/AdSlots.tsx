"use client";
import { SmartAdSlot, SmartNativeBanner, Smart300x250, Smart160x600, SmartSocialBar } from './SmartAdSlots';
import { isAdsEnabled } from '@/components/adHelpers';

/* BANNER 728x90 - FAST REFRESH */
export function Banner728({ label = '' }: { label?: string }) {
  return <SmartNativeBanner label={label} />;
}

/* BANNER 300x250 - FAST REFRESH */
export function Banner300({ label = '' }: { label?: string }) {
  return <Smart300x250 label={label} />;
}

/* NATIVE BANNER - FAST REFRESH */
export function NativeBanner({ label = '' }: { label?: string }) {
  return <SmartNativeBanner label={label} />;
}

/* STICKY LEFT 160x600 - FAST REFRESH (1.4 sec for ~7 impressions in 10 sec) */
export function StickyLeftAd() {
  return (
    <div className="sticky-side-ad sticky-left-ad">
      <Smart160x600 label="sticky-left" />
    </div>
  );
}

/* STICKY RIGHT 160x600 - FAST REFRESH (1.4 sec for ~7 impressions in 10 sec) */
export function StickyRightAd() {
  return (
    <div className="sticky-side-ad sticky-right-ad">
      <Smart160x600 label="sticky-right" />
    </div>
  );
}

/* VIGNETTE BANNER (Best CPM) - kept as is */
export function VignetteBanner({ label = '' }: { label?: string }) {
  if (!isAdsEnabled()) return null;
  return (
    <div style={{ minHeight: 50 }}>
      <script dangerouslySetInnerHTML={{
        __html: `
          (function(s){
            s.dataset.zone='9221950';
            s.src='https://n6wxm.com/vignette.min.js';
          })([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))
        `
      }} />
    </div>
  );
}

/* IN-PAGE PUSH - kept as is */
export function InPagePushAd({ label = '' }: { label?: string }) {
  if (!isAdsEnabled()) return null;
  return (
    <div style={{ minHeight: 50 }}>
      <script dangerouslySetInnerHTML={{
        __html: `
          (function(s){
            s.dataset.zone='9221959';
            s.src='https://nap5k.com/tag.min.js';
          })([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))
        `
      }} />
    </div>
  );
}

/* SOCIAL BAR - FAST REFRESH (2 sec) */
export function SocialBarAd({ label = '' }: { label?: string }) {
  return <SmartSocialBar label={label} />;
}

/* Legacy named exports kept for compatibility */
export function VignetteAd() { return null; }
