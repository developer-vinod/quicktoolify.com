import { Metadata } from 'next';
import EmailServerCheckerClient from './EmailServerCheckerClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
export const metadata: Metadata = {
  title: 'Email Server Checker | Validate Email Hosting',
  description: 'Check if email address is valid and verify email server configuration. Validate MX records and SMTP connectivity. Free email validation tool.',
  keywords: 'email validator, email server checker, MX record checker, SMTP checker, email verification',
  openGraph: {
    title: 'Email Server Checker',
    description: 'Validate email addresses and check email server configuration',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/email-server-checker',
  },
};

const faqs = [
  {
    question: 'What does email validation check?',
    answer: 'Email validation verifies: format is correct, domain exists, MX records are configured, and SMTP server is reachable and can receive mail.',
  },
  {
    question: 'What are MX records?',
    answer: 'MX (Mail Exchange) records tell email systems where to send emails for a domain. They point to mail servers that handle email for that domain.',
  },
  {
    question: 'Does this verify email inbox exists?',
    answer: 'This tool cannot verify if a specific mailbox exists without attempting delivery. It only checks if the domain\'s mail server is configured and reachable.',
  },
  {
    question: 'Why does validation fail for a real email?',
    answer: 'Reasons include: domain has firewall rules, SMTP server blocks verification attempts, or the tool has network connectivity issues.',
  },
  {
    question: 'Can I validate bulk email lists?',
    answer: 'This tool validates one email at a time. For bulk validation, you\'d need to check each email separately or use dedicated email list validation services.',
  },
];

export default function EmailServerCheckerPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Email Server Checker',
    description: 'Validate email addresses and verify email server configuration',
    url: 'https://www.quicktoolify.com/tools/email-server-checker',
    applicationCategory: 'Utility',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ToolHeader
        title="Email Server Checker"
          subtitle="Check MX & SMTP settings"
        description="Validate email addresses and check email server configuration. Verify MX records, SMTP connectivity, and domain mail hosting."
      />
        <SimpleAdSlots position="top" />
      <EmailServerCheckerClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Email format validation</li>
          <li>✓ Domain verification</li>
          <li>✓ MX record lookup</li>
          <li>✓ SMTP server check</li>
          <li>✓ Mail hosting detection</li>
          <li>✓ Server reachability test</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
