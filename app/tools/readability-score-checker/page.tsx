import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import ReadabilityScoreCheckerClient from './ReadabilityScoreCheckerClient';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/readability-score-checker`;

export const metadata: Metadata = {
  title: 'Readability Score Checker   -   Check Content Difficulty... | QuickToolify',
  description: 'Check readability score and content difficulty. Analyze grade level, reading ease, and get suggestions to improve. Free readability analysis tool.',
  keywords: 'readability score, readability checker, flesch kincaid, content difficulty checker, reading level analyzer free',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Readability Score Checker   -   Analyze Content Difficulty | QuickToolify',
    description: 'Check readability score, grade level, and reading ease of your content. Get instant suggestions to improve.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Readability Score Checker   -   Analyze Content Difficulty',
    description: 'Check readability score and content difficulty with Flesch-Kincaid analysis.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: 'What is a readability score?',
    answer:
      'A readability score measures how easy or difficult it is to understand text. It considers factors like sentence length, word complexity, and syllable counts.',
  },
  {
    question: 'What is the Flesch-Kincaid grade level?',
    answer:
      'The Flesch-Kincaid grade level indicates the US school grade level needed to understand the text. For example, a score of 8 means the text is suitable for 8th-grade readers.',
  },
  {
    question: 'Why is readability important?',
    answer:
      'Readability ensures your content reaches your target audience. High readability means more people can understand your content, improving engagement and effectiveness.',
  },
  {
    question: 'What reading ease score is best?',
    answer:
      'A Flesch Reading Ease score of 60-70 is ideal for most audiences. Scores above 80 are very easy, while scores below 50 are very difficult.',
  },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Readability Score Checker',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Check content readability score and difficulty level.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
];

export default function ReadabilityScoreCheckerPage() {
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
          title="Readability Score Checker"
          subtitle="Analyze Content Difficulty & Reading Level"
          description="Check readability score, grade level, and reading ease. Get detailed metrics and suggestions to improve content accessibility."
          rating={4.7}
          reviews="380+ Reviews"
          category="Text Tools"
          categorySlug="text-tools"
          slug="readability-score-checker"
          iconBg="#fef3c7"
          iconColor="#f59e0b"
        />

        <SimpleAdSlots position="top" />
        <ReadabilityScoreCheckerClient />
        <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Optimize Content Readability</h2>
            <p>
              Our <strong>Readability Score Checker</strong> measures how easy or difficult your content is to read.
              Using the Flesch-Kincaid formula, this tool analyzes your text and provides grade level, reading ease score,
              and actionable suggestions to improve accessibility.
            </p>

            <h3>What the checker analyzes</h3>
            <ul>
              <li>Flesch-Kincaid grade level</li>
              <li>Flesch Reading Ease score (0-100)</li>
              <li>Average words per sentence</li>
              <li>Average syllables per word</li>
              <li>Reading time estimate</li>
              <li>Detailed metrics and suggestions</li>
            </ul>

            <h3>Why readability matters</h3>
            <p>
              Clear, readable content has better engagement, improves SEO, and reaches a wider audience. Whether writing for
              students, professionals, or the general public, optimizing readability ensures your message is understood and
              appreciated.
            </p>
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
