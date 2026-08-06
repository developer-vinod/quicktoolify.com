// adHelpers.ts — AdSense slot IDs from env variables
// Set via /admin/adsense setup dashboard

export const PUB_ID = process.env.NEXT_PUBLIC_ADSENSE_PUB_ID || 'ca-pub-5889664223485881';

export const AD_SLOTS = {
  top:     process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP     || '',
  mid:     process.env.NEXT_PUBLIC_ADSENSE_SLOT_MID     || '',
  article: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE || '',
  sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR || '',
  mobile:  process.env.NEXT_PUBLIC_ADSENSE_SLOT_MOBILE  || '',
  footer:  process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER  || '',
} as const;

/** Returns true when at least one slot ID is configured */
export function isAdsEnabled(): boolean {
  return Object.values(AD_SLOTS).some(v => v.length > 0);
}

export function enableAdsPreview()  {}
export function disableAdsPreview() {}
export function isNativeBannerEnabled(_slot?: string): boolean { return isAdsEnabled(); }
export function getNativeAdHtml(_slot?: string): string { return ''; }
