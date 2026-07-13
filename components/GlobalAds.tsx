'use client'
import { useEffect, useState } from 'react'
import { isAdsEnabled } from './adHelpers'
import { SmartSocialBar, SmartVignette, SmartInPagePush } from './SmartAdSlots'
import { usePathname } from 'next/navigation'
import StickySkyscraper from './StickySkyscraper'

export default function GlobalAds() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  // Always render on server — hydration safe
  // Client-side: skip admin + check ads enabled
  if (mounted && (!isAdsEnabled() || pathname?.startsWith('/qt-controller'))) return null
  if (!mounted && pathname?.startsWith('/qt-controller')) return null

  return (
    <>
      <SmartSocialBar label="global-social-bar" />
      <SmartVignette label="global-vignette" />
      <SmartInPagePush label="global-inpage-push" />
      <StickySkyscraper />
    </>
  )
}
