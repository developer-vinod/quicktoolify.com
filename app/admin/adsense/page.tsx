import type { Metadata } from 'next'
import { Suspense } from 'react'
import AdSenseDashboard from './AdSenseDashboardClient'

export const metadata: Metadata = {
  title: 'AdSense Setup Dashboard — QuickToolify Admin',
  robots: { index: false, follow: false },
}

export default function AdSensePage() {
  return (
    <Suspense fallback={
      <div style={{ maxWidth: 900, margin: '80px auto', textAlign: 'center', fontFamily: 'system-ui, sans-serif', color: '#6b7280' }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>⏳</div>
        <p>Loading AdSense Dashboard...</p>
      </div>
    }>
      <AdSenseDashboard />
    </Suspense>
  )
}
