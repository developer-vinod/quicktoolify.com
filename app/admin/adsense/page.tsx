import type { Metadata } from 'next'
import AdSenseDashboard from './AdSenseDashboardClient'

export const metadata: Metadata = {
  title: 'AdSense Setup Dashboard — QuickToolify Admin',
  robots: { index: false, follow: false },
}

export default function AdSensePage() {
  return <AdSenseDashboard />
}
