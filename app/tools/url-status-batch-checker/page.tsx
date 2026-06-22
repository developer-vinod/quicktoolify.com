import { Metadata } from 'next';
import URLStatusBatchCheckerClient from './URLStatusBatchCheckerClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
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
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <ToolHeader
          title="URL Status Batch Checker"
          subtitle="Bulk HTTP status checks"
          description="Check HTTP status and uptime for multiple URLs simultaneously. Perfect for monitoring websites, validating links, and bulk verification."
        />
        <SimpleAdSlots position="top" />
      <URLStatusBatchCheckerClient />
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
    </ToolLayout>
  );
}
