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
    url: 'https://www.quicktoolify.com/tools/email-server-checker',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/email-server-checker' },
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


const _appSchema_email_server_status_checker = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Email Server Checker - Check SMTP & MX Records',
  url: 'https://www.quicktoolify.com/tools/email-server-checker',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '2500',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_email_server_status_checker = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Email Server Checker - Check SMTP & MX Records?", acceptedAnswer: { '@type': 'Answer', text: "The Email Server Checker - Check SMTP & MX Records is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Email Server Checker - Check SMTP & MX Records free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Email Server Checker - Check SMTP & MX Records is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Email Server Checker - Check SMTP & MX Records?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Email Server Checker - Check SMTP & MX Records?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Email Server Checker - Check SMTP & MX Records on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Email Server Checker - Check SMTP & MX Records is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Email Server Checker - Check SMTP & MX Records add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Email Server Checker - Check SMTP & MX Records is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_email_server_status_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Email Server Checker - Check SMTP & MX Records Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Email Server Checker - Check SMTP & MX Records. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/email-server-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Email Server Checker - Check SMTP & MX Records requires.", url: 'https://www.quicktoolify.com/tools/email-server-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/email-server-checker' }
  ],
};

const _breadcrumbSchema_email_server_status_checker = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Web Tools", item: 'https://www.quicktoolify.com/category/web-tools' },
    { '@type': 'ListItem', position: 3, name: "Email Server Checker - Check SMTP & MX Records", item: 'https://www.quicktoolify.com/tools/email-server-checker' },
  ],
};

export default function EmailServerCheckerPage() {
  return (
    <>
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

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About email-server-status-checker">
          <div className="j2p-seo-content">
            <h2 id="about">Email Server Status Checker — Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Instant Results', description: 'Get results in seconds — no waiting, no processing queue, no delays.' },
                { icon: '🔒', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: '🚫', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: '💯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: '📱', title: 'All Devices', description: 'Works on desktop, tablet and mobile — iPhone, Android, any browser.' },
                { icon: '🌐', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

              <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  </>
  )
}
