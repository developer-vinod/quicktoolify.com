import { Metadata } from 'next';
import CDNCheckerClient from './CDNCheckerClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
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
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ToolHeader
        title="CDN Checker"
        subtitle="Detect CDN provider"
        description="Identify which content delivery network a website is using. Detect Cloudflare, AWS CloudFront, Fastly, Akamai, and more CDN providers."
      />
        <SimpleAdSlots position="top" />
      <CDNCheckerClient />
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
    </ToolLayout>
  );
}
