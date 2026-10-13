import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import PageSpeedTestClient from './PageSpeedTestClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/page-speed-test`;

export const metadata: Metadata = {
  title: 'Website Speed Test   -   Free Core Web Vitals Checker',
  description: 'Test website loading speed and Core Web Vitals. Get performance metrics instantly for free. No signup needed.',
  keywords: 'website speed test, core web vitals, page speed test free, website performance check',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Website Speed Test   -   Free Online | QuickToolify',
    description: 'Check website speed and Core Web Vitals instantly. Free page speed test tool.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Website%20Speed%20Test&category=SEO+Tools&color=%2310b981&emoji=%F0%9F%93%88`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Speed Test Free | QuickToolify',
    description: 'Test website speed and performance metrics instantly.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What does a page speed test check?', answer: 'It checks metrics like load time, First Contentful Paint, Largest Contentful Paint, and other performance signals.' },
  { question: 'What are Core Web Vitals?', answer: 'Core Web Vitals are performance metrics that measure loading, interactivity, and visual stability for a page.' },
  { question: 'Why is speed important?', answer: 'Faster pages improve user experience, reduce bounce rates, and can rank higher in search engines.' },
  { question: 'Can I test any website?', answer: 'Yes, you can test any public website URL with this tool.' },
  { question: 'Is this tool free?', answer: 'Yes, this speed test is free and requires no signup.' },
  { question: 'What is a good score?', answer: 'A good Core Web Vitals score is generally 90 or above for performance, accessibility, and best practices.' },
  { question: 'How do I improve speed?', answer: 'Optimize images, use caching, reduce render-blocking resources, and improve server response times.' },
  { question: 'Does it test mobile speed?', answer: 'Yes, the tool provides mobile and desktop style performance metrics in the results.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Website Speed Test',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Test website speed and Core Web Vitals metrics for free.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', reviewCount: '5200', bestRating: '5' },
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
      { '@type': 'ListItem', position: 3, name: 'Website Speed Test', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Backlink Checker', slug: 'backlink-checker', description: 'Analyze backlinks.', icon: 'ðŸ”—', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'SSL Checker', slug: 'ssl-checker', description: 'Verify SSL status.', icon: 'ðŸ”’', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'HTTP Status Checker', slug: 'http-status-checker', description: 'Check status codes.', icon: 'ðŸ“Š', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Meta Tag Analyzer', slug: 'meta-tag-analyzer', description: 'Analyze meta tags.', icon: 'ðŸ“', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'SEO Audit Tool', slug: 'seo-audit-tool', description: 'Check SEO issues.', icon: 'ðŸ“ˆ', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Page Speed Checker', slug: 'page-speed-test', description: 'Website speed metrics.', icon: 'âš¡', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_page_speed_test = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Website Speed Test Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Website Speed Test. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/page-speed-test' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Website Speed Test requires.", url: 'https://www.quicktoolify.com/tools/page-speed-test' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/page-speed-test' }
  ],
};

export default function PageSpeedTestPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          slug="page-speed-test"
          category="SEO Tools"
          categorySlug="seo-tools"
          iconBg="#eef2ff"
          iconColor="#6366f1"
          title="Website Speed Test"
          subtitle="Test Page Speed and Core Web Vitals   â€“   Free"
          description="Analyze website loading speed, Core Web Vitals, and performance metrics instantly. Free speed test tool."
          rating={4.7}
          reviews="5.2K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <PageSpeedTestClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Core</span><span className="j2p-stat-lbl">Web Vitals</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Mobile</span><span className="j2p-stat-lbl">& Desktop</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Actionable</span><span className="j2p-stat-lbl">Tips</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About page-speed-test">
          <div className="j2p-seo-content">
            <h2 id="about">Website Speed Test â€” Test Page Speed & Core Web Vitals Free Online</h2>
            <p>Test website loading speed, Core Web Vitals (LCP, FID, CLS) and performance scores. Get actionable optimization recommendations.</p>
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
            { number: '1', title: 'Enter Website', description: 'Type the URL you want to test.' },
            { number: '2', title: 'Run Speed Test', description: 'Check performance, load time and web vitals.' },
            { number: '3', title: 'Get Suggestions', description: 'Use results to improve page speed.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Website Speed Test?"
          features={[
            { title: 'Core Web Vitals', description: 'Measure LCP, FID, CLS, and more.' },
            { title: 'Performance Metrics', description: 'See speed, load times, and resource details.' },
            { title: 'Free Online Tool', description: 'No signup, instant results.' },
            { title: 'SEO Friendly', description: 'Improve search ranking with better speed.' },
            { title: 'Easy to Use', description: 'Just enter a URL and click test.' },
            { title: 'Actionable Insights', description: 'Optimize images, scripts, and server response.' },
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
