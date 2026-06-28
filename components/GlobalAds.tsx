'use client'
import { useEffect } from 'react'
import { isAdsEnabled } from './adHelpers'
import { AD_PROVIDERS } from './adProviders'

/**
 * GlobalAds — loads overlay/push ads with a delay after user interaction.
 *
 * Strategy:
 * - Social Bar: loads after 3s (non-intrusive, bottom bar)
 * - Vignette: loads after first user scroll (less jarring UX)
 * - In-Page Push: loads after 5s (gives page time to fully render first)
 *
 * This prevents the popup storm on page load that blocks content.
 */
export default function GlobalAds() {
  useEffect(() => {
    if (!isAdsEnabled()) return

    // ── Social Bar — load after 3s (bottom bar, least intrusive) ──
    const socialTimer = setTimeout(() => {
      if ((window as any).__socialBarLoaded) return
      ;(window as any).__socialBarLoaded = true
      const s = document.createElement('script')
      s.src = AD_PROVIDERS['social'].src
      document.head.appendChild(s)
    }, 3000)

    // ── Vignette — load after first scroll (user is engaged) ──────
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
    // Fallback: load after 8s even if no scroll
    const vignetteTimer = setTimeout(loadVignette, 8000)
    window.addEventListener('scroll', loadVignette, { passive: true, once: true })

    // ── In-Page Push — load after 5s ──────────────────────────────
    const pushTimer = setTimeout(() => {
      if ((window as any).__inpagePushLoaded) return
      ;(window as any).__inpagePushLoaded = true
      const s = document.createElement('script')
      s.dataset.zone = AD_PROVIDERS['inpage-push'].zone
      s.src = AD_PROVIDERS['inpage-push'].src
      document.body.appendChild(s)
    }, 5000)

    return () => {
      clearTimeout(socialTimer)
      clearTimeout(vignetteTimer)
      clearTimeout(pushTimer)
      window.removeEventListener('scroll', loadVignette)
    }
  }, [])

  return null
}
