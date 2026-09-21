import { Metadata } from 'next';
import EmailServerCheckerClient from './EmailServerCheckerClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/email-server-checker`;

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
  alternates: { canonical: 'https://www.quicktoolify.com/tools/email-server-checker' },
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


const _faqSchema_email_server_checker = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Email Server Checker | Validate Email Hosting?", acceptedAnswer: { '@type': 'Answer', text: "The Email Server Checker | Validate Email Hosting is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Email Server Checker | Validate Email Hosting free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Email Server Checker | Validate Email Hosting is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Email Server Checker | Validate Email Hosting?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Email Server Checker | Validate Email Hosting?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Email Server Checker | Validate Email Hosting on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Email Server Checker | Validate Email Hosting is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Email Server Checker | Validate Email Hosting add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Email Server Checker | Validate Email Hosting is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_email_server_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Email Server Checker | Validate Email Hosting Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Email Server Checker | Validate Email Hosting. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/email-server-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Email Server Checker | Validate Email Hosting requires.", url: 'https://www.quicktoolify.com/tools/email-server-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/email-server-checker' }
  ],
};

const _breadcrumbSchema_email_server_checker = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Email Server Checker | Validate Email Hosting", item: 'https://www.quicktoolify.com/tools/email-server-checker' },
  ],
};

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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_email_server_checker) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_email_server_checker) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_email_server_checker) }} />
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
    </>

  );
}
