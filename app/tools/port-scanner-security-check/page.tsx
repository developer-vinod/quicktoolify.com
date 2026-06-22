import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import PortScannerClient from './portscannerClient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Port Scanner Online - Check Open Ports',
  description: 'Free online port scanner. Scan open ports on any server. Check network security and identify listening services instantly.',
  keywords: 'port scanner, open ports checker, network scanner, port check, security scanner',
  openGraph: {
    title: 'Port Scanner',
    description: 'Scan open ports on any server instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/port-scanner-security-check',
  },
}

const faqs = [
  {
    question: 'What is a port scan?',
    answer: 'A port scan checks which ports on a server are open and listening for connections. Used for security auditing.',
  },
  {
    question: 'Is port scanning legal?',
    answer: 'Only scan servers you own or have permission to test. Unauthorized scanning may be illegal.',
  },
  {
    question: 'How long does scanning take?',
    answer: 'Typical scans complete in seconds to minutes depending on the number of ports checked.',
  },
]

export default function PortScannerPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Port Scanner"
        subtitle="Check open ports on any server"
        description="Free online port scanner. Identify open ports, running services, and network security vulnerabilities. Fast and accurate."
        category="Web Tools"
        categorySlug="web-tools"
        slug="port-scanner-security-check"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <PortScannerClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
