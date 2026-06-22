import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import WebsiteDowntimeClient from './websitedowntimeclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Website Downtime Detector - Check if Site is Down',
  description: 'Free website downtime detector. Check if a website is up or down. Get response time, status codes, and uptime history.',
  keywords: 'website downtime detector, is website down, check if site is up, website status checker, uptime monitor',
  openGraph: {
    title: 'Website Downtime Detector',
    description: 'Check if any website is up or down instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/website-downtime-checker',
  },
}

const faqs = [
  {
    question: 'How does the detector work?',
    answer: 'It pings the website server and checks the HTTP response status in real-time.',
  },
  {
    question: 'Can I monitor multiple websites?',
    answer: 'Yes! Check multiple URLs by entering them one at a time or separated by commas.',
  },
  {
    question: 'What response codes mean?',
    answer: '200=OK, 404=Not Found, 500=Server Error, 503=Service Unavailable. See details in the results.',
  },
]

export default function WebsiteDowntimeCheckerPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Website Downtime Detector"
        subtitle="Check if website is up or down"
        description="Free uptime monitor. Check website status, response time, and get alerts for downtime. Real-time monitoring."
        category="Web Tools"
        categorySlug="web-tools"
        slug="website-downtime-checker"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <WebsiteDowntimeClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
