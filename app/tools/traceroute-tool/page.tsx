import { Metadata } from 'next';
import TracerouteToolClient from './TracerouteToolClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/traceroute-tool`;

export const metadata: Metadata = {
  title: 'Traceroute Tool | Trace Network Path Online',
  description: 'Trace the network path taken by packets to a destination. Identify latency, hops, and routing information. Free online traceroute tool.',
  keywords: 'traceroute, trace route, network path, ping trace, hop analysis, network diagnostic',
  openGraph: {
    title: 'Traceroute Tool',
    description: 'Trace network path to any destination',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/traceroute-tool',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/traceroute-tool' },
};
const faqs = [
  {
    question: 'What does traceroute do?',
    answer: 'Traceroute shows the network path (hops) that packets take from your computer to a destination server. Each hop represents a router the packet passes through.',
  },
  {
    question: 'How is traceroute different from ping?',
    answer: 'Ping checks if a destination is reachable, measuring round-trip time to one host. Traceroute shows the entire path packets take, revealing each router hop.',
  },
  {
    question: 'What is TTL (Time To Live)?',
    answer: 'TTL is a counter in network packets that decrements at each hop. When TTL reaches 0, the packet is discarded. This is how traceroute discovers hops.',
  },
  {
    question: 'What do asterisks (*) mean in results?',
    answer: 'Asterisks indicate that the router at that hop didn\'t respond to the traceroute request. This is normal - many routers are configured not to respond.',
  },
  {
    question: 'Why is traceroute useful?',
    answer: 'Traceroute helps diagnose network issues, identify where connection problems occur, analyze routing, and understand network topology.',
  },
];


const _faqSchema_traceroute_tool = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Traceroute Tool?", acceptedAnswer: { '@type': 'Answer', text: "The Traceroute Tool is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Traceroute Tool free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Traceroute Tool is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Traceroute Tool?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Traceroute Tool?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Traceroute Tool on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Traceroute Tool is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Traceroute Tool add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Traceroute Tool is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_traceroute_tool = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Traceroute Tool Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Traceroute Tool. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/traceroute-tool' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Traceroute Tool requires.", url: 'https://www.quicktoolify.com/tools/traceroute-tool' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/traceroute-tool' }
  ],
};

const _breadcrumbSchema_traceroute_tool = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Traceroute Tool", item: 'https://www.quicktoolify.com/tools/traceroute-tool' },
  ],
};

export default function TracerouteToolPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Traceroute Tool',
    description: 'Trace network route to any destination host',
    url: 'https://www.quicktoolify.com/tools/traceroute-tool',
    applicationCategory: 'Utility',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_traceroute_tool) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_traceroute_tool) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_traceroute_tool) }} />
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <ToolHeader
          title="Traceroute Tool"
          subtitle="Trace network route to host"
          description="Trace the network path packets take to reach a destination. Analyze hops, latency, and identify routing issues instantly."
        />
        <SimpleAdSlots position="top" />
      <TracerouteToolClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Show all network hops</li>
          <li>✓ Hop-by-hop diagnostics</li>
          <li>✓ Latency per hop</li>
          <li>✓ Router identification</li>
          <li>✓ Route analysis</li>
          <li>✓ Network debugging</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
    </>

  );
}
