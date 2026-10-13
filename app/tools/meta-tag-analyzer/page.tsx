import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import MetaTagAnalyzerClient from './MetaTagAnalyzerClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/meta-tag-analyzer`;

export const metadata: Metadata = {
  title: 'Meta Tag Analyzer - SEO Title & Description Checker Free | QuickToolify',
  description: 'âœ… Meta Tag Analyzer Free Online: Analyze page title, meta description, keywords and tags. Get instant SEO suggestions with a free meta tag analyzer. No signup, 100% free.',
  keywords: [
    'meta tag analyzer',
    'seo title checker',
    'meta description checker',
    'free seo audit',
    'on-page seo tool',
    'quicktoolify meta tag analyzer'
  ].join(', '),
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Meta Tag Analyzer - Free SEO Tag Checker | QuickToolify',
    description: 'âœ… Analyze and improve your page title, description, and keywords for better search visibility. No signup, 100% free.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Meta%20Tag%20Analyzer&category=SEO%20Tools&color=%2310b981&emoji=%F0%9F%93%88', width: 1200, height: 630, alt: 'Meta Tag Analyzer â€” Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meta Tag Analyzer - Free SEO Tag Checker',
    description: 'âœ… Instantly audit page titles, meta descriptions and keyword tags for SEO performance. No signup, 100% free.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  { question: 'What is a meta tag analyzer?', answer: 'A meta tag analyzer checks your page title, description, and keyword tags to make sure they are optimized for search engines and click-through rate.' },
  { question: 'How long should my meta title and description be?', answer: 'Aim for 50-60 characters for titles and 150-160 characters for descriptions. This keeps your text from being truncated in search results.' },
  { question: 'Why are meta tags important for SEO?', answer: 'Meta tags help search engines understand your page content and influence how your page appears in search results. Well-written tags also improve click-through rates.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Meta Tag Analyzer',
    applicationCategory: 'SEOApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Analyze page titles, meta descriptions, and SEO tag quality with a free online tool.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  },
];


const _howToSchema_meta_tag_analyzer = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Meta Tag Analyzer Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Meta Tag Analyzer. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/meta-tag-analyzer' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Meta Tag Analyzer requires.", url: 'https://www.quicktoolify.com/tools/meta-tag-analyzer' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/meta-tag-analyzer' }
  ],
};

const _breadcrumbSchema_meta_tag_analyzer = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "SEO Tools", item: 'https://www.quicktoolify.com/category/seo-tools' },
    { '@type': 'ListItem', position: 3, name: "Meta Tag Analyzer", item: 'https://www.quicktoolify.com/tools/meta-tag-analyzer' },
  ],
};

export default function MetaTagAnalyzerPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="Meta Tag Analyzer"
          subtitle="Audit Page Titles, Descriptions & SEO Tags Instantly"
          description="Check meta title length, meta description length, keyword tags and SEO quality with a fast, free analyzer."
          rating={4.8}
          reviews="1.8K+ Reviews"
          category="SEO Tools"
          categorySlug="seo-tools"
          slug="meta-tag-analyzer"
          iconBg="#ede9fe"
          iconColor="#7c3aed"
        />

        <SimpleAdSlots position="top" />
        <MetaTagAnalyzerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Full</span><span className="j2p-stat-lbl">SEO Audit</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">OG</span><span className="j2p-stat-lbl">& Twitter</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Score</span><span className="j2p-stat-lbl">& Tips</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About meta-tag-analyzer">
          <div className="j2p-seo-content">
            <h2 id="about">Meta Tag Analyzer â€” Analyze Meta Tags for Any URL Free Online</h2>
            <p>Analyze meta title, description, Open Graph, Twitter Card and all SEO tags for any URL. Get optimization tips and a score.</p>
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

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Optimize Your Meta Tags for Higher CTR</h2>
            <p>Meta tags are the first thing users and search engines see in search results. Our <strong>Meta Tag Analyzer</strong> helps you write attention-grabbing titles and descriptions while keeping them within optimal length limits. Use it to improve search result appearance, avoid truncation, and increase click-through rate.</p>

            <h3>What the analyzer checks</h3>
            <ul>
              <li>Title length and character count</li>
              <li>Meta description length and readability</li>
              <li>Keyword tag completeness and relevance</li>
              <li>Common SEO issues like missing values or duplicate tags</li>
            </ul>

            <h3>How meta tags impact search performance</h3>
            <p>Search engines use meta titles and descriptions to understand page context. Accurate, compelling tags can improve organic rankings and drive more clicks compared to generic descriptions. This tool gives you immediate feedback to refine your SEO metadata.</p>
          </div>
        </section>

        <SimpleAdSlots position="middle" />
        <HowItWorks
          steps={[
            { number: '1', title: 'Enter Page Metadata', description: 'Paste your title, description, and keyword tags into the analyzer.' },
            { number: '2', title: 'Review the quality score', description: 'See instant feedback on length, clarity, and SEO best practices.' },
            { number: '3', title: 'Copy improved tags', description: 'Use the suggested tags on your website or CMS for better search performance.' },
          ]}
        />
        <WhyChoose
          title="Why Use the Meta Tag Analyzer?"
          features={[
            { title: 'Faster SEO audits', description: 'Check all meta tag issues in seconds without manual counting.' },
            { title: 'Better search snippets', description: 'Write titles and descriptions that show clearly in Google search.' },
            { title: 'Improved CTR', description: 'Get higher click-through rates with compelling, optimized tags.' },
          ]}
        />

        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <RelatedTools
          title="Related SEO Tools"
          tools={[
            { name: 'Meta Description Writer', slug: 'meta-description-writer', description: 'Generate high-converting meta descriptions instantly.', icon: 'âœï¸', iconBg: '#fef3c7', iconColor: '#f59e0b' },
            { name: 'SERP Preview', slug: 'serp-preview', description: 'Preview your search result snippet before publishing.', icon: 'ðŸ”', iconBg: '#dbeafe', iconColor: '#2563eb' },
            { name: 'Keyword Density Checker', slug: 'keyword-density-checker', description: 'Analyze keyword usage and density in your content.', icon: 'ðŸ“Š', iconBg: '#ede9fe', iconColor: '#7c3aed' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
