// client-side helpers for controlling ad loading
export function isAdsEnabled(): boolean {
  if (typeof window === 'undefined') return false
  const envEnabled = process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_ENABLE_ADS === 'true'
  try {
    const params = new URLSearchParams(window.location.search)
    const previewParam = params.get('ads_preview') === '1'
    const previewLS = window.localStorage?.getItem('ads_preview') === '1'
    return envEnabled || previewParam || previewLS
  } catch (e) {
    return envEnabled
  }
}

export function enableAdsPreview() {
  if (typeof window === 'undefined') return
  window.localStorage.setItem('ads_preview', '1')
}

export function disableAdsPreview() {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem('ads_preview')
}

// Native banner controls
export function isNativeBannerEnabled(slot?: string): boolean {
  if (typeof window === 'undefined') return false
  const envEnabled = process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_ENABLE_NATIVE_BANNERS === 'true'
  try {
    const params = new URLSearchParams(window.location.search)
    const previewParam = params.get('native_ads') === '1'
    const previewLS = window.localStorage?.getItem('native_ads') === '1'
    return envEnabled || previewParam || previewLS
  } catch (e) {
    return envEnabled
  }
}

// Return HTML for a named native ad slot if available. Falls back to env var.
export function getNativeAdHtml(slot?: string): string {
  if (typeof window === 'undefined') return process.env.NEXT_PUBLIC_NATIVE_AD_HTML ?? ''
  try {
    const w = window as any
    if (w.__NATIVE_BANNERS) {
      if (slot && typeof w.__NATIVE_BANNERS[slot] === 'string') return w.__NATIVE_BANNERS[slot]
      if (typeof w.__NATIVE_BANNERS.default === 'string') return w.__NATIVE_BANNERS.default
    }
  } catch (e) {
    // ignore
  }
  return process.env.NEXT_PUBLIC_NATIVE_AD_HTML ?? ''
}
