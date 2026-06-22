import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import EmailServerCheckerClient from './emailserverclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Email Server Checker - Check SMTP & MX Records',
  description: 'Check email server status and MX records. Verify SMTP configuration, DNS health, and email deliverability. Fix email issues instantly.',
  keywords: 'email server checker, MX record lookup, SMTP tester, email deliverability, DNS checker',
  openGraph: {
    title: 'Email Server Checker',
    description: 'Check email server status and verify MX records',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/email-server-status-checker',
  },
}

const faqs = [
  {
    question: 'What are MX records?',
    answer: 'MX (Mail Exchange) records are DNS records that tell mail servers where to send emails for a domain.',
  },
  {
    question: 'How do I fix email deliverability?',
    answer: 'Check your MX records, SPF, DKIM, and DMARC settings. Ensure your email server is not blacklisted.',
  },
  {
    question: 'What does SMTP mean?',
    answer: 'SMTP (Simple Mail Transfer Protocol) is the protocol used for sending emails. An SMTP server handles outgoing mail.',
  },
]

export default function EmailServerCheckerPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Email Server Checker"
        subtitle="Check MX records and email server status"
        description="Verify email server health, check MX records, and diagnose email deliverability issues instantly."
        category="Web Tools"
        categorySlug="web-tools"
        slug="email-server-status-checker"
        iconBg="#dbeafe"
        iconColor="#3b82f6"
      />
      <SimpleAdSlots position="top" />
      <EmailServerCheckerClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
