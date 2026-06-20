import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import H1TagAnalyzerClient from './H1TagAnalyzerClient';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/h1-tag-analyzer`;

export const metadata: Metadata = {
  title: 'H1 Tag Analyzer   -   Identify & Fix Missing H1 Tags Free',
  description: 'Analyze H1 tags on your website. Check for missing, duplicate, or improperly formatted H1 tags. Free H1 tag analyzer for SEO optimization.',
  keywords: 'h1 tag analyzer, h1 tag checker, missing h1 tags, seo h1 optimization, heading tags free',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'H1 Tag Analyzer   -   Fix Missing H1 Tags | QuickToolify',
    description: 'Instantly identify and fix H1 tag issues on your website. Improve SEO with proper heading structure.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'H1 Tag Analyzer   -   Fix Missing H1 Tags',
    description: 'Check and fix H1 tag errors on any website. Free, fast, and easy to use.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: 'What is an H1 tag?',
    answer:
      'An H1 tag is the main heading on a webpage. It tells search engines what your page is about. Every page should have exactly one H1 tag for SEO.',
  },
  {
    question: 'Why is H1 tag important for SEO?',
    answer:
      'H1 tags help search engines understand your page content and improve your search ranking. They also improve user experience by organizing content clearly.',
  },
  {
    question: 'How many H1 tags should a page have?',
    answer:
      'Each page should have exactly one H1 tag. Multiple H1 tags can confuse search engines about your page topic.',
  },
  {
    question: 'What should my H1 tag contain?',
    answer:
      'Your H1 tag should contain your main keyword and be descriptive. Keep it between 40-60 characters for best results.',
  },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'H1 Tag Analyzer',
    applicationCategory: 'SearchEngineOptimization',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Analyze and fix H1 tags on any website for better SEO performance.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  },
];

export default function H1TagAnalyzerPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="H1 Tag Analyzer"
          subtitle="Identify & Fix Missing H1 Tags Instantly"
          description="Check for missing, duplicate, or poorly formatted H1 tags. Get instant SEO recommendations to improve your page ranking."
          rating={4.9}
          reviews="890+ Reviews"
          category="SEO Tools"
          categorySlug="seo-tools"
          slug="h1-tag-analyzer"
          iconBg="#fce7f3"
          iconColor="#ec4899"
        />

        <SimpleAdSlots position="top" />
        <H1TagAnalyzerClient />
        <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Optimize Your H1 Tags for Better Rankings</h2>
            <p>
              The H1 tag is the most important heading on your page. Search engines use it to understand
              your page content. Our <strong>H1 Tag Analyzer</strong> checks if your page has proper H1 tag
              structure and provides actionable recommendations to improve your SEO.
            </p>

            <h3>What the analyzer checks</h3>
            <ul>
              <li>Number of H1 tags on the page (should be exactly 1)</li>
              <li>H1 tag length and character count (40-60 characters is ideal)</li>
              <li>H1 tag content quality and relevance</li>
              <li>Common H1 tag mistakes that hurt SEO</li>
            </ul>

            <h3>Why H1 tags matter for SEO</h3>
            <p>
              Search engines crawl your H1 tag first to understand what your page is about. A well-optimized
              H1 tag can significantly improve your click-through rate in search results. Missing or multiple
              H1 tags can confuse search engines and hurt your rankings.
            </p>

            <h3>How to optimize your H1 tags</h3>
            <ol>
              <li>Use exactly one H1 tag per page</li>
              <li>Include your main keyword naturally in the H1</li>
              <li>Keep it between 40-60 characters</li>
              <li>Make it descriptive and relevant to page content</li>
              <li>Don't stuff keywords or spam</li>
            </ol>
          </div>
        </section>

        <FAQ faqs={faqs} />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
