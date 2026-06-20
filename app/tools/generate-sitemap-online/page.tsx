import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import SitemapGeneratorClient from './SitemapGeneratorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/generate-sitemap-online`;

export const metadata: Metadata = {
  title: 'XML Sitemap Generator   -   Free Sitemap Creator',
  description: 'Generate XML sitemaps for your website instantly. Create a sitemap for search engines and improve indexing with a free tool.',
  keywords: 'xml sitemap generator, sitemap creator, generate sitemap, sitemap.xml online free, seo sitemap tool',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'XML Sitemap Generator   -   Free Sitemap Creator | QuickToolify',
    description: 'Create XML sitemaps for websites instantly with a free sitemap generator.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'XML Sitemap Generator   -   Free',
    description: 'Generate XML sitemap files quickly for search engine indexing and SEO.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  { question: 'What is an XML sitemap?', answer: 'An XML sitemap is a file that lists the pages on your website to help search engines crawl and index your content more efficiently.' },
  { question: 'Do I need a sitemap for SEO?', answer: 'Yes, a sitemap helps search engines discover new pages faster and understand the structure of your website, especially for larger sites.' },
  { question: 'How do I use the generated sitemap?', answer: 'Download the XML sitemap, upload it to your website root, and submit it to Google Search Console and Bing Webmaster Tools.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'XML Sitemap Generator',
    applicationCategory: 'SEOApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Create XML sitemaps for search engines and submit your sitemap to improve crawling and indexing.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  },
];

export default function SitemapGeneratorPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="XML Sitemap Generator"
          subtitle="Create Sitemap.XML for Search Engines Instantly"
          description="Generate a valid XML sitemap for your website and improve indexing for Google, Bing, and other search engines."
          rating={4.8}
          reviews="1.2K+ Reviews"
          category="SEO Tools"
          categorySlug="seo-tools"
          slug="generate-sitemap-online"
          iconBg="#dbeafe"
          iconColor="#2563eb"
        />

        <SimpleAdSlots position="top" />
        <SitemapGeneratorClient />
        <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Generate an XML Sitemap in Seconds</h2>
            <p>Use our free sitemap generator to build a sitemap.xml file for your website. Add your pages or URLs and download the XML file ready for search engine submission.</p>

            <h3>Why submit a sitemap?</h3>
            <p>Search engines use sitemaps to discover pages, especially new or hard-to-find URLs. A sitemap is critical for large websites, blogs, and sites with dynamic content.</p>

            <h3>Who should use this tool?</h3>
            <ul>
              <li>Website owners who need fast sitemap creation</li>
              <li>SEO specialists who want better crawling coverage</li>
              <li>Developers looking for a free, no-signup sitemap tool</li>
            </ul>
          </div>
        </section>

        <SimpleAdSlots position="middle" />
        <HowItWorks
          steps={[
            { number: '1', title: 'Enter your website URLs', description: 'Add your homepage and page URLs into the generator form.' },
            { number: '2', title: 'Generate XML sitemap', description: 'Create a valid XML sitemap file with one click.' },
            { number: '3', title: 'Download and submit', description: 'Download sitemap.xml and submit it to search engines.' },
          ]}
        />
        <WhyChoose
          title="Why Use XML Sitemap Generator?"
          features={[
            { title: 'Fast creation', description: 'Generate a sitemap in seconds with no setup or signup required.' },
            { title: 'Valid XML output', description: 'Create a sitemap that conforms to search engine requirements.' },
            { title: 'Copy and download', description: 'Export your sitemap immediately for use on your website.' },
          ]}
        />

        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <RelatedTools
          title="Related SEO Tools"
          tools={[
            { name: 'Meta Tag Analyzer', slug: 'meta-tag-analyzer', description: 'Analyze your title and description tags for SEO.', icon: '🛠️', iconBg: '#ede9fe', iconColor: '#7c3aed' },
            { name: 'Backlink Checker', slug: 'backlink-checker', description: 'Inspect backlinks and inbound link strength.', icon: '🔗', iconBg: '#dcfce7', iconColor: '#16a34a' },
            { name: 'Page Speed Test', slug: 'page-speed-test', description: 'Check your page performance for faster load times.', icon: '⚡', iconBg: '#fef3c7', iconColor: '#d97706' },
          ]}
        />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
