import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import SortTextClient from './SortTextClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/sort-text`;

export const metadata: Metadata = {
  title: 'Sort Text Alphabetically   -   A to Z Free Online Tool',
  description: 'Sort lines of text A to Z, Z to A, by length, reverse or shuffle. Free online text sorter with duplicate removal. No signup, instant results.',
  alternates: { canonical: TOOL_URL },
  openGraph: { title: 'Sort Text Alphabetically Free | QuickToolify', description: 'Sort lines A-Z, Z-A, by length, reverse or shuffle. Free, no signup.', url: TOOL_URL, siteName: 'QuickToolify', type: 'website', images: [{ url: `https://www.quicktoolify.com/api/og?title=Sort%20Text%20Alphabetically&category=Text+Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F`, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Sort Text Alphabetically Free | QuickToolify', description: 'Sort lines alphabetically in seconds. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'How do I sort text alphabetically?', answer: 'Paste your text into the input box, select Aâ†’Z order, and click Sort. Each line will be sorted alphabetically instantly.' },
  { question: 'Can I sort Z to A (descending)?', answer: 'Yes, select Zâ†’A to sort in reverse alphabetical order.' },
  { question: 'Can I sort by line length?', answer: 'Yes, the By Length option sorts shortest lines first.' },
  { question: 'What does shuffle do?', answer: 'Shuffle randomizes the order of all lines   â€“   useful for randomizing lists, creating random questions sets, or picking random items.' },
  { question: 'Can I remove duplicates while sorting?', answer: 'Yes, check Remove Duplicates to deduplicate your list at the same time as sorting.' },
  { question: 'Is the sort case-sensitive?', answer: 'By default no. Enable Case Sensitive for exact matching where uppercase letters sort before lowercase.' },
  { question: 'Is there a line limit?', answer: 'No limit. Sort thousands of lines instantly in your browser.' },
  { question: 'Is my data private?', answer: 'Yes. Everything runs in your browser. No data is ever sent to any server.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Sort Text Alphabetically', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', url: TOOL_URL, description: 'Sort lines of text alphabetically A-Z, Z-A, by length, reverse, or shuffle.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '5180', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE}/category/text-tools` }, { '@type': 'ListItem', position: 3, name: 'Sort Text', item: TOOL_URL }] },
];

const relatedTools = [
  { name: 'Remove Duplicate Lines', slug: 'remove-duplicates', description: 'Remove duplicate lines from text.', icon: 'ðŸ§¹', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Word Counter', slug: 'word-counter', description: 'Count words, characters, sentences.', icon: 'ðŸ”¢', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Text Case Converter', slug: 'text-case-converter', description: 'Convert to uppercase, lowercase & more.', icon: 'ðŸ”¡', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'Lorem Ipsum Generator', slug: 'lorem-ipsum-generator', description: 'Generate placeholder text.', icon: 'ðŸ“', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON data.', icon: '{}', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Random Number Generator', slug: 'random-number-generator', description: 'Generate random numbers instantly.', icon: 'ðŸŽ²', iconBg: '#fee2e2', iconColor: '#ef4444' },
];


const _howToSchema_sort_text = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Sort Text Alphabetically Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Sort Text Alphabetically. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/sort-text' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Sort Text Alphabetically requires.", url: 'https://www.quicktoolify.com/tools/sort-text' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/sort-text' }
  ],
};

export default function SortTextPage() {
  return (
    <>>
      <GlobalAds />
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader slug="sort-text" category="Text Tools" categorySlug="text-tools" iconBg="#d1fae5" iconColor="#10b981" title="Sort Text Alphabetically" subtitle="Sort Lines A to Z, Z to A, by Length or Shuffle   â€“   Free Online" description="Sort lines Aâ†’Z, Zâ†’A, by length, reverse, or shuffle randomly. Options for case sensitivity and duplicate removal. Free, instant, no signup." rating={4.8} reviews="5.2K+ Reviews" />
        <SimpleAdSlots position="top" />
        <SortTextClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">A-Z</span><span className="j2p-stat-lbl">& Z-A</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Numeric</span><span className="j2p-stat-lbl">Sort</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Remove</span><span className="j2p-stat-lbl">Dupes Option</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
        <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About sort-text">
          <div className="j2p-seo-content">
            <h2 id="about">Sort Text Lines — Sort Lists Alphabetically & Numerically Free Online</h2>
            <p>Sort lines of text alphabetically, numerically or by length. Options to remove duplicates, reverse, shuffle and trim whitespace while sorting.</p>
            <h3 id="usecases">When to Use sort-text</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📋', title: 'Lists', description: 'Sort keyword lists, product names or categories alphabetically.' },
                { icon: '💻', title: 'Code', description: 'Sort import statements and CSS properties for consistent formatting.' },
                { icon: '📧', title: 'Emails', description: 'Sort email address lists alphabetically for management.' },
                { icon: '🔍', title: 'SEO', description: 'Sort keyword research data before analyzing patterns.' },
                { icon: '📊', title: 'Data', description: 'Sort exported text data before importing into databases.' },
                { icon: '��', title: 'Files', description: 'Sort file path lists alphabetically for documentation.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks steps={[{ number: '1', title: 'Paste Lines', description: 'Enter or paste lines of text, one per line.' }, { number: '2', title: 'Choose Order', description: 'Pick Aâ†’Z, Zâ†’A, by length, reverse, or shuffle.' }, { number: '3', title: 'Copy Output', description: 'Click Sort and copy the sorted result.' }]} />
        <WhyChoose title="Why Use QuickToolify Text Sorter?" features={[{ title: '5 Sort Modes', description: 'A-Z, Z-A, by length, reverse order, and random shuffle.' }, { title: 'Deduplicate', description: 'Remove duplicate lines while sorting in one step.' }, { title: 'Instant', description: 'Sorts thousands of lines in milliseconds.' }, { title: '100% Private', description: 'Browser-based. No data ever leaves your device.' }, { title: 'No Limits', description: 'Sort any size list   â€“   no character limits.' }, { title: 'Free Forever', description: 'No signup, no account, always free.' }]} />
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
