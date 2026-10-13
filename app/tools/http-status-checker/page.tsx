import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import HttpStatusCheckerClient from './HttpStatusCheckerClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/http-status-checker`;

export const metadata: Metadata = {
  title: 'HTTP Status Checker   -   Check Website Status Codes Free',
  description: 'Check HTTP status codes for any website. See 200, 301, 404, 500 errors. Free website status checker online.',
  keywords: 'http status checker, check http status, website status code, 404 checker',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'HTTP Status Checker   -   Free Online | QuickToolify',
    description: 'Check HTTP status codes and headers. Free, instant, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=HTTP%20Status%20Checker&category=Web+Tools&color=%230ea5e9&emoji=%F0%9F%8C%90`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HTTP Status Checker Free | QuickToolify',
    description: 'Check HTTP status codes and response headers instantly.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What are HTTP status codes?', answer: 'HTTP status codes are 3-digit numbers returned by servers. 200 = OK, 404 = Not Found, 500 = Server Error, 301 = Redirect.' },
  { question: 'What do 2xx codes mean?', answer: '2xx codes mean success. 200 OK (success), 201 Created, 204 No Content. Your request worked!' },
  { question: 'What do 3xx codes mean?', answer: '3xx codes mean redirect. 301 Permanent Move, 302 Temporary Redirect. You\'re being redirected to another URL.' },
  { question: 'What do 4xx codes mean?', answer: '4xx codes mean client errors. 400 Bad Request, 404 Not Found, 403 Forbidden. Your request was malformed.' },
  { question: 'What do 5xx codes mean?', answer: '5xx codes mean server errors. 500 Internal Error, 503 Service Unavailable. The server has a problem.' },
  { question: 'Why is my site showing 404?', answer: 'Usually means the page doesn\'t exist. Check URL spelling, ensure server is running, or check DNS.' },
  { question: 'Is this tool free?', answer: 'Yes, 100% free. No signup, unlimited checks, instant results.' },
  { question: 'Why does response time matter?', answer: 'Slow response times indicate server lag or network issues. Under 1 second is good, over 3 seconds is slow.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'HTTP Status Checker',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Check HTTP status codes and response headers for any website instantly.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', reviewCount: '4900', bestRating: '5' },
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
      { '@type': 'ListItem', position: 3, name: 'HTTP Status Checker', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'DNS Lookup', slug: 'dns-lookup', description: 'Check DNS records.', icon: 'ðŸŒ', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'What is My IP', slug: 'what-is-my-ip', description: 'Check your public IP.', icon: 'ðŸ“', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'SSL Certificate Info', slug: 'ssl-certificate-info', description: 'View SSL details.', icon: 'ðŸ”’', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Website Downtime Detector', slug: 'website-downtime-detector', description: 'Monitor uptime.', icon: 'â°', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Port Scanner', slug: 'port-scanner', description: 'Scan open ports.', icon: 'ðŸ”', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Traceroute Tool', slug: 'traceroute-tool', description: 'Trace network path.', icon: 'ðŸ›£ï¸', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_http_status_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use HTTP Status Checker Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the HTTP Status Checker. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/http-status-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the HTTP Status Checker requires.", url: 'https://www.quicktoolify.com/tools/http-status-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/http-status-checker' }
  ],
};

export default function HttpStatusCheckerPage() {
  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="web-tools">
        <ToolHeader
          slug="http-status-checker"
          category="Web Tools"
          categorySlug="web-tools"
          iconBg="#dbeafe"
          iconColor="#3b82f6"
          title="HTTP Status Checker"
          subtitle="Check HTTP Status Codes and Headers   â€“   Free"
          description="Check HTTP status codes and response headers instantly. See 200, 301, 404, 500 and all HTTP codes. Free, no signup needed."
          rating={4.7}
          reviews="4.9K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <HttpStatusCheckerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">All</span><span className="j2p-stat-lbl">HTTP Codes</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Redirect</span><span className="j2p-stat-lbl">Follows</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Check</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About http-status-checker">
          <div className="j2p-seo-content">
            <h2 id="about">HTTP Status Checker â€” Check Website HTTP Response Code Free Online</h2>
            <p>Check the HTTP status code for any URL instantly. Detects 200 OK, 301/302 redirects, 404 Not Found, 500 Server Errors and more.</p>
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
            { number: '1', title: 'Enter URL', description: 'Type the website URL to check.' },
            { number: '2', title: 'Click Check', description: 'Submit and wait for server response.' },
            { number: '3', title: 'View Status', description: 'See status code and response headers.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify HTTP Status Checker?"
          features={[
            { title: 'Instant Results', description: 'Get HTTP status codes immediately.' },
            { title: 'See Headers', description: 'View response headers and metadata.' },
            { title: 'Response Time', description: 'Measure server response speed.' },
            { title: '100% Free', description: 'No signup, unlimited checks.' },
            { title: 'Debug Errors', description: 'Troubleshoot 404, 500, and other errors.' },
            { title: 'No Limitations', description: 'Check any website, anytime.' },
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
