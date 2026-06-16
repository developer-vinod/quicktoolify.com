import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import TextCaseClient from './TextCaseClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/text-case-converter`;

export const metadata: Metadata = {
  title: 'Text Case Converter — UPPER, lower, Title, camelCase Free',
  description: 'Convert text to uppercase, lowercase, title case, camelCase, snake_case, kebab-case & more. Free online text case converter. No signup, instant results.',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Text Case Converter — Free Online | QuickToolify',
    description: 'Convert to uppercase, lowercase, title case, camelCase, snake_case & 8 more formats. Free, no signup.',
    url: TOOL_URL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Text Case Converter Free | QuickToolify', description: 'Convert text case instantly — 12 formats. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { q: 'What is a text case converter?', a: 'A text case converter transforms your text into different capitalization formats — like uppercase, lowercase, title case, camelCase, snake_case and more — instantly with a single click.' },
  { q: 'What text cases does this support?', a: 'We support 12 formats: UPPER CASE, lower case, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, aLtErNaTiNg, iNVERSE, and dot.case.' },
  { q: 'What is camelCase used for?', a: 'camelCase is used in programming for variable names (e.g., myVariableName). It starts lowercase and capitalizes each subsequent word.' },
  { q: 'What is snake_case?', a: 'snake_case uses underscores between words and all lowercase letters. Common in Python variable names, database columns, and file names.' },
  { q: 'What is kebab-case?', a: 'kebab-case uses hyphens between words and all lowercase letters. Commonly used in URL slugs, CSS class names, and HTML attributes.' },
  { q: 'Is this free to use?', a: 'Yes, 100% free forever. No signup, no limits, no watermark. Convert as many texts as you want.' },
  { q: 'Does it work on mobile?', a: 'Yes, fully responsive. Works perfectly on mobile, tablet, and desktop browsers.' },
  { q: 'Is my text stored anywhere?', a: 'No. All conversion happens in your browser. Your text is never sent to any server.' },
];

const schemas = [
  {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Text Case Converter', applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web', url: TOOL_URL,
    description: 'Convert text to uppercase, lowercase, title case, camelCase, snake_case and more.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '8920', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE}/category/text-tools` },
      { '@type': 'ListItem', position: 3, name: 'Text Case Converter', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Word Counter', slug: 'word-counter', desc: 'Count words, characters, sentences instantly.', icon: '🔢', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Remove Duplicate Lines', slug: 'remove-duplicates', desc: 'Remove duplicate lines from text.', icon: '🧹', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Sort Text Alphabetically', slug: 'sort-text', desc: 'Sort lines A-Z or Z-A instantly.', icon: '🔤', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'Lorem Ipsum Generator', slug: 'lorem-ipsum-generator', desc: 'Generate placeholder text for mockups.', icon: '📝', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'JSON Formatter', slug: 'json-formatter', desc: 'Format and validate JSON data.', icon: '{}', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'URL Encoder/Decoder', slug: 'url-encoder', desc: 'Encode and decode URL strings.', icon: '🔗', iconBg: '#fee2e2', iconColor: '#ef4444' },
];

export default function TextCaseConverterPage() {
  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader
          slug="text-case-converter"
          category="Text Tools"
          categorySlug="text-tools"
          iconBg="#d1fae5"
          iconColor="#10b981"
          badge="FREE"
          title="Text Case Converter"
          description="Convert text to 12 different cases: UPPERCASE, lowercase, Title Case, camelCase, snake_case, kebab-case, PascalCase & more. Free, instant, no signup."
          features={['12 case formats', 'Instant conversion', 'Developer-friendly', 'No signup needed']}
          rating={4.8} reviewCount={8920}
        />
        <SimpleAdSlots position="top" />
        <TextCaseClient />
        <SimpleAdSlots position="between" />
        <HowItWorks steps={[
          { title: 'Enter Text', desc: 'Type or paste any text into the input box.', icon: '✍️' },
          { title: 'Choose Case', desc: 'Click any of the 12 case format buttons.', icon: '🔤' },
          { title: 'Copy Result', desc: 'Click Copy to get your converted text.', icon: '📋' },
        ]} />
        <WhyChoose features={[
          { title: '12 Case Formats', desc: 'From basic uppercase to developer formats like snake_case and camelCase.', icon: '🔤' },
          { title: 'Instant Conversion', desc: 'Results appear immediately — no loading, no waiting.', icon: '⚡' },
          { title: 'Developer-Friendly', desc: 'snake_case, camelCase, PascalCase, kebab-case for coding projects.', icon: '💻' },
          { title: '100% Private', desc: 'Text never leaves your browser. Zero data storage.', icon: '🔒' },
          { title: 'No Signup', desc: 'Use instantly without creating any account.', icon: '✅' },
          { title: 'Mobile Ready', desc: 'Works perfectly on all devices and screen sizes.', icon: '📱' },
        ]} />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools tools={relatedTools} />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
