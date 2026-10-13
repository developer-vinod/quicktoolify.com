import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import SerpPreviewClient from './SerpPreviewClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/serp-preview`;

export const metadata: Metadata = {
  title: 'Google SERP Preview Tool   -   Search Result Snippet Simu... | QuickToolify',
  description: 'Preview how your page title, URL, and description will appear in Google search results. Optimize your SERP snippet for higher CTR.',
  keywords: 'serp preview tool, google snippet preview, search result simulator, seo snippet checker',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Google SERP Preview Tool   -   Free Online | QuickToolify',
    description: 'Simulate your search snippet and optimize titles and descriptions for higher clicks.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Google%20SERP%20Preview%20Tool&category=SEO+Tools&color=%2310b981&emoji=%F0%9F%93%88`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Google SERP Preview Tool   -   Free',
    description: 'Preview and optimize your search result snippet before publishing.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  { question: 'What is a SERP preview tool?', answer: 'A SERP preview tool shows how your page title, URL, and description will look in search results so you can optimize for clicks and avoid truncation.' },
  { question: 'How do I use the SERP preview?', answer: 'Enter your page title, URL, and meta description. The tool displays a search result preview and highlights any length issues.' },
  { question: 'Why should I optimize my search snippet?', answer: 'A well-optimized snippet increases click-through rates and attracts more organic traffic from search engines.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'SERP Preview Tool',
    applicationCategory: 'SEOApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Preview your Google search result snippet with title, URL, and description before publishing.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  },
];


const _howToSchema_serp_preview = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Google SERP Preview Tool Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Google SERP Preview Tool. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/serp-preview' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Google SERP Preview Tool requires.", url: 'https://www.quicktoolify.com/tools/serp-preview' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/serp-preview' }
  ],
};

const _breadcrumbSchema_serp_preview = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "SEO Tools", item: 'https://www.quicktoolify.com/category/seo-tools' },
    { '@type': 'ListItem', position: 3, name: "Google SERP Preview Tool", item: 'https://www.quicktoolify.com/tools/serp-preview' },
  ],
};

export default function SerpPreviewPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="Google SERP Preview"
          subtitle="Simulate Your Search Result Snippet Before Publishing"
          description="Preview your page title, URL, and meta description exactly as they will appear in Google search results."
          rating={4.7}
          reviews="1.2K+ Reviews"
          category="SEO Tools"
          categorySlug="seo-tools"
          slug="serp-preview"
          iconBg="#dbeafe"
          iconColor="#2563eb"
        />

        <SimpleAdSlots position="top" />
        <SerpPreviewClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Google</span><span className="j2p-stat-lbl">Preview</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Title</span><span className="j2p-stat-lbl">& Desc</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">CTR</span><span className="j2p-stat-lbl">Optimizer</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About serp-preview">
          <div className="j2p-seo-content">
            <h2 id="about">SERP Preview â€” Preview How Your Page Looks in Google Free Online</h2>
            <p>Preview how your webpage will appear in Google search results. Check title length, meta description and optimize for higher CTR.</p>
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
            <h2>Get the Perfect Search Snippet</h2>
            <p>Your search snippet is the first impression users get in Google. A great title and description can dramatically improve click-through rates. Use our SERP preview tool to polish your search listing and keep your text inside recommended character limits.</p>

            <h3>Optimize for clicks</h3>
            <p>Search engines display only part of your title and description when they are too long. Our tool shows exactly how your snippet will appear so you can fix truncation and make every word count.</p>

            <h3>Write better titles and descriptions</h3>
            <ul>
              <li>Keep titles under 60 characters</li>
              <li>Keep descriptions under 160 characters</li>
              <li>Use active language and target keywords naturally</li>
              <li>Avoid duplication across pages</li>
            </ul>
          </div>
        </section>

        <SimpleAdSlots position="middle" />
        <HowItWorks
          steps={[
            { number: '1', title: 'Enter your snippet', description: 'Add your title, URL, and meta description.' },
            { number: '2', title: 'See the preview', description: 'Check how it appears in a Google search result.' },
            { number: '3', title: 'Adjust for CTR', description: 'Edit your text until it is compelling and within limits.' },
          ]}
        />
        <WhyChoose
          title="Why Use SERP Preview?"
          features={[
            { title: 'Search snippet accuracy', description: 'See a realistic preview of your result in Google.' },
            { title: 'Avoid truncation', description: 'Keep titles and descriptions within recommended lengths.' },
            { title: 'Improve visibility', description: 'Write snippets designed to earn more clicks.' },
          ]}
        />

        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <RelatedTools
          title="Related SEO Tools"
          tools={[
            { name: 'Meta Tag Analyzer', slug: 'meta-tag-analyzer', description: 'Audit your page metadata for SEO quality.', icon: 'ðŸ› ï¸', iconBg: '#ede9fe', iconColor: '#7c3aed' },
            { name: 'Canonical URL Checker', slug: 'canonical-url-checker', description: 'Validate canonical URLs to prevent duplicate content.', icon: 'ðŸ”—', iconBg: '#dcfce7', iconColor: '#22c55e' },
            { name: 'Keyword Density Checker', slug: 'keyword-density-checker', description: 'Analyze keyword usage and content balance.', icon: 'ðŸ“Š', iconBg: '#fef3c7', iconColor: '#d97706' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
