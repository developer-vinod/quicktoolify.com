import { Metadata } from 'next';
import TracerouteToolClient from './TracerouteToolClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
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
  );
}
