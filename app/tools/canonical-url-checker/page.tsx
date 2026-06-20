import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import CanonicalUrlCheckerClient from './CanonicalUrlCheckerClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/canonical-url-checker`;

export const metadata: Metadata = {
  title: 'Canonical URL Checker   -   Detect Duplicate Content Issues',
  description: 'Check canonical URLs and duplicate content issues on your pages. Free canonical URL checker for SEO optimization.',
  keywords: 'canonical url checker, duplicate content checker, seo canonical tag, canonicalization tool, seo audit',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Canonical URL Checker   -   Free SEO Tool | QuickToolify',
    description: 'Inspect canonical URL tags and duplicate content risks before publishing your page.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Canonical URL Checker   -   Free',
    description: 'Find canonical URL issues and prevent duplicate content problems on your site.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  { question: 'What is a canonical URL?', answer: 'A canonical URL tells search engines which version of a page is the preferred one when duplicate or similar content exists.' },
  { question: 'Why is canonicalization important?', answer: 'Canonicalization prevents duplicate content penalties and consolidates ranking signals onto the preferred page.' },
  { question: 'How do I use the canonical URL checker?', answer: 'Paste your page URL or HTML source and the tool checks whether the canonical tag is present and whether it points to the right URL.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Canonical URL Checker',
    applicationCategory: 'SEOApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Check canonical URLs on your pages and identify duplicate content issues with a free SEO tool.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  },
];

export default function CanonicalUrlCheckerPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="Canonical URL Checker"
          subtitle="Inspect Canonical Tags & Prevent Duplicate Content"
          description="Verify canonical URLs and ensure search engines index the preferred version of your page." 
          rating={4.7}
          reviews="880+ Reviews"
          category="SEO Tools"
          categorySlug="seo-tools"
          slug="canonical-url-checker"
          iconBg="#fce7f3"
          iconColor="#db2777"
        />

        <SimpleAdSlots position="top" />
        <CanonicalUrlCheckerClient />
        <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Find Canonical Tag Issues Quickly</h2>
            <p>Canonical URLs are essential for SEO when the same or similar content exists on multiple pages. This checker helps you ensure the canonical tag is set correctly so search engines know which page should rank.</p>

            <h3>Common canonical problems</h3>
            <ul>
              <li>Missing canonical tag</li>
              <li>Canonical pointing to a different domain</li>
              <li>Multiple canonical tags on one page</li>
              <li>Self-referential canonical not present</li>
            </ul>

            <h3>Why correct canonical URLs matter</h3>
            <p>Incorrect canonical tags can split ranking signals and cause search engines to index the wrong page. This tool helps you fix those issues and consolidate SEO authority.</p>
          </div>
        </section>

        <SimpleAdSlots position="middle" />
        <HowItWorks
          steps={[
            { number: '1', title: 'Enter your page details', description: 'Paste the page URL or HTML source.' },
            { number: '2', title: 'Check canonical validation', description: 'See whether your canonical tag is present and correct.' },
            { number: '3', title: 'Fix issues', description: 'Update your page with the recommended canonical URL.' },
          ]}
        />
        <WhyChoose
          title="Why Use Canonical URL Checker?"
          features={[
            { title: 'Avoid duplicate content', description: 'Keep search engines focused on the preferred page version.' },
            { title: 'Boost SEO clarity', description: 'Consolidate ranking signals with a correct canonical strategy.' },
            { title: 'Instant validation', description: 'Detect canonical issues in seconds before publishing.' },
          ]}
        />

        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <RelatedTools
          title="Related SEO Tools"
          tools={[
            { name: 'Meta Tag Analyzer', slug: 'meta-tag-analyzer', description: 'Audit your metadata for search performance.', icon: '🛠️', iconBg: '#ede9fe', iconColor: '#7c3aed' },
            { name: 'Robots.txt Generator', slug: 'robots-txt-generator', description: 'Create robots.txt rules to manage crawling.', icon: '🛡️', iconBg: '#dcfce7', iconColor: '#16a34a' },
            { name: 'Schema Generator', slug: 'schema-generator', description: 'Generate structured data for rich snippets.', icon: '📊', iconBg: '#fef3c7', iconColor: '#d97706' },
          ]}
        />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
