import { Metadata } from 'next';
import PortScannerClient from './PortScannerClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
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
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ToolHeader
        title="Port Scanner"
          subtitle="Scan open TCP/UDP ports"
        description="Scan network ports to check which services are running. Identify open ports and running services on any host or IP address."
      />
        <SimpleAdSlots position="top" />
      <PortScannerClient />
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
    </ToolLayout>
  );
}
