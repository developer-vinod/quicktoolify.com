// Centralized ad provider config used across ad components
export const CONTENT_MAX_WIDTH = 1100

export type AdType = '728x90' | '300x250' | 'native' | '160x600' | 'social' | 'vignette' | 'inpage-push'

export const AD_PROVIDERS: Record<AdType, { key?: string; src: string; width?: number; height?: number; isNative?: boolean; zone?: string }> = {
  '728x90': {
    key: '4f22110b23539aa8545bdc4af62dbe47',
    src: 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js',
    width: 728, height: 90,
  },
  '300x250': {
    key: 'e47928d3c730444390ade2bdbbd2ba07',
    src: 'https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js',
    width: 300, height: 250,
  },
  '160x600': {
    key: 'a3ca3f48e5849a4068fb64286f5619be',
    src: 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js',
    width: 160, height: 600,
  },
  'native': {
    key: '62a04801372140a106e46c78da1dbbcd',
    src: 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js',
    isNative: true,
  },
  'social': {
    // social bar script (format differs)
    src: 'https://verticallysaturate.com/24/2e/76/242e76d3d6b9a9a791d9ca9fdffce128.js',
  },
  'vignette': {
    // vignette banner - BEST $2-8 CPM
    src: 'https://n6wxm.com/vignette.min.js',
    zone: '9221950',
  },
  'inpage-push': {
    // In-Page Push $0.5-3 CPM
    src: 'https://nap5k.com/tag.min.js',
    zone: '9221959',
  }
}

// Helper to compute sticky skyscraper offset (mirrors CSS clamp values)
export function computeSkyscraperOffset(winWidth: number, contentWidth = CONTENT_MAX_WIDTH, adOffset = 180, minOffset = 12, maxOffset = 260) {
  const computed = (winWidth - contentWidth) / 2 - adOffset
  return Math.max(minOffset, Math.min(maxOffset, Math.round(computed)))
}

// Return the configured provider for a given ad type. This respects the
// environment variable `NEXT_PUBLIC_AD_PROVIDER`. Only returns the real
// provider when explicitly set to 'verticallysaturate'. Otherwise undefined
// so callers can show placeholders instead of loading third-party creatives.
export function getProvider(type: AdType) {
  const providerKey = process.env.NEXT_PUBLIC_AD_PROVIDER || ''
  const enabled = process.env.NEXT_PUBLIC_ENABLE_ADS === 'true'
  // Only return a provider when ads are enabled and the provider matches.
  if (!enabled) return undefined
  if (providerKey !== 'verticallysaturate') return undefined
  return AD_PROVIDERS[type]
}
