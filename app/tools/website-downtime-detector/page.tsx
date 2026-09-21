import { Metadata } from 'next';
import WebsiteDowntimeDetectorClient from './WebsiteDowntimeDetectorClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/website-downtime-detector`;

export const metadata: Metadata = {
  title: 'Website Downtime Detector | Check If Site is UP',
  description: 'Check if a website is up or down. Monitor website status and get instant HTTP response codes. Free website uptime checker online.',
  keywords: 'website status checker, is website down, check website up or down, uptime monitor, HTTP status',
  openGraph: {
    title: 'Website Downtime Detector',
    description: 'Check if any website is up or down instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/website-downtime-checker',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/website-downtime-checker' },
};
const faqs = [
  {
    question: 'How does the uptime detector work?',
    answer: 'The tool sends an HTTP request to the website and checks the response code. Status 200-299 means the site is UP. 4xx and 5xx codes indicate problems.',
  },
  {
    question: 'What do HTTP status codes mean?',
    answer: 'HTTP codes indicate response status: 200 = OK, 301/302 = Redirect, 404 = Not Found, 500-503 = Server Error. Codes 200-299 generally mean the site is reachable.',
  },
  {
    question: 'Why does my site show as down?',
    answer: 'Common reasons: Server maintenance, network issues, DNS problems, firewall blocking, or SSL certificate issues. Check with your hosting provider if the status seems wrong.',
  },
  {
    question: 'Can I monitor continuous uptime?',
    answer: 'This tool provides instant status checks. For continuous monitoring, use dedicated uptime monitoring services that check at regular intervals.',
  },
  {
    question: 'Does this check only the homepage?',
    answer: 'The tool checks the specified URL. You can check any page on a site, not just the homepage.',
  },
];


const _faqSchema_website_downtime_detector = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Website Downtime Detector | Check If Site is UP?", acceptedAnswer: { '@type': 'Answer', text: "The Website Downtime Detector | Check If Site is UP is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Website Downtime Detector | Check If Site is UP free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Website Downtime Detector | Check If Site is UP is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Website Downtime Detector | Check If Site is UP?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Website Downtime Detector | Check If Site is UP?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Website Downtime Detector | Check If Site is UP on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Website Downtime Detector | Check If Site is UP is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Website Downtime Detector | Check If Site is UP add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Website Downtime Detector | Check If Site is UP is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_website_downtime_detector = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Website Downtime Detector | Check If Site is UP Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Website Downtime Detector | Check If Site is UP. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/website-downtime-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Website Downtime Detector | Check If Site is UP requires.", url: 'https://www.quicktoolify.com/tools/website-downtime-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/website-downtime-checker' }
  ],
};

const _breadcrumbSchema_website_downtime_detector = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Website Downtime Detector | Check If Site is UP", item: 'https://www.quicktoolify.com/tools/website-downtime-checker' },
  ],
};

export default function WebsiteDowntimeDetectorPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Website Downtime Detector',
    description: 'Check if websites are up or down',
    url: 'https://www.quicktoolify.com/tools/website-downtime-checker',
    applicationCategory: 'Utility',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_website_downtime_detector) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_website_downtime_detector) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_website_downtime_detector) }} />
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ToolHeader
        title="Website Downtime Detector"
          subtitle="Check website availability"
        description="Instantly check if any website is up or down. Get HTTP status codes and response information to diagnose connectivity issues."
      />
        <SimpleAdSlots position="top" />
      <WebsiteDowntimeDetectorClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Instant website status check</li>
          <li>✓ HTTP status code display</li>
          <li>✓ Response time measurement</li>
          <li>✓ Status interpretation guide</li>
          <li>✓ Works with any domain</li>
          <li>✓ Real-time results</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
    </>

  );
}
