import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import SslCheckerClient from './SslCheckerClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/ssl-checker`;

export const metadata: Metadata = {
  title: 'SSL Checker   -   Free SSL Certificate Status Checker',
  description: 'Check SSL certificate status and HTTPS configuration for any website. Free SSL checker online. Validate expiry, issuer, and TLS settings.',
  keywords: 'ssl checker, ssl certificate check, https checker, ssl status online free',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'SSL Checker   -   Free Online | QuickToolify',
    description: 'Check SSL certificate status, expiry, issuer, and HTTPS security instantly.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=SSL%20Checker&category=SEO+Tools&color=%2310b981&emoji=%F0%9F%93%88`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SSL Checker Free | QuickToolify',
    description: 'Check SSL certificate status and HTTPS security instantly.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What does an SSL checker do?', answer: 'An SSL checker verifies whether a website has a valid SSL certificate and if HTTPS is configured correctly.' },
  { question: 'Why is SSL important?', answer: 'SSL encrypts data between users and websites, protects sensitive information, and improves trust and search ranking.' },
  { question: 'What is certificate expiry?', answer: 'Certificate expiry is the date when the SSL certificate becomes invalid and needs renewal to keep HTTPS active.' },
  { question: 'Can I check any domain?', answer: 'Yes, you can check SSL status for any public website domain for free.' },
  { question: 'Does it check HTTPS redirection?', answer: 'Yes, the tool validates HTTPS availability and certificate status for the entered website.' },
  { question: 'Is this tool free?', answer: 'Yes, the SSL checker is completely free and requires no signup.' },
  { question: 'What is TLS?', answer: 'TLS is the modern protocol used for secure HTTPS connections, replacing the older SSL standard.' },
  { question: 'Can I fix issues found by this tool?', answer: 'Yes, use the results to renew certificates, enable HTTPS, or troubleshoot certificate chain problems.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'SSL Checker',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Check SSL certificate status and HTTPS configuration for any website free online.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', reviewCount: '3800', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE}/category/seo-tools` },
      { '@type': 'ListItem', position: 3, name: 'SSL Checker', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Backlink Checker', slug: 'backlink-checker', description: 'Analyze backlinks and authority.', icon: 'ðŸ”—', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Website Speed Test', slug: 'page-speed-test', description: 'Check site performance.', icon: 'âš¡', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'HTTP Status Checker', slug: 'http-status-checker', description: 'See HTTP codes.', icon: 'ðŸ“Š', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'SSL Certificate Info', slug: 'ssl-certificate-info', description: 'View SSL details.', icon: 'ðŸ”’', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Meta Tag Analyzer', slug: 'meta-tag-analyzer', description: 'Audit meta tags.', icon: 'ðŸ“', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'SEO Audit Tool', slug: 'seo-audit-tool', description: 'Review SEO issues.', icon: 'ðŸ“ˆ', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_ssl_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use SSL Checker Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the SSL Checker. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ssl-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the SSL Checker requires.", url: 'https://www.quicktoolify.com/tools/ssl-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/ssl-checker' }
  ],
};

export default function SslCheckerPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          slug="ssl-checker"
          category="SEO Tools"
          categorySlug="seo-tools"
          iconBg="#eef2ff"
          iconColor="#4338ca"
          title="SSL Checker"
          subtitle="Check SSL Certificate Status for Free"
          description="Check SSL certificate status, expiry, issuer, and HTTPS configuration instantly. Free SSL checker tool."
          rating={4.7}
          reviews="3.8K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <SslCheckerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">SSL</span><span className="j2p-stat-lbl">Valid/Expired</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Expiry</span><span className="j2p-stat-lbl">Date</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Issuer</span><span className="j2p-stat-lbl">Info</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About ssl-checker">
          <div className="j2p-seo-content">
            <h2 id="about">SSL Certificate Checker â€” Check SSL Certificate Status Free Online</h2>
            <p>Check SSL certificate validity, expiry date, issuer and chain for any domain. Instantly verify HTTPS is working correctly.</p>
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
            { number: '1', title: 'Enter Domain', description: 'Type the website domain to check SSL.' },
            { number: '2', title: 'Run Check', description: 'Analyze certificate status and HTTPS setup.' },
            { number: '3', title: 'Review Results', description: 'View expiry date, issuer, and security warnings.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify SSL Checker?"
          features={[
            { title: 'Instant SSL Check', description: 'Validate site security in seconds.' },
            { title: 'Expiry Alerts', description: 'See when certificates expire.' },
            { title: 'HTTPS Validation', description: 'Confirm secure website setup.' },
            { title: 'Free Tool', description: 'No signup required.' },
            { title: 'Easy to Use', description: 'Simple interface for fast checks.' },
            { title: 'Actionable Results', description: 'Use findings to fix SSL issues.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related SEO Tools" tools={relatedTools} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
