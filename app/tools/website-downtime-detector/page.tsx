import { Metadata } from 'next';
import WebsiteDowntimeDetectorClient from './WebsiteDowntimeDetectorClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
export const metadata: Metadata = {
  title: 'Website Downtime Detector | Check If Site is UP',
  description: 'Check if a website is up or down. Monitor website status and get instant HTTP response codes. Free website uptime checker online.',
  keywords: 'website status checker, is website down, check website up or down, uptime monitor, HTTP status',
  openGraph: {
    title: 'Website Downtime Detector',
    description: 'Check if any website is up or down instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/website-downtime-detector',
  },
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

export default function WebsiteDowntimeDetectorPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Website Downtime Detector',
    description: 'Check if websites are up or down',
    url: 'https://www.quicktoolify.com/tools/website-downtime-detector',
    applicationCategory: 'Utility',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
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
  );
}
