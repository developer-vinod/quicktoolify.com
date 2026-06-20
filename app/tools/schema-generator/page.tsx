import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import SchemaGeneratorClient from './SchemaGeneratorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/schema-generator`;

export const metadata: Metadata = {
  title: 'Schema Markup Generator   -   JSON-LD Schema Creator Free',
  description: 'Generate structured data markup for products, articles, FAQs and more. Free schema markup generator for rich snippets.',
  keywords: 'schema markup generator, json-ld schema creator, structured data generator, rich snippet tool, seo schema tool',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Schema Markup Generator   -   Free Online | QuickToolify',
    description: 'Create JSON-LD schema markup for search engines and rich result eligibility.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Schema Markup Generator   -   Free',
    description: 'Generate structured data for rich snippets and SEO with a free schema markup tool.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  { question: 'What is schema markup?', answer: 'Schema markup is structured data added to HTML to help search engines better understand your content and show rich results.' },
  { question: 'Which schema types can I generate?', answer: 'You can generate schema for articles, FAQs, products, events, recipes, and more depending on the tool options.' },
  { question: 'Will schema markup improve rankings?', answer: 'Schema helps search engines understand your page and can increase visibility with rich snippets, though it does not directly change ranking position.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Schema Markup Generator',
    applicationCategory: 'SEOApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Generate JSON-LD schema markup for rich snippets and search engine optimization.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  },
];

export default function SchemaGeneratorPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="Schema Markup Generator"
          subtitle="Create JSON-LD Structured Data for Rich Snippets"
          description="Generate schema markup for articles, FAQs, products, events and more to improve search appearance." 
          rating={4.8}
          reviews="1.5K+ Reviews"
          category="SEO Tools"
          categorySlug="seo-tools"
          slug="schema-generator"
          iconBg="#ede9fe"
          iconColor="#7c3aed"
        />

        <SimpleAdSlots position="top" />
        <SchemaGeneratorClient />
        <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Generate Structured Data Quickly</h2>
            <p>Add schema markup to your pages with confidence. Our tool creates valid JSON-LD that search engines can parse for rich results like FAQs, articles, events, and product details.</p>

            <h3>Why schema matters for SEO</h3>
            <p>Structured data helps Google understand page content and can increase your chances of appearing with enhanced search features like rich snippets, knowledge panels, and more.</p>

            <h3>Supported schema types</h3>
            <ul>
              <li>Article</li>
              <li>FAQ</li>
              <li>Product</li>
              <li>Event</li>
              <li>Organization</li>
            </ul>
          </div>
        </section>

        <SimpleAdSlots position="middle" />
        <HowItWorks
          steps={[
            { number: '1', title: 'Choose a schema type', description: 'Select the structured data type you need.' },
            { number: '2', title: 'Enter your fields', description: 'Fill in title, description, date, and other relevant details.' },
            { number: '3', title: 'Copy JSON-LD', description: 'Use the generated markup on your website or CMS.' },
          ]}
        />
        <WhyChoose
          title="Why Use Schema Markup Generator?"
          features={[
            { title: 'Rich search results', description: 'Create schema optimized for Google rich snippets.' },
            { title: 'Easy to edit', description: 'Generate valid JSON-LD with no coding required.' },
            { title: 'Supports many types', description: 'Create markup for articles, products, events, FAQs and more.' },
          ]}
        />

        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <RelatedTools
          title="Related SEO Tools"
          tools={[
            { name: 'Meta Tag Analyzer', slug: 'meta-tag-analyzer', description: 'Evaluate title and description quality.', icon: '🛠️', iconBg: '#ede9fe', iconColor: '#7c3aed' },
            { name: 'SERP Preview', slug: 'serp-preview', description: 'Preview your search snippet before publishing.', icon: '🔍', iconBg: '#dbeafe', iconColor: '#2563eb' },
            { name: 'Canonical URL Checker', slug: 'canonical-url-checker', description: 'Verify canonical tags for duplicate content.', icon: '🔗', iconBg: '#fce7f3', iconColor: '#db2777' },
          ]}
        />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
