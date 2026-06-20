import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import IPWhoisClient from './ipwhoisClient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'IP WHOIS Lookup - Find IP Information',
  description: 'Look up IP address information. Find location, ISP, organization, and other details. Free IP WHOIS lookup tool.',
  keywords: 'IP whois lookup, IP information, IP location, ISP lookup, IP address lookup',
  openGraph: {
    title: 'IP WHOIS Lookup',
    description: 'Find information about any IP address instantly',
    type: 'website',
    url: 'https://quicktoolify.com/tools/ip-whois-lookup-advanced',
  },
}

const faqs = [
  {
    question: 'What is WHOIS?',
    answer: 'WHOIS is a database service that provides information about the registration of internet domain names and IP addresses.',
  },
  {
    question: 'Can I find my own IP?',
    answer: 'Yes, leave the IP field blank and click "Find My IP" to discover your public IP address.',
  },
  {
    question: 'What information is provided?',
    answer: 'Country, region, city, ISP, organization, timezone, and other registration details.',
  },
]

export default function IPWhoisLookupPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="IP WHOIS Lookup"
        subtitle="Find IP address information instantly"
        description="Look up IP address details including location, ISP, organization, and registration info. Free and fast."
        category="Web Tools"
        categorySlug="web-tools"
        slug="ip-whois-lookup-advanced"
        iconBg="#dbeafe"
        iconColor="#3b82f6"
      />
      <SimpleAdSlots position="top" />
      <IPWhoisClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
