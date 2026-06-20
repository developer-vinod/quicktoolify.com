import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import RobotsTxtGeneratorClient from './RobotsTxtGeneratorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/robots-txt-generator`;

export const metadata: Metadata = {
  title: 'Robots.txt Generator   -   Create Robots File Online Free',
  description: 'Generate a custom robots.txt file for your website. Control crawling and indexation with this free online robots.txt generator.',
  keywords: 'robots txt generator, create robots.txt, seo crawler control, sitemap robots txt, website crawling rules',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Robots.txt Generator   -   Free Online | QuickToolify',
    description: 'Create robots.txt rules to manage search engine crawling and protect private pages.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Robots.txt Generator   -   Free',
    description: 'Generate a custom robots.txt file to control search bots and sitemap access.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  { question: 'What is robots.txt?', answer: 'Robots.txt is a text file that tells search engines which pages or files they can crawl on your site. It helps you control indexing and protect private content.' },
  { question: 'Do I need a robots.txt file?', answer: 'Most websites benefit from a robots.txt file, especially if you want to block search engines from crawling admin pages, private folders, or duplicate content.' },
  { question: 'Can robots.txt stop all bots?', answer: 'Robots.txt works for well-behaved search engine bots, but it does not prevent malicious bots from accessing your site.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Robots.txt Generator',
    applicationCategory: 'SEOApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Create custom robots.txt files to manage web crawler access and search engine indexation.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  },
];

export default function RobotsTxtGeneratorPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="Robots.txt Generator"
          subtitle="Create Your Robots File for Search Engine Crawling"
          description="Generate a robots.txt file to control which pages search engines are allowed to crawl on your site."
          rating={4.7}
          reviews="950+ Reviews"
          category="SEO Tools"
          categorySlug="seo-tools"
          slug="robots-txt-generator"
          iconBg="#dcfce7"
          iconColor="#16a34a"
        />

        <SimpleAdSlots position="top" />
        <RobotsTxtGeneratorClient />
        <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Control Crawlers with Robots.txt</h2>
            <p>Use this robots.txt generator to define which bots can access your website. Add rules to allow or disallow search engines from crawling admin paths, duplicate content, or private areas.</p>

            <h3>Common robots.txt rules</h3>
            <ul>
              <li><strong>User-agent:</strong> Defines which crawler the rule applies to.</li>
              <li><strong>Disallow:</strong> Prevents bots from crawling specific paths.</li>
              <li><strong>Allow:</strong> Allows crawling of permitted pages.</li>
              <li><strong>Sitemap:</strong> Points crawlers to your sitemap file.</li>
            </ul>

            <h3>When to use robots.txt</h3>
            <p>Use robots.txt when you want to prevent search engines from indexing staging sites, folders with duplicate content, or admin pages. It is also useful for guiding crawlers to your sitemap for faster discovery.</p>
          </div>
        </section>

        <SimpleAdSlots position="middle" />
        <HowItWorks
          steps={[
            { number: '1', title: 'Choose your rules', description: 'Select which bots should be allowed or blocked.' },
            { number: '2', title: 'Generate robots.txt', description: 'Create a ready-to-use robots.txt file instantly.' },
            { number: '3', title: 'Copy and upload', description: 'Paste the content to your site root and submit to search engines.' },
          ]}
        />
        <WhyChoose
          title="Why Use Robots.txt Generator?"
          features={[
            { title: 'Fast setup', description: 'Create custom crawl rules in seconds.' },
            { title: 'Better indexing control', description: 'Keep private or duplicate pages out of search results.' },
            { title: 'Sitemap integration', description: 'Add sitemap locations for better crawling.' },
          ]}
        />

        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <RelatedTools
          title="Related SEO Tools"
          tools={[
            { name: 'XML Sitemap Generator', slug: 'generate-sitemap-online', description: 'Create XML sitemaps for search engines.', icon: '🗺️', iconBg: '#dbeafe', iconColor: '#2563eb' },
            { name: 'Canonical URL Checker', slug: 'canonical-url-checker', description: 'Validate canonical URLs for duplicate content.', icon: '🔗', iconBg: '#dcfce7', iconColor: '#22c55e' },
            { name: 'Meta Tag Analyzer', slug: 'meta-tag-analyzer', description: 'Audit page metadata for SEO quality.', icon: '🛠️', iconBg: '#ede9fe', iconColor: '#7c3aed' },
          ]}
        />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
