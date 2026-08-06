import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import PlagiarismCheckerClient from './PlagiarismCheckerClient';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/plagiarism-checker`;

export const metadata: Metadata = {
  title: 'Plagiarism Checker   -   Detect Duplicate Content Free On... | QuickToolify',
  description: 'Check for duplicate content, plagiarism, and repeated text. Free plagiarism checker with instant results. No signup required.',
  keywords: 'plagiarism checker, duplicate content detector, plagiarism detector free, content checker online',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Plagiarism Checker   -   Detect Duplicate Content | QuickToolify',
    description: 'Instantly check for plagiarism and duplicate content in your text. Free, fast, and accurate detection.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Plagiarism Checker   -   Detect Duplicate Content',
    description: 'Check for plagiarism and duplicate content online for free.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: 'How does the plagiarism checker work?',
    answer: 'The tool analyzes your text for repeated words and patterns to detect potential plagiarism. It checks for word frequency, duplication patterns, and repetitive structures.',
  },
  {
    question: 'Is this plagiarism checker accurate?',
    answer: 'This tool provides a basic plagiarism analysis based on word repetition patterns. For comprehensive plagiarism detection against online sources, consider using specialized services.',
  },
  {
    question: 'Can I check multiple documents?',
    answer: 'Yes, you can paste multiple texts one at a time and check each one individually.',
  },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Plagiarism Checker',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Detect plagiarism and duplicate content for free.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
];

export default function PlagiarismCheckerPage() {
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
          title="Plagiarism Checker"
          subtitle="Detect Duplicate Content & Repeated Text"
          description="Check for plagiarism, duplicate content, and repetitive text in your documents. Free plagiarism detection with instant results."
          rating={4.6}
          reviews="420+ Reviews"
          category="Text Tools"
          categorySlug="text-tools"
          slug="plagiarism-checker"
          iconBg="#d1fae5"
          iconColor="#10b981"
        />

        <SimpleAdSlots position="top" />
        <PlagiarismCheckerClient />
        <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Detect Plagiarism and Duplicate Content</h2>
            <p>
              Our <strong>Plagiarism Checker</strong> helps you identify duplicate content and repetitive text patterns.
              Whether you're a student, writer, or content creator, this free tool analyzes your text to find potential plagiarism
              and suggests improvements to make your content more original.
            </p>

            <h3>What the checker analyzes</h3>
            <ul>
              <li>Word frequency and repetition patterns</li>
              <li>Duplicate phrase detection</li>
              <li>Originality percentage</li>
              <li>Common plagiarism indicators</li>
            </ul>

            <h3>Why plagiarism checking is important</h3>
            <p>
              Plagiarism can have serious consequences for students and professionals. Checking your work before submission
              ensures originality and helps you avoid unintentional plagiarism. This tool provides a quick preliminary check
              to identify areas that may need rewriting.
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
