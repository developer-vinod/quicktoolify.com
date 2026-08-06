import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import KeywordDensityClient from './KeywordDensityClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/keyword-density-checker`;

export const metadata: Metadata = {
  title: 'Keyword Density Checker - SEO Keyword Usage Tool Free | QuickToolify',
  description: '✅ Keyword Density Checker Free Online: Check keyword frequency and density in your content. Improve SEO balance with a free keyword density checker. No signup, 100% free.',
  keywords: [
    'keyword density checker',
    'keyword frequency tool',
    'seo keyword analyzer',
    'content optimization',
    'quicktoolify keyword density checker'
  ].join(', '),
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Keyword Density Checker - Free SEO Tool | QuickToolify',
    description: '✅ Analyze keyword usage in your content and get recommendations for optimal density. No signup, 100% free.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'Keyword Density Checker - Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Keyword Density Checker - Free',
    description: '✅ Analyze keyword frequency and optimize your content for SEO and readability. No signup, 100% free.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  { question: 'What is keyword density?', answer: 'Keyword density is the ratio of how often a keyword appears in a text compared to the total number of words. It helps you maintain SEO balance.' },
  { question: 'What is the ideal keyword density?', answer: 'A healthy keyword density is typically between 1% and 3%. Avoid overusing keywords to prevent keyword stuffing.' },
  { question: 'Can I use this tool for blog posts?', answer: 'Yes, it is ideal for blog posts, product pages, and SEO content to ensure keywords are used naturally and effectively.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Keyword Density Checker',
    applicationCategory: 'SEOApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Analyze keyword frequency and density in your content with a free SEO checker.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  },
];

export default function KeywordDensityPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="Keyword Density Checker"
          subtitle="Analyze Keyword Frequency to Improve SEO Content"
          description="Check how often keywords appear in your text and get a density breakdown for better SEO optimization."
          rating={4.6}
          reviews="1K+ Reviews"
          category="SEO Tools"
          categorySlug="seo-tools"
          slug="keyword-density-checker"
          iconBg="#fef3c7"
          iconColor="#d97706"
        />

        <SimpleAdSlots position="top" />
        <KeywordDensityClient />
        <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Balance Your Keywords for Better SEO</h2>
            <p>Keyword density helps you understand how often a phrase appears in your content. Our tool analyzes your text and ranks the most frequent keywords, helping you avoid over-optimization while ensuring your target terms are present.</p>

            <h3>Why keyword density matters</h3>
            <p>Search engines prefer natural language. Using the same keyword too many times can look spammy, while using it too little may weaken relevance. This tool gives you clarity on the ideal keyword frequency for your content.</p>

            <h3>Use it for content updates</h3>
            <ul>
              <li>Audit blog posts and landing pages</li>
              <li>Improve SEO without keyword stuffing</li>
              <li>Track primary and secondary keywords</li>
            </ul>
          </div>
        </section>

        <SimpleAdSlots position="middle" />
        <HowItWorks
          steps={[
            { number: '1', title: 'Paste your text', description: 'Insert the content you want to analyze.' },
            { number: '2', title: 'Check keyword ratios', description: 'See the top keywords and their density percentages.' },
            { number: '3', title: 'Adjust your copy', description: 'Use the insights to improve your SEO content balance.' },
          ]}
        />
        <WhyChoose
          title="Why Use Keyword Density Checker?"
          features={[
            { title: 'SEO-friendly content', description: 'Avoid keyword stuffing and improve readability.' },
            { title: 'Quick analysis', description: 'Get keyword frequency and density instantly.' },
            { title: 'Better targeting', description: 'Ensure your target terms appear naturally throughout your page.' },
          ]}
        />

        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <RelatedTools
          title="Related SEO Tools"
          tools={[
            { name: 'Content Optimizer', slug: 'content-optimizer', description: 'Improve content quality for SEO and engagement.', icon: '✍️', iconBg: '#dcfce7', iconColor: '#16a34a' },
            { name: 'Meta Tag Analyzer', slug: 'meta-tag-analyzer', description: 'Audit your metadata for search performance.', icon: '🛠️', iconBg: '#ede9fe', iconColor: '#7c3aed' },
            { name: 'Meta Description Writer', slug: 'meta-description-writer', description: 'Generate click-worthy descriptions quickly.', icon: '💬', iconBg: '#fef3c7', iconColor: '#d97706' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
