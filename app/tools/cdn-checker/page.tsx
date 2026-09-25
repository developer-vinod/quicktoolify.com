import { Metadata } from 'next';
import CDNCheckerClient from './CDNCheckerClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/cdn-checker`;

export const metadata: Metadata = {
  title: 'CDN Checker | Detect Content Delivery Network',
  description: 'Detect which CDN a website uses. Check if site uses Cloudflare, AWS CloudFront, Fastly, Akamai, or other CDN providers.',
  keywords: 'CDN detector, check CDN, Cloudflare detector, CDN analyzer, content delivery network',
  openGraph: {
    title: 'CDN Checker Tool',
    description: 'Detect which content delivery network a website uses',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/cdn-checker',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/cdn-checker' },
};
const faqs = [
  {
    question: 'What is a CDN?',
    answer: 'A CDN (Content Delivery Network) is a network of servers distributed globally to deliver website content faster to users by serving from servers geographically closer to them.',
  },
  {
    question: 'Why would a website use a CDN?',
    answer: 'CDNs improve website speed, reduce bandwidth costs, provide DDoS protection, handle traffic spikes, and improve reliability by caching content on edge servers worldwide.',
  },
  {
    question: 'How does the detection work?',
    answer: 'The tool checks HTTP response headers (like CF-Ray for Cloudflare, Server header, X-CDN header) to identify which CDN provider is serving the content.',
  },
  {
    question: 'What if no CDN is detected?',
    answer: 'If no CDN is detected, the website may be using: its own servers, an origin server without CDN, a CDN not in our detection list, or the CDN hides its identity.',
  },
  {
    question: 'Can I hide the CDN I\'m using?',
    answer: 'Most CDN providers allow you to hide or mask their identity by adjusting settings, though some security services may still detect it.',
  },
];


const _faqSchema_cdn_checker = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the CDN Checker | Detect Content Delivery Network?", acceptedAnswer: { '@type': 'Answer', text: "The CDN Checker | Detect Content Delivery Network is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the CDN Checker | Detect Content Delivery Network free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The CDN Checker | Detect Content Delivery Network is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the CDN Checker | Detect Content Delivery Network?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the CDN Checker | Detect Content Delivery Network?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the CDN Checker | Detect Content Delivery Network on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The CDN Checker | Detect Content Delivery Network is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the CDN Checker | Detect Content Delivery Network add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the CDN Checker | Detect Content Delivery Network is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_cdn_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use CDN Checker | Detect Content Delivery Network Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the CDN Checker | Detect Content Delivery Network. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/cdn-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the CDN Checker | Detect Content Delivery Network requires.", url: 'https://www.quicktoolify.com/tools/cdn-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/cdn-checker' }
  ],
};

const _breadcrumbSchema_cdn_checker = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "CDN Checker | Detect Content Delivery Network", item: 'https://www.quicktoolify.com/tools/cdn-checker' },
  ],
};

export default function CDNCheckerPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'CDN Checker',
    description: 'Detect content delivery network providers',
    url: 'https://www.quicktoolify.com/tools/cdn-checker',
    applicationCategory: 'Utility',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_cdn_checker) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_cdn_checker) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_cdn_checker) }} />
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ToolHeader
        title="CDN Checker"
        subtitle="Detect CDN provider"
        description="Identify which content delivery network a website is using. Detect Cloudflare, AWS CloudFront, Fastly, Akamai, and more CDN providers."
      />
        <SimpleAdSlots position="top" />
      <CDNCheckerClient />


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

        <section className="j2p-seo-section" aria-label="About cdn-checker">
          <div className="j2p-seo-content">
            <h2 id="about">Cdn Checker — Free Online Tool</h2>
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
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Detect major CDN providers</li>
          <li>✓ Supports 6+ popular CDNs</li>
          <li>✓ Checks multiple detection methods</li>
          <li>✓ HTTP header analysis</li>
          <li>✓ Instant results</li>
          <li>✓ Works with any domain</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
