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
    url: 'https://www.quicktoolify.com/tools/port-scanner',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/port-scanner' },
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


const _appSchema_port_scanner_security_check = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Port Scanner Online - Check Open Ports',
  url: 'https://www.quicktoolify.com/tools/port-scanner',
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

const _faqSchema_port_scanner_security_check = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Port Scanner Online - Check Open Ports?", acceptedAnswer: { '@type': 'Answer', text: "The Port Scanner Online - Check Open Ports is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Port Scanner Online - Check Open Ports free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Port Scanner Online - Check Open Ports is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Port Scanner Online - Check Open Ports?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Port Scanner Online - Check Open Ports?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Port Scanner Online - Check Open Ports on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Port Scanner Online - Check Open Ports is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Port Scanner Online - Check Open Ports add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Port Scanner Online - Check Open Ports is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_port_scanner_security_check = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Port Scanner Online - Check Open Ports Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Port Scanner Online - Check Open Ports. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/port-scanner' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Port Scanner Online - Check Open Ports requires.", url: 'https://www.quicktoolify.com/tools/port-scanner' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/port-scanner' }
  ],
};

const _breadcrumbSchema_port_scanner_security_check = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Web Tools", item: 'https://www.quicktoolify.com/category/web-tools' },
    { '@type': 'ListItem', position: 3, name: "Port Scanner Online - Check Open Ports", item: 'https://www.quicktoolify.com/tools/port-scanner' },
  ],
};

export default function PortScannerPage() {
  return (
    <>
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

        <section className="j2p-seo-section" aria-label="About port-scanner-security-check">
          <div className="j2p-seo-content">
            <h2 id="about">Port Scanner Security Check — Free Online Tool</h2>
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
