import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import CharacterLimitCheckerClient from './CharacterLimitCheckerClient';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/character-limit-checker`;

export const metadata: Metadata = {
  title: 'Character Limit Checker   -   Validate Text Length Limits... | QuickToolify',
  description: 'Check character count for Twitter, LinkedIn, email, and more. Validate text against character limits with instant feedback. Free character counter.',
  keywords: 'character counter, character limit checker, text length validator, word counter, character count free online',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Character Limit Checker   -   Validate Text Length | QuickToolify',
    description: 'Instantly check character count and validate against popular platform limits. Free, no signup needed.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Character Limit Checker   -   Validate Text Length',
    description: 'Check character count and validate against platform limits like Twitter, LinkedIn, Instagram.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: 'What is character limit validation?',
    answer:
      'Character limit validation ensures your text fits within the maximum character requirements of different platforms and systems.',
  },
  {
    question: 'What are common character limits?',
    answer:
      'Twitter: 280 chars, Instagram: 2200 chars, LinkedIn: 3000 chars, Email subject: 78 chars, Meta description: 160 chars.',
  },
  {
    question: 'Does this count spaces?',
    answer:
      'Yes, this tool counts all characters including spaces. You can also view character count without spaces.',
  },
  {
    question: 'Can I set custom limits?',
    answer: 'Yes, select "Custom..." from the limit dropdown to set your own character limit.',
  },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Character Limit Checker',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Check character count and validate text against platform limits.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
];

export default function CharacterLimitCheckerPage() {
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
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader
          title="Character Limit Checker"
          subtitle="Validate Text Length & Character Counts"
          description="Check character count and validate against platform limits for Twitter, LinkedIn, Instagram, email, and more."
          rating={4.6}
          reviews="550+ Reviews"
          category="Text Tools"
          categorySlug="text-tools"
          slug="character-limit-checker"
          iconBg="#e0e7ff"
          iconColor="#4f46e5"
        />

        <SimpleAdSlots position="top" />
        <CharacterLimitCheckerClient />
        <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Validate Text Against Character Limits</h2>
            <p>
              Our <strong>Character Limit Checker</strong> helps you stay within character limits for different platforms
              and systems. Whether posting on social media, writing email subjects, or crafting meta descriptions, check
              your text length instantly and adjust as needed.
            </p>

            <h3>Built-in platform limits</h3>
            <ul>
              <li>Twitter: 280 characters</li>
              <li>Instagram Caption: 2,200 characters</li>
              <li>LinkedIn: 3,000 characters</li>
              <li>Facebook: 63,206 characters</li>
              <li>Email Subject: 78 characters</li>
              <li>Meta Description: 160 characters</li>
              <li>SEO Title: 60 characters</li>
              <li>SMS: 160 characters</li>
            </ul>

            <h3>Comprehensive text analytics</h3>
            <ul>
              <li>Total character count (with and without spaces)</li>
              <li>Word count and average word length</li>
              <li>Sentence count and average sentence length</li>
              <li>Paragraph and line count</li>
              <li>Digit and special character detection</li>
            </ul>
          </div>
        </section>

        <FAQ faqs={faqs} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
