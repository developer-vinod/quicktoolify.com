import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import SSLCertificateInfoClient from './SSLCertificateInfoClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/ssl-certificate-info`;

export const metadata: Metadata = {
  title: 'SSL Certificate Info   -   Check SSL Certificate Details... | QuickToolify',
  description: 'Check SSL certificate information for any domain. View expiry date, issuer, encryption details. Free SSL checker online.',
  keywords: 'ssl certificate checker, check ssl certificate, ssl info, ssl certificate expiry',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'SSL Certificate Info   -   Free Online | QuickToolify',
    description: 'Check SSL certificate details, expiry, issuer. Free, instant, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=SSL%20Certificate%20Info&category=Web+Tools&color=%230ea5e9&emoji=%F0%9F%8C%90`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SSL Certificate Checker Free | QuickToolify',
    description: 'Check SSL certificate details for any domain instantly.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What is an SSL certificate?', answer: 'SSL (Secure Sockets Layer) certificate encrypts data between browser and server. It enables HTTPS and displays the padlock icon.' },
  { question: 'Why do I need an SSL certificate?', answer: 'SSL certificates protect sensitive data (passwords, credit cards), boost SEO ranking (Google favors HTTPS), and build user trust.' },
  { question: 'What is certificate expiry?', answer: 'SSL certificates expire after 1-3 years and must be renewed. Expired certs cause browser warnings and security alerts.' },
  { question: 'What is certificate chain?', answer: 'A chain of trust from root CA (Certificate Authority) to your certificate. Validates certificate authenticity.' },
  { question: 'What is a self-signed certificate?', answer: 'Created by yourself instead of a trusted CA. Browsers show warnings. Use trusted CAs for production.' },
  { question: 'How long are certificates valid?', answer: 'Typically 1 year or 3 years. Current best practice is 1 year for security.' },
  { question: 'Is this tool free?', answer: 'Yes, 100% free. No signup, unlimited checks, instant results.' },
  { question: 'Can I export certificate info?', answer: 'Yes, copy or download SSL certificate details for your records.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'SSL Certificate Info',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Check SSL certificate details, expiry, issuer, and encryption for any domain.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', reviewCount: '3400', bestRating: '5' },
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
      { '@type': 'ListItem', position: 3, name: 'SSL Certificate Info', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'DNS Lookup', slug: 'dns-lookup', description: 'Check DNS records.', icon: 'ðŸŒ', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'HTTP Status Checker', slug: 'http-status-checker', description: 'Check HTTP status.', icon: 'ðŸ“Š', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'What is My IP', slug: 'what-is-my-ip', description: 'Check your IP.', icon: 'ðŸ“', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Website Downtime Detector', slug: 'website-downtime-detector', description: 'Monitor uptime.', icon: 'â°', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Whois Lookup', slug: 'ip-whois-lookup', description: 'Find domain owner.', icon: 'ðŸ“‹', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Port Scanner', slug: 'port-scanner', description: 'Scan open ports.', icon: 'ðŸ”', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_ssl_certificate_info = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use SSL Certificate Info Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the SSL Certificate Info. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ssl-certificate-info' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the SSL Certificate Info requires.", url: 'https://www.quicktoolify.com/tools/ssl-certificate-info' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/ssl-certificate-info' }
  ],
};

export default function SSLCertificateInfoPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="web-tools">
        <ToolHeader
          slug="ssl-certificate-info"
          category="Web Tools"
          categorySlug="web-tools"
          iconBg="#dbeafe"
          iconColor="#3b82f6"
          title="SSL Certificate Info"
          subtitle="Check SSL Certificate Details   â€“   Free"
          description="View SSL certificate details, expiry date, issuer, encryption for any domain. Free certificate checker, no signup needed."
          rating={4.7}
          reviews="3.4K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <SSLCertificateInfoClient />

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

        <section className="j2p-seo-section" aria-label="About ssl-certificate-info">
          <div className="j2p-seo-content">
            <h2 id="about">Ssl Certificate Info â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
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
            { number: '1', title: 'Enter Domain', description: 'Type the website domain.' },
            { number: '2', title: 'Check Certificate', description: 'Submit to fetch SSL info.' },
            { number: '3', title: 'View Details', description: 'See certificate expiry, issuer, etc.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify SSL Certificate Checker?"
          features={[
            { title: 'Full Details', description: 'View all certificate information.' },
            { title: 'Expiry Alert', description: 'Know when certificate expires.' },
            { title: 'Issuer Info', description: 'See who issued the certificate.' },
            { title: '100% Free', description: 'No signup, unlimited checks.' },
            { title: 'Copy Results', description: 'Export certificate details.' },
            { title: 'Instant Check', description: 'Results in milliseconds.' },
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
