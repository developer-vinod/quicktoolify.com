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

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/sort-text`;

export const metadata: Metadata = {
  title: 'Sort Text Alphabetically — A to Z Free Online Tool',
  description: 'Sort lines of text A to Z, Z to A, by length, reverse or shuffle. Free online text sorter with duplicate removal. No signup, instant results.',
  alternates: { canonical: TOOL_URL },
  openGraph: { title: 'Sort Text Alphabetically Free | QuickToolify', description: 'Sort lines A-Z, Z-A, by length, reverse or shuffle. Free, no signup.', url: TOOL_URL, siteName: 'QuickToolify', type: 'website', images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Sort Text Alphabetically Free | QuickToolify', description: 'Sort lines alphabetically in seconds. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { q: 'How do I sort text alphabetically?', a: 'Paste your text into the input box, select A→Z order, and click Sort. Each line will be sorted alphabetically instantly.' },
  { q: 'Can I sort Z to A (descending)?', a: 'Yes, select Z→A to sort in reverse alphabetical order.' },
  { q: 'Can I sort by line length?', a: 'Yes, the By Length option sorts shortest lines first.' },
  { q: 'What does shuffle do?', a: 'Shuffle randomizes the order of all lines — useful for randomizing lists, creating random questions sets, or picking random items.' },
  { q: 'Can I remove duplicates while sorting?', a: 'Yes, check Remove Duplicates to deduplicate your list at the same time as sorting.' },
  { q: 'Is the sort case-sensitive?', a: 'By default no. Enable Case Sensitive for exact matching where uppercase letters sort before lowercase.' },
  { q: 'Is there a line limit?', a: 'No limit. Sort thousands of lines instantly in your browser.' },
  { q: 'Is my data private?', a: 'Yes. Everything runs in your browser. No data is ever sent to any server.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Sort Text Alphabetically', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', url: TOOL_URL, description: 'Sort lines of text alphabetically A-Z, Z-A, by length, reverse, or shuffle.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '5180', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE}/category/text-tools` }, { '@type': 'ListItem', position: 3, name: 'Sort Text', item: TOOL_URL }] },
];

const relatedTools = [
  { name: 'Remove Duplicate Lines', slug: 'remove-duplicates', desc: 'Remove duplicate lines from text.', icon: '🧹', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Word Counter', slug: 'word-counter', desc: 'Count words, characters, sentences.', icon: '🔢', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Text Case Converter', slug: 'text-case-converter', desc: 'Convert to uppercase, lowercase & more.', icon: '🔡', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'Lorem Ipsum Generator', slug: 'lorem-ipsum-generator', desc: 'Generate placeholder text.', icon: '📝', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'JSON Formatter', slug: 'json-formatter', desc: 'Format and validate JSON data.', icon: '{}', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Random Number Generator', slug: 'random-number-generator', desc: 'Generate random numbers instantly.', icon: '🎲', iconBg: '#fee2e2', iconColor: '#ef4444' },
];

export default function SortTextPage() {
  return (
    <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader slug="sort-text" category="Text Tools" categorySlug="text-tools" iconBg="#d1fae5" iconColor="#10b981" badge="FREE" title="Sort Text Alphabetically" description="Sort lines A→Z, Z→A, by length, reverse, or shuffle randomly. Options for case sensitivity and duplicate removal. Free, instant, no signup." features={['5 sort modes', 'Remove duplicates', 'Case-sensitive option', 'No signup']} rating={4.8} reviewCount={5180} />
        <SimpleAdSlots position="top" />
        <SortTextClient />
        <SimpleAdSlots position="between" />
        <HowItWorks steps={[{ title: 'Paste Lines', desc: 'Enter or paste lines of text, one per line.', icon: '📋' }, { title: 'Choose Order', desc: 'Pick A→Z, Z→A, by length, reverse, or shuffle.', icon: '🔤' }, { title: 'Copy Output', desc: 'Click Sort and copy the sorted result.', icon: '✅' }]} />
        <WhyChoose features={[{ title: '5 Sort Modes', desc: 'A-Z, Z-A, by length, reverse order, and random shuffle.', icon: '🔄' }, { title: 'Deduplicate', desc: 'Remove duplicate lines while sorting in one step.', icon: '🧹' }, { title: 'Instant', desc: 'Sorts thousands of lines in milliseconds.', icon: '⚡' }, { title: '100% Private', desc: 'Browser-based. No data ever leaves your device.', icon: '🔒' }, { title: 'No Limits', desc: 'Sort any size list — no character limits.', icon: '♾️' }, { title: 'Free Forever', desc: 'No signup, no account, always free.', icon: '🆓' }]} />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools tools={relatedTools} />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
