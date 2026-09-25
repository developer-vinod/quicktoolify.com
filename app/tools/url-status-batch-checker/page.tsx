import { Metadata } from 'next';
import URLStatusBatchCheckerClient from './URLStatusBatchCheckerClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/url-status-batch-checker`;

export const metadata: Metadata = {
  title: 'URL Status Batch Checker | Check Multiple URLs',
  description: 'Check status of multiple URLs at once. Batch verify website uptime and HTTP status codes. Free online bulk URL checker.',
  keywords: 'batch url checker, check multiple urls, bulk url status, website status checker, url validator',
  openGraph: {
    title: 'URL Status Batch Checker',
    description: 'Check multiple website URLs at the same time',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/url-status-batch-checker',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/url-status-batch-checker' },
};
const faqs = [
  {
    question: 'How many URLs can I check?',
    answer: 'You can check as many URLs as you want. Paste them one per line. The tool will check each URL and show results in a table.',
  },
  {
    question: 'What status information is shown?',
    answer: 'For each URL, the tool shows: HTTP status code (200, 404, 500, etc.), status text (OK, Not Found, etc.), and an UP/DOWN indicator.',
  },
  {
    question: 'What does the status code mean?',
    answer: 'HTTP codes: 2xx = OK (UP), 3xx = Redirect, 4xx = Client Error, 5xx = Server Error (DOWN). Most 2xx codes mean the site is accessible.',
  },
  {
    question: 'Why do I see connection errors?',
    answer: 'Errors occur when: the URL is unreachable, domain doesn\'t exist, server is down, network is blocked, or timeout (takes >5 seconds).',
  },
  {
    question: 'Can I export the results?',
    answer: 'You can copy the URL from results table. For bulk export, manually select and copy the table, or take a screenshot.',
  },
];


const _faqSchema_url_status_batch_checker = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the URL Status Batch Checker | Check Multiple URLs?", acceptedAnswer: { '@type': 'Answer', text: "The URL Status Batch Checker | Check Multiple URLs is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the URL Status Batch Checker | Check Multiple URLs free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The URL Status Batch Checker | Check Multiple URLs is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the URL Status Batch Checker | Check Multiple URLs?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the URL Status Batch Checker | Check Multiple URLs?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the URL Status Batch Checker | Check Multiple URLs on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The URL Status Batch Checker | Check Multiple URLs is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the URL Status Batch Checker | Check Multiple URLs add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the URL Status Batch Checker | Check Multiple URLs is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_url_status_batch_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use URL Status Batch Checker | Check Multiple URLs Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the URL Status Batch Checker | Check Multiple URLs. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/url-status-batch-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the URL Status Batch Checker | Check Multiple URLs requires.", url: 'https://www.quicktoolify.com/tools/url-status-batch-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/url-status-batch-checker' }
  ],
};

const _breadcrumbSchema_url_status_batch_checker = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "URL Status Batch Checker | Check Multiple URLs", item: 'https://www.quicktoolify.com/tools/url-status-batch-checker' },
  ],
};

export default function URLStatusBatchCheckerPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'URL Status Batch Checker',
    description: 'Check status of multiple URLs simultaneously',
    url: 'https://www.quicktoolify.com/tools/url-status-batch-checker',
    applicationCategory: 'Utility',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_url_status_batch_checker) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_url_status_batch_checker) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_url_status_batch_checker) }} />
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <ToolHeader
          title="URL Status Batch Checker"
          subtitle="Bulk HTTP status checks"
          description="Check HTTP status and uptime for multiple URLs simultaneously. Perfect for monitoring websites, validating links, and bulk verification."
        />
        <SimpleAdSlots position="top" />
      <URLStatusBatchCheckerClient />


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

        <section className="j2p-seo-section" aria-label="About url-status-batch-checker">
          <div className="j2p-seo-content">
            <h2 id="about">Url Status Batch Checker — Free Online Tool</h2>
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
          <li>✓ Check unlimited URLs</li>
          <li>✓ Batch processing</li>
          <li>✓ HTTP status codes</li>
          <li>✓ UP/DOWN indicators</li>
          <li>✓ Results summary</li>
          <li>✓ Instant feedback</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
