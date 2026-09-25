import { Metadata } from 'next';
import IPWHOISLookupClient from './IPWHOISLookupClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/ip-whois-lookup`;

export const metadata: Metadata = {
  title: 'IP WHOIS Lookup | Domain Ownership Checker',
  description: 'Look up WHOIS information for any domain or IP address. Find domain owner, registrar, creation date, and more. Free online WHOIS lookup tool.',
  keywords: 'WHOIS lookup, domain ownership, IP lookup, whois checker, domain information',
  openGraph: {
    title: 'IP WHOIS Lookup Tool',
    description: 'Check domain ownership and registrar information',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ip-whois-lookup',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/ip-whois-lookup' },
};
const faqs = [
  {
    question: 'What is WHOIS?',
    answer: 'WHOIS is a database that stores information about domain registrations including owner details, registrar, creation date, expiration date, and nameservers. This public registry helps identify who owns a domain name.',
  },
  {
    question: 'Can I look up IP address WHOIS?',
    answer: 'Yes, you can look up WHOIS information for both domains and IP addresses. IP WHOIS shows the organization that owns or operates that IP address.',
  },
  {
    question: 'What information can I find?',
    answer: 'WHOIS lookup returns: Domain owner name, Registrar name, Domain creation date, Domain expiration date, Last updated date, Nameservers, Status codes, and Contact information (if public).',
  },
  {
    question: 'Is the information always publicly available?',
    answer: 'Most WHOIS information is public, but domain owners can use WHOIS privacy protection to hide their personal details. In such cases, you\'ll see the registrar or privacy service provider information instead.',
  },
  {
    question: 'Can I modify my WHOIS information?',
    answer: 'Yes, you can update your WHOIS information through your domain registrar. You can also enable WHOIS privacy protection to hide your personal details from public view.',
  },
];


const _faqSchema_ip_whois_lookup = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the IP WHOIS Lookup | Domain Ownership Checker?", acceptedAnswer: { '@type': 'Answer', text: "The IP WHOIS Lookup | Domain Ownership Checker is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the IP WHOIS Lookup | Domain Ownership Checker free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The IP WHOIS Lookup | Domain Ownership Checker is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the IP WHOIS Lookup | Domain Ownership Checker?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the IP WHOIS Lookup | Domain Ownership Checker?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the IP WHOIS Lookup | Domain Ownership Checker on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The IP WHOIS Lookup | Domain Ownership Checker is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the IP WHOIS Lookup | Domain Ownership Checker add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the IP WHOIS Lookup | Domain Ownership Checker is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_ip_whois_lookup = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use IP WHOIS Lookup | Domain Ownership Checker Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the IP WHOIS Lookup | Domain Ownership Checker. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ip-whois-lookup' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the IP WHOIS Lookup | Domain Ownership Checker requires.", url: 'https://www.quicktoolify.com/tools/ip-whois-lookup' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/ip-whois-lookup' }
  ],
};

const _breadcrumbSchema_ip_whois_lookup = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "IP WHOIS Lookup | Domain Ownership Checker", item: 'https://www.quicktoolify.com/tools/ip-whois-lookup' },
  ],
};

export default function IPWHOISLookupPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'IP WHOIS Lookup',
    description: 'Look up domain ownership and IP address information',
    url: 'https://www.quicktoolify.com/tools/ip-whois-lookup',
    applicationCategory: 'Utility',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_ip_whois_lookup) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_ip_whois_lookup) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_ip_whois_lookup) }} />
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ToolHeader
        title="IP WHOIS Lookup"
        subtitle="Domain & IP WHOIS information"
        description="Look up domain ownership, registrar information, and nameservers. Check WHOIS records for any domain or IP address instantly."
      />
        <SimpleAdSlots position="top" />
      <IPWHOISLookupClient />


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">IP</span><span className="j2p-stat-lbl">& Domain</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Owner</span><span className="j2p-stat-lbl">Info</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Registrar</span><span className="j2p-stat-lbl">Data</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About ip-whois-lookup">
          <div className="j2p-seo-content">
            <h2 id="about">IP WHOIS Lookup — Check IP Address & Domain WHOIS Free Online</h2>
            <p>Look up WHOIS information for any IP address or domain. Find owner, registrar, creation date, nameservers and contact information.</p>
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
          <li>✓ Domain and IP address lookups</li>
          <li>✓ Domain registrar information</li>
          <li>✓ Creation and expiration dates</li>
          <li>✓ Nameserver details</li>
          <li>✓ Owner and admin contact info</li>
          <li>✓ Domain status and history</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
