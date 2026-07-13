'use client'
import { isAdsEnabled } from './adHelpers'
import { SmartSocialBar, SmartVignette, SmartInPagePush } from './SmartAdSlots'
import { usePathname } from 'next/navigation'
import StickySkyscraper from './StickySkyscraper'

export default function GlobalAds() {
  const pathname = usePathname()

  if (!isAdsEnabled() || pathname?.startsWith('/qt-controller')) return null

  return (
    <>
      <SmartSocialBar label="global-social-bar" />
      <SmartVignette label="global-vignette" />
      <SmartInPagePush label="global-inpage-push" />
      {/* Sticky 160x600 on ALL pages — left + right */}
      <StickySkyscraper />
    </>
  )
}
