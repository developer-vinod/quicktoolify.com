'use client'
import { usePathname } from 'next/navigation'
import StickySkyscraper from './StickySkyscraper'

// GlobalAds: only sticky sidebar ads (body-level scripts moved to layout.tsx)
export default function GlobalAds() {
  const pathname = usePathname()
  if (pathname?.startsWith('/qt-controller')) return null
  return <StickySkyscraper />
}
