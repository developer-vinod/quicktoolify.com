import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import InternalLinkAnalyzerClient from './InternalLinkAnalyzerClient';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/internal-link-analyzer`;

export const metadata: Metadata = {
  title: 'Internal Link Analyzer   -   Check Internal Links & Struc... | QuickToolify',
  description: 'Analyze internal links on any website. Check link structure, find broken links, and improve SEO. Free internal link analyzer.',
  keywords: 'internal link analyzer, link checker, internal linking seo, link structure tool, broken link finder free',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Internal Link Analyzer   -   Find & Fix Link Issues | QuickToolify',
    description: 'Instantly analyze your website internal links. Check structure, find broken links, and improve SEO.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Internal Link Analyzer   -   Check Link Structure',
    description: 'Analyze internal links on your website. Find broken links and improve site navigation and SEO.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: 'What are internal links?',
    answer:
      'Internal links are hyperlinks that point to other pages within your website. They help distribute page authority and improve SEO.',
  },
  {
    question: 'Why are internal links important for SEO?',
    answer:
      'Internal links help search engines crawl your site, establish information hierarchy, and distribute page authority. They also improve user navigation and time on site.',
  },
  {
    question: 'How many internal links should a page have?',
    answer:
      'There is no fixed number. Aim for 5-10 relevant internal links per page. More is okay if they are contextual and helpful to users.',
  },
  {
    question: 'What is good anchor text for internal links?',
    answer:
      'Use descriptive anchor text that tells users and search engines what the linked page is about. Avoid generic text like "click here" or "read more".',
  },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Internal Link Analyzer',
    applicationCategory: 'SearchEngineOptimization',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Analyze internal links on any website to improve site structure and SEO.',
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

export default function InternalLinkAnalyzerPage() {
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
          title="Internal Link Analyzer"
          subtitle="Check Internal Links & Site Structure"
          description="Analyze internal linking structure, find broken links, and improve SEO with our free link analyzer."
          rating={4.7}
          reviews="650+ Reviews"
          category="SEO Tools"
          categorySlug="seo-tools"
          slug="internal-link-analyzer"
          iconBg="#dbeafe"
          iconColor="#3b82f6"
        />

        <SimpleAdSlots position="top" />
        <InternalLinkAnalyzerClient />
        <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Improve Your Site Structure with Internal Links</h2>
            <p>
              Internal links are crucial for SEO and user experience. Our <strong>Internal Link Analyzer</strong> helps
              you understand your site's linking structure, identify broken links, and optimize how your pages connect to
              each other. Better internal linking means better crawlability, authority distribution, and rankings.
            </p>

            <h3>What the analyzer checks</h3>
            <ul>
              <li>Total number of links on a page</li>
              <li>Count of internal vs external links</li>
              <li>Detection of broken or anchor-only links</li>
              <li>Links with missing or poor anchor text</li>
              <li>Overall site linking health recommendations</li>
            </ul>

            <h3>Why internal links matter for SEO</h3>
            <p>
              Search engines follow internal links to discover pages and understand your site structure. Good internal
              linking helps distribute page authority throughout your site, improves crawlability, and establishes
              topic relevance. It also improves user experience by helping visitors navigate your content.
            </p>

            <h3>Best practices for internal linking</h3>
            <ol>
              <li>Use descriptive anchor text that matches your target keyword</li>
              <li>Link from high-authority pages to important pages</li>
              <li>Create a natural linking hierarchy</li>
              <li>Avoid broken links and dead ends</li>
              <li>Don't over-link or link to irrelevant pages</li>
              <li>Use 5-10 contextual internal links per page</li>
            </ol>
          </div>
        </section>

        <FAQ faqs={faqs} />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
