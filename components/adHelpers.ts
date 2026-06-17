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
