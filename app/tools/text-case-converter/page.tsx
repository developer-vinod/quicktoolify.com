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
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/text-case-converter`;

export const metadata: Metadata = {
  title: 'Text Case Converter - UPPER, lower, Title, camelCase... | QuickToolify',
  description: 'âœ… Text Case Converter Free Online: Convert text to uppercase, lowercase, title case, camelCase, snake_case, kebab-case & more. Free online text case converter. No signup, instant results, 100% free.',
  keywords: [
    'text case converter',
    'uppercase converter',
    'lowercase converter',
    'title case converter',
    'camelCase converter',
    'snake_case converter',
    'quicktoolify text case converter'
  ].join(', '),
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Text Case Converter - Free Online | QuickToolify',
    description: 'âœ… Convert to uppercase, lowercase, title case, camelCase, snake_case & 8 more formats. Free, no signup.',
    url: TOOL_URL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Text%20Case%20Converter&category=Text%20Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F', width: 1200, height: 630, alt: 'Text Case Converter â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Text Case Converter Free | QuickToolify', description: 'âœ… Convert text case instantly   â€“   12 formats. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'What is a text case converter?', answer: 'A text case converter transforms your text into different capitalization formats   â€“   like uppercase, lowercase, title case, camelCase, snake_case and more   â€“   instantly with a single click.' },
  { question: 'What text cases does this support?', answer: 'We support 12 formats: UPPER CASE, lower case, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, aLtErNaTiNg, iNVERSE, and dot.case.' },
  { question: 'What is camelCase used for?', answer: 'camelCase is used in programming for variable names (e.g., myVariableName). It starts lowercase and capitalizes each subsequent word.' },
  { question: 'What is snake_case?', answer: 'snake_case uses underscores between words and all lowercase letters. Common in Python variable names, database columns, and file names.' },
  { question: 'What is kebab-case?', answer: 'kebab-case uses hyphens between words and all lowercase letters. Commonly used in URL slugs, CSS class names, and HTML attributes.' },
  { question: 'Is this free to use?', answer: 'Yes, 100% free forever. No signup, no limits, no watermark. Convert as many texts as you want.' },
  { question: 'Does it work on mobile?', answer: 'Yes, fully responsive. Works perfectly on mobile, tablet, and desktop browsers.' },
  { question: 'Is my text stored anywhere?', answer: 'No. All conversion happens in your browser. Your text is never sent to any server.' },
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
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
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
  { name: 'Word Counter', slug: 'word-counter', description: 'Count words, characters, sentences instantly.', icon: 'ðŸ”¢', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Remove Duplicate Lines', slug: 'remove-duplicates', description: 'Remove duplicate lines from text.', icon: 'ðŸ§¹', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Sort Text Alphabetically', slug: 'sort-text', description: 'Sort lines A-Z or Z-A instantly.', icon: 'ðŸ”¤', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'Lorem Ipsum Generator', slug: 'lorem-ipsum-generator', description: 'Generate placeholder text for mockups.', icon: 'ðŸ“', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON data.', icon: '{}', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'URL Encoder/Decoder', slug: 'url-encoder', description: 'Encode and decode URL strings.', icon: 'ðŸ”—', iconBg: '#fee2e2', iconColor: '#ef4444' },
];


const _howToSchema_text_case_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Text Case Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Text Case Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/text-case-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Text Case Converter requires.", url: 'https://www.quicktoolify.com/tools/text-case-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/text-case-converter' }
  ],
};

export default function TextCaseConverterPage() {
  return (
    <>
      <GlobalAds />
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
          title="Text Case Converter"
          subtitle="Convert Text to 12 Different Cases   â€“   Free Online"
          description="Convert text to 12 different cases: UPPERCASE, lowercase, Title Case, camelCase, snake_case, kebab-case, PascalCase & more. Free, instant, no signup."
          rating={4.8} reviews="8.9K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <TextCaseClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">UPPER/lower/Title</span><span className="j2p-stat-lbl">UPPER/lower/Title</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">CamelCase</span><span className="j2p-stat-lbl">CamelCase</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About text-case-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Text Case Converter â€” Convert Text Case Free Online</h2>
            <p>Convert text to uppercase, lowercase, title case, sentence case, camelCase, snake_case and more. Instant, browser-based.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'âš¡', title: 'Instant Results', description: 'Get results in seconds â€” no waiting, no processing queue, no delays.' },
                { icon: 'ðŸ”’', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: 'ðŸš«', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: 'ðŸ’¯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: 'ðŸ“±', title: 'All Devices', description: 'Works on desktop, tablet and mobile â€” iPhone, Android, any browser.' },
                { icon: 'ðŸŒ', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks />
        <HowItWorks steps={[
          { number: '1', title: 'Enter Text', description: 'Type or paste any text into the input box.' },
          { number: '2', title: 'Choose Case', description: 'Click any of the 12 case format buttons.' },
          { number: '3', title: 'Copy Result', description: 'Click Copy to get your converted text.' },
        ]} />
        <WhyChoose title="Why Use QuickToolify Case Converter?" features={[{ title: '12 Case Formats', description: 'From basic uppercase to developer formats like snake_case and camelCase.' }, { title: 'Instant Conversion', description: 'Results appear immediately   â€“   no loading, no waiting.' }, { title: 'Developer-Friendly', description: 'snake_case, camelCase, PascalCase, kebab-case for coding projects.' }, { title: '100% Private', description: 'Text never leaves your browser. Zero data storage.' }, { title: 'No Signup', description: 'Use instantly without creating any account.' }, { title: 'Mobile Ready', description: 'Works perfectly on all devices and screen sizes.' }]} />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
