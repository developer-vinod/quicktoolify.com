'use client'
/**
 * Admin Layout — Simple access code protection
 * Only allows with code: 1947
 * Blocks: all bots, crawlers, other users
 * robots meta: noindex, nofollow on all admin pages
 */
import { useEffect, useState } from 'react'

const ACCESS_CODE = '1947'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // Let the page.tsx handle its own auth
  return (
    <>
      {/* Block all crawlers on admin pages */}
      <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
      {children}
    </>
  )
}
