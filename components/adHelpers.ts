// adHelpers.ts — AdSense slot IDs (hardcoded — from AdSense dashboard)
export const PUB_ID = 'ca-pub-5889664223485881';

export const AD_SLOTS = {
  display:    '2084432349',  // Display Ad      — responsive auto
  infeed:     '1370950622',  // In-feed Ad      — fluid, layout-key
  inarticle:  '9057868952',  // In-article Ad   — fluid, in-article layout
  multiplex:  '3746098457',  // Multiplex Ad    — autorelaxed
} as const;

export function isAdsEnabled(): boolean { return true; }
export function enableAdsPreview()  {}
export function disableAdsPreview() {}
export function isNativeBannerEnabled(_slot?: string): boolean { return true; }
export function getNativeAdHtml(_slot?: string): string { return ''; }
