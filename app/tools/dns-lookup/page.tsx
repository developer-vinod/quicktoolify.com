import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import DnsLookupClient from './DnsLookupClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/dns-lookup`;

export const metadata: Metadata = {
  title: 'DNS Lookup Tool   -   Check DNS Records Free Online',
  description: 'DNS lookup tool to check A, MX, CNAME, TXT, NS records for any domain. Free DNS record checker online.',
  keywords: 'dns lookup, dns checker, check dns records, mx records lookup, dns record checker',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'DNS Lookup Tool   -   Free Online | QuickToolify',
    description: 'Check DNS records instantly. A, MX, CNAME, TXT, NS records. Free, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=DNS%20Lookup%20Tool&category=Web+Tools&color=%230ea5e9&emoji=%F0%9F%8C%90`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DNS Lookup Tool Free | QuickToolify',
    description: 'Check DNS records for any domain instantly. A, MX, CNAME, TXT records.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What is DNS?', answer: 'DNS (Domain Name System) translates domain names (google.com) into IP addresses. It\'s like the phonebook of the internet.' },
  { question: 'What are DNS records?', answer: 'DNS records are data files that contain routing information for domains. Common types: A (IP address), MX (mail), CNAME (alias), TXT (text), NS (nameserver).' },
  { question: 'What is an A record?', answer: 'An A record maps a domain name to its IPv4 address. For example: google.com â†’ 142.251.41.14' },
  { question: 'What is an MX record?', answer: 'MX (Mail Exchange) records specify email servers for a domain. Multiple MX records can set priority levels.' },
  { question: 'What is a CNAME?', answer: 'CNAME (Canonical Name) creates an alias for another domain. For example: www.example.com â†’ example.com' },
  { question: 'Why would I check DNS records?', answer: 'Debug email delivery issues, verify domain configuration, check hosting provider, diagnose connectivity problems, or verify domain ownership.' },
  { question: 'Is this tool free?', answer: 'Yes, 100% free. No signup, unlimited lookups, instant results.' },
  { question: 'How fast are results?', answer: 'DNS lookups are typically instant, usually within 1 second.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'DNS Lookup Tool',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Check DNS records (A, MX, CNAME, TXT, NS) for any domain instantly.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '8200', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Web Tools', item: `${SITE}/category/web-tools` },
      { '@type': 'ListItem', position: 3, name: 'DNS Lookup', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'What is My IP', slug: 'what-is-my-ip', description: 'Check your public IP address.', icon: 'ðŸŒ', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'SSL Certificate Info', slug: 'ssl-certificate-info', description: 'View SSL certificate details.', icon: 'ðŸ”’', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'HTTP Status Checker', slug: 'http-status-checker', description: 'Check HTTP status codes.', icon: 'ðŸ“Š', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Traceroute Tool', slug: 'traceroute-tool', description: 'Trace network path.', icon: 'ðŸ›£ï¸', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Port Scanner', slug: 'port-scanner', description: 'Scan open ports.', icon: 'ðŸ”', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Whois Lookup', slug: 'ip-whois-lookup', description: 'Find domain ownership.', icon: 'ðŸ“‹', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_dns_lookup = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use DNS Lookup Tool Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the DNS Lookup Tool. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/dns-lookup' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the DNS Lookup Tool requires.", url: 'https://www.quicktoolify.com/tools/dns-lookup' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/dns-lookup' }
  ],
};

export default function DnsLookupPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="web-tools">
        <ToolHeader
          slug="dns-lookup"
          category="Web Tools"
          categorySlug="web-tools"
          iconBg="#dbeafe"
          iconColor="#3b82f6"
          title="DNS Lookup Tool"
          subtitle="Check DNS Records (A, MX, CNAME, TXT, NS)   â€“   Free"
          description="Instantly look up DNS records for any domain. Check A, MX, CNAME, TXT, NS records. Free DNS record checker, no signup needed."
          rating={4.8}
          reviews="8.2K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <DnsLookupClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">A/MX/CNAME/TXT</span><span className="j2p-stat-lbl">A/MX/CNAME/TXT</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Real-time</span><span className="j2p-stat-lbl">Query</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All</span><span className="j2p-stat-lbl">DNS Types</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About dns-lookup">
          <div className="j2p-seo-content">
            <h2 id="about">DNS Lookup â€” Check DNS Records for Any Domain Free Online</h2>
            <p>Check DNS records for any domain â€” A, AAAA, MX, CNAME, TXT, NS and SOA records. Real-time query results.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'âš¡', title: 'Instant Results', description: 'Get results in seconds â€” no waiting, no processing queue, no delays.' },
                { icon: 'ðŸ”’', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: 'ðŸš«', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: 'ðŸ’¯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: 'ðŸ“±', title: 'All Devices', description: 'Works on desktop, tablet and mobile â€” iPhone, Android, any browser.' },
                { icon: 'ðŸŒ', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks />
        <HowItWorks
          steps={[
            { number: '1', title: 'Enter Domain', description: 'Type the domain name (e.g., google.com).' },
            { number: '2', title: 'Select Record Type', description: 'Choose A, MX, CNAME, TXT, or NS.' },
            { number: '3', title: 'View Results', description: 'See DNS records instantly.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify DNS Lookup?"
          features={[
            { title: 'All Record Types', description: 'Check A, MX, CNAME, TXT, NS records.' },
            { title: 'Instant Results', description: 'DNS lookups complete in milliseconds.' },
            { title: 'Copy Results', description: 'Easily copy DNS records to clipboard.' },
            { title: '100% Free', description: 'No signup, unlimited lookups.' },
            { title: 'Accurate Data', description: 'Real-time DNS queries from authoritative servers.' },
            { title: 'Developer Friendly', description: 'Perfect for debugging and troubleshooting.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Web Tools" tools={relatedTools} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
