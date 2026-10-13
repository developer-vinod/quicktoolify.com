import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import BacklinkCheckerClient from './BacklinkCheckerClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/backlink-checker`;

export const metadata: Metadata = {
  title: 'Backlink Checker   -   Free Backlink Analysis Tool',
  description: 'Check backlinks to any website and analyze domain authority, link quality, and referring domains for free.',
  keywords: 'backlink checker, backlink analysis, check backlinks free, domain authority checker',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Backlink Checker   -   Free Online | QuickToolify',
    description: 'Analyze backlinks, referring domains, and authority metrics instantly.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Backlink%20Checker&category=SEO+Tools&color=%2310b981&emoji=%F0%9F%93%88`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Backlink Checker Free | QuickToolify',
    description: 'Check backlinks and domain authority instantly.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What is a backlink?', answer: 'A backlink is a link from one website to another. Backlinks help search engines understand website authority and ranking.' },
  { question: 'Why are backlinks important?', answer: 'Quality backlinks improve SEO, increase organic traffic, and signal trust to search engines.' },
  { question: 'What is domain authority?', answer: 'Domain authority is a score that predicts how well a website will rank in search engines. Higher scores indicate stronger sites.' },
  { question: 'Can I check any website?', answer: 'Yes, this tool works with any public website URL.' },
  { question: 'Is this tool free?', answer: 'Yes, the backlink checker is free to use with no signup required.' },
  { question: 'What metrics are shown?', answer: 'You get total backlinks, referring domains, domain authority, and sample backlink details.' },
  { question: 'Can I export results?', answer: 'You can copy the backlink list and domain metrics for your SEO reports.' },
  { question: 'How often should I check backlinks?', answer: 'Check backlinks regularly to monitor new links and lost links for SEO health.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Backlink Checker',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Check backlinks and domain authority for any website free online.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.6', reviewCount: '4300', bestRating: '5' },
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
      { '@type': 'ListItem', position: 3, name: 'Backlink Checker', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Website Speed Test', slug: 'page-speed-test', description: 'Test website speed.', icon: 'âš¡', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'SSL Checker', slug: 'ssl-checker', description: 'Check SSL status.', icon: 'ðŸ”’', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'SEO Audit Tool', slug: 'seo-audit-tool', description: 'Analyze SEO issues.', icon: 'ðŸ“ˆ', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Keyword Density Checker', slug: 'keyword-density-checker', description: 'Analyze keyword density.', icon: 'ðŸ”', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Meta Tag Analyzer', slug: 'meta-tag-analyzer', description: 'Audit meta tags.', icon: 'ðŸ“', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Backlink Audit', slug: 'backlink-audit', description: 'Review backlink profile.', icon: 'ðŸ§¾', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_backlink_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Backlink Checker Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Backlink Checker. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/backlink-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Backlink Checker requires.", url: 'https://www.quicktoolify.com/tools/backlink-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/backlink-checker' }
  ],
};

export default function BacklinkCheckerPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          slug="backlink-checker"
          category="SEO Tools"
          categorySlug="seo-tools"
          iconBg="#ede9fe"
          iconColor="#7c3aed"
          title="Backlink Checker"
          subtitle="Check Backlinks and Domain Authority   â€“   Free"
          description="Analyze backlinks to any website for free. Discover referring domains, link quality, and authority metrics instantly."
          rating={4.6}
          reviews="4.3K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <BacklinkCheckerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Real</span><span className="j2p-stat-lbl">Backlinks</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Domain</span><span className="j2p-stat-lbl">Authority</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Check</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About backlink-checker">
          <div className="j2p-seo-content">
            <h2 id="about">Backlink Checker â€” Check Backlinks to Any Website Free Online</h2>
            <p>Check backlinks to any website. Analyze domain authority, link profile and referring domains. No signup, 100% free.</p>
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
            { number: '1', title: 'Enter Website', description: 'Type the domain or URL you want to analyze.' },
            { number: '2', title: 'Run Check', description: 'Get backlink counts and authority metrics.' },
            { number: '3', title: 'Review Links', description: 'See referring domains and link details.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Backlink Checker?"
          features={[
            { title: 'Instant Link Audit', description: 'Get backlink insights instantly.' },
            { title: 'Authority Score', description: 'See domain authority estimates.' },
            { title: 'Referring Domains', description: 'Review how many domains link back.' },
            { title: 'Free Tool', description: 'No signup or payment required.' },
            { title: 'SEO Insights', description: 'Use results to improve link profile.' },
            { title: 'Easy Sharing', description: 'Copy results for your SEO reports.' },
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
