'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { isAdsEnabled } from './adHelpers'
import { AD_PROVIDERS } from './adProviders'
import { SmartSocialBar } from './SmartAdSlots'

/**
 * GlobalAds — loads overlay/push ads with a delay after user interaction, and fast-refresh social bar.
 *
 * Strategy:
 * - Social Bar: uses SmartSocialBar (2s refresh)
 * - Vignette: loads after first user scroll (less jarring UX)
 * - In-Page Push: loads after 3s (gives page time to fully render first)
 */
export default function GlobalAds() {
  const pathname = usePathname()
  
  useEffect(() => {
    if (!isAdsEnabled()) return
    if (pathname?.startsWith('/qt-controller') || pathname === '/') return

    // ── Vignette — load after 2s OR first scroll (whichever comes first) ──
    let vignetteLoaded = false
    const loadVignette = () => {
      if (vignetteLoaded || (window as any).__vignetteLoaded) return
      vignetteLoaded = true
      ;(window as any).__vignetteLoaded = true
      const s = document.createElement('script')
      s.dataset.zone = AD_PROVIDERS['vignette'].zone
      s.src = AD_PROVIDERS['vignette'].src
      document.body.appendChild(s)
      window.removeEventListener('scroll', loadVignette)
    }
    // Reduced fallback from 8s → 2s to catch short-session users
    const vignetteTimer = setTimeout(loadVignette, 2000)
    window.addEventListener('scroll', loadVignette, { passive: true, once: true })

    // ── In-Page Push — load after 3s (reduced from 5s) ────────────────────
    const pushTimer = setTimeout(() => {
      if ((window as any).__inpagePushLoaded) return
      ;(window as any).__inpagePushLoaded = true
      const s = document.createElement('script')
      s.dataset.zone = AD_PROVIDERS['inpage-push'].zone
      s.src = AD_PROVIDERS['inpage-push'].src
      document.body.appendChild(s)
    }, 3000)

    return () => {
      clearTimeout(vignetteTimer)
      clearTimeout(pushTimer)
      window.removeEventListener('scroll', loadVignette)
    }
  }, [pathname])

  if (!isAdsEnabled()) return null
  if (pathname?.startsWith('/qt-controller') || pathname === '/') return null
  
  // Render SmartSocialBar for fast refresh!
  return <SmartSocialBar label="global-social-bar" />
}
