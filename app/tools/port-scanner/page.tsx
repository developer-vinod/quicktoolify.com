import { Metadata } from 'next';
import PortScannerClient from './PortScannerClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/port-scanner`;

export const metadata: Metadata = {
  title: 'Port Scanner | Check Open Ports Online',
  description: 'Scan for open ports on any host or IP address. Check common ports like SSH (22), HTTP (80), HTTPS (443), and more. Free online port scanner.',
  keywords: 'port scanner, open ports, port checker, network scanner, port scan online',
  openGraph: {
    title: 'Port Scanner Tool',
    description: 'Check which ports are open on any host',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/port-scanner',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/port-scanner' },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};
const faqs = [
  {
    question: 'What is port scanning?',
    answer: 'Port scanning is checking which ports on a server are open and accepting connections. Ports are virtual endpoints where network services run (e.g., 80 for HTTP, 443 for HTTPS).',
  },
  {
    question: 'Is port scanning legal?',
    answer: 'Port scanning your own systems is legal. Scanning systems you don\'t own without permission is illegal. Always get authorization before scanning external systems.',
  },
  {
    question: 'What are common ports?',
    answer: 'Common ports: 21 (FTP), 22 (SSH), 25 (SMTP), 80 (HTTP), 443 (HTTPS), 3306 (MySQL), 5432 (PostgreSQL), 6379 (Redis), 27017 (MongoDB).',
  },
  {
    question: 'Should I close unused ports?',
    answer: 'Yes, closing unnecessary open ports improves security. Each open port is a potential entry point for attacks. Only keep essential services running.',
  },
  {
    question: 'Why might a port show as closed?',
    answer: 'Ports can be closed due to: firewall rules, service not running, network configuration, or intentional blocking. This is normal and provides security.',
  },
];


const _faqSchema_port_scanner = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Port Scanner?", acceptedAnswer: { '@type': 'Answer', text: "The Port Scanner is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Port Scanner free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Port Scanner is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Port Scanner?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Port Scanner?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Port Scanner on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Port Scanner is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Port Scanner add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Port Scanner is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_port_scanner = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Port Scanner Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Port Scanner. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/port-scanner' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Port Scanner requires.", url: 'https://www.quicktoolify.com/tools/port-scanner' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/port-scanner' }
  ],
};

const _breadcrumbSchema_port_scanner = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Port Scanner", item: 'https://www.quicktoolify.com/tools/port-scanner' },
  ],
};

export default function PortScannerPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Port Scanner',
    description: 'Scan for open ports on network hosts',
    url: 'https://www.quicktoolify.com/tools/port-scanner',
    applicationCategory: 'Utility',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_port_scanner) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_port_scanner) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_port_scanner) }} />
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ToolHeader
        title="Port Scanner"
          subtitle="Scan open TCP/UDP ports"
        description="Scan network ports to check which services are running. Identify open ports and running services on any host or IP address."
      />
        <SimpleAdSlots position="top" />
      <PortScannerClient />


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Common</span><span className="j2p-stat-lbl">Ports</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Custom</span><span className="j2p-stat-lbl">Range</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Scan</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About port-scanner">
          <div className="j2p-seo-content">
            <h2 id="about">Port Scanner — Scan Open Ports on Any Host Free Online</h2>
            <p>Scan open ports on any IP address or hostname. Checks common ports (80, 443, 22, 21, 3306) and custom port ranges.</p>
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
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Scan multiple ports</li>
          <li>✓ Service identification</li>
          <li>✓ Common ports reference</li>
          <li>✓ Custom port selection</li>
          <li>✓ Security insights</li>
          <li>✓ Port purpose descriptions</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
