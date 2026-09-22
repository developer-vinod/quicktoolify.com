import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import RemoveDuplicatesClient from './RemoveDuplicatesClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/remove-duplicates`;

export const metadata: Metadata = {
  title: 'Remove Duplicate Lines - Clean Text Free Online | QuickToolify',
  description: 'âœ… Remove Duplicate Lines Free Online: Remove duplicate lines from text instantly. Free online duplicate line remover with sort, trim & case options. No signup, instant results, 100% free.',
  keywords: [
    'remove duplicate lines',
    'duplicate line remover',
    'delete duplicate lines',
    'clean text online',
    'quicktoolify remove duplicates'
  ].join(', '),
  alternates: { canonical: TOOL_URL },
  openGraph: { title: 'Remove Duplicate Lines Free Online | QuickToolify', description: 'âœ… Remove duplicate lines from any text instantly. Free, no signup.', url: TOOL_URL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=Remove%20Duplicate%20Lines&category=Text%20Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F', width: 1200, height: 630, alt: 'Remove Duplicate Lines â€” Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'Remove Duplicate Lines Free | QuickToolify', description: 'âœ… Remove duplicate lines from text. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'How does the duplicate line remover work?', answer: 'Paste your text, click Remove Duplicates, and the tool instantly removes all repeated lines, keeping only the first occurrence of each unique line.' },
  { question: 'Is the comparison case-sensitive?', answer: 'By default, comparison is case-insensitive (so "Hello" and "hello" are treated as duplicates). Enable Case Sensitive mode to change this.' },
  { question: 'Can I also sort the output?', answer: 'Yes! Enable the Sort Lines A-Z option to alphabetically sort all unique lines after removing duplicates.' },
  { question: 'What happens to empty lines?', answer: 'By default, empty lines are removed. Uncheck Remove Empty Lines if you want to preserve blank lines in your output.' },
  { question: 'Is there a limit on text size?', answer: 'No limit. Process as much text as needed   â€“   the tool handles large files efficiently in your browser.' },
  { question: 'Is my text stored?', answer: 'Never. Everything runs in your browser. Your text is never sent to any server.' },
  { question: 'Is this tool free?', answer: 'Yes, 100% free forever. No signup, no account required.' },
  { question: 'What are common use cases?', answer: 'Cleaning up email lists, removing duplicate keywords, cleaning CSV data, deduplicating database exports, cleaning up code lists.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Remove Duplicate Lines', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', url: TOOL_URL, description: 'Remove duplicate lines from text instantly. Free online tool.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '6240', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE}/category/text-tools` }, { '@type': 'ListItem', position: 3, name: 'Remove Duplicate Lines', item: TOOL_URL }] },
];

const relatedTools = [
  { name: 'Sort Text Alphabetically', slug: 'sort-text', description: 'Sort lines A-Z or Z-A instantly.', icon: 'ðŸ”¤', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Word Counter', slug: 'word-counter', description: 'Count words and characters in text.', icon: 'ðŸ”¢', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Text Case Converter', slug: 'text-case-converter', description: 'Convert to uppercase, lowercase & more.', icon: 'ðŸ”¡', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON data.', icon: '{}', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Lorem Ipsum Generator', slug: 'lorem-ipsum-generator', description: 'Generate placeholder text.', icon: 'ðŸ“', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Hash Generator', slug: 'hash-generator', description: 'Generate MD5, SHA-256 hashes.', icon: '#', iconBg: '#fee2e2', iconColor: '#ef4444' },
];


const _howToSchema_remove_duplicates = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Remove Duplicate Lines Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Remove Duplicate Lines. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/remove-duplicates' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Remove Duplicate Lines requires.", url: 'https://www.quicktoolify.com/tools/remove-duplicates' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/remove-duplicates' }
  ],
};

export default function RemoveDuplicatesPage() {
  return (
    <>>
      <GlobalAds />
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader slug="remove-duplicates" category="Text Tools" categorySlug="text-tools" iconBg="#d1fae5" iconColor="#10b981" title="Remove Duplicate Lines" subtitle="Remove Duplicate Lines from Text Instantly   â€“   Free Online" description="Paste any text and instantly remove all duplicate lines. Options for case sensitivity, trim whitespace, sort output, and remove empty lines. Free, no signup." rating={4.8} reviews="6.2K+ Reviews" />
        <SimpleAdSlots position="top" />
        <RemoveDuplicatesClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Any</span><span className="j2p-stat-lbl">Text List</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Case-Sensitive</span><span className="j2p-stat-lbl">Option</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Sort</span><span className="j2p-stat-lbl">Output</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
        <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About remove-duplicates">
          <div className="j2p-seo-content">
            <h2 id="about">Remove Duplicate Lines — Remove Duplicate Text Lines Free Online</h2>
            <p>Paste any text and instantly remove all duplicate lines. Case-sensitive option, sort output and trim whitespace. Perfect for cleaning keyword and email lists.</p>
            <h3 id="usecases">When to Use remove-duplicates</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📋', title: 'List Cleaning', description: 'Remove duplicate items from keyword, email or URL lists instantly.' },
                { icon: '🔍', title: 'SEO Keywords', description: 'Deduplicate keyword lists from multiple research sources.' },
                { icon: '📧', title: 'Email Lists', description: 'Remove duplicates from combined mailing list exports.' },
                { icon: '💻', title: 'Code Review', description: 'Remove duplicate entries from config files and import lists.' },
                { icon: '📊', title: 'Data Processing', description: 'Clean duplicate values in exported data before analysis.' },
                { icon: '🔗', title: 'URL Lists', description: 'Remove duplicate URLs from scraped link lists for crawling.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks steps={[{ number: '1', title: 'Paste Text', description: 'Paste your text with duplicate lines into the input box.' }, { number: '2', title: 'Set Options', description: 'Choose case sensitivity, trim, sort, and empty line options.' }, { number: '3', title: 'Copy Result', description: 'Click Remove Duplicates and copy your clean output.' }]} />
        <WhyChoose title="Why Use QuickToolify Duplicate Remover?" features={[{ title: 'Instant Results', description: 'Removes duplicates in milliseconds, no matter how large the file.' }, { title: 'Smart Options', description: 'Case-sensitive mode, trim whitespace, and A-Z sorting built in.' }, { title: 'Duplicate Count', description: 'See exactly how many duplicate lines were removed.' }, { title: '100% Private', description: 'All processing in your browser. Text never uploaded to server.' }, { title: 'No Limits', description: 'Process any size of text   â€“   lists, CSVs, logs, any file.' }, { title: 'Free Forever', description: 'No signup, no account, no payment. Always free.' }]} />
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
