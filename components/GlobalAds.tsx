'use client'
import { isAdsEnabled } from './adHelpers'
import { SmartSocialBar, SmartVignette, SmartInPagePush } from './SmartAdSlots'
import { usePathname } from 'next/navigation'

/**
 * GlobalAds - loads high CPM ads with good UX:
 * - Social Bar: fast refresh, always visible
 * - Vignette: managed by SmartVignette
 * - In-Page Push: managed by SmartInPagePush
 */
export default function GlobalAds() {
  const pathname = usePathname()

  // Skip ads on admin panel only
  if (!isAdsEnabled() || pathname?.startsWith('/qt-controller')) return null

  return (
    <>
      <SmartSocialBar label="global-social-bar" />
      <SmartVignette label="global-vignette" />
      <SmartInPagePush label="global-inpage-push" />
    </>
  )
}
