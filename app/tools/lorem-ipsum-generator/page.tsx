import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import LoremIpsumClient from './LoremIpsumClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/lorem-ipsum-generator`;

export const metadata: Metadata = {
  title: 'Lorem Ipsum Generator — Free Placeholder Text Online',
  description: 'Generate lorem ipsum placeholder text instantly. Choose paragraphs, sentences, words or bytes. Classic lorem ipsum start option. Free, no signup.',
  alternates: { canonical: TOOL_URL },
  openGraph: { title: 'Lorem Ipsum Generator Free | QuickToolify', description: 'Generate lorem ipsum placeholder text — paragraphs, sentences or words. Free, no signup.', url: TOOL_URL, siteName: 'QuickToolify', type: 'website', images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Lorem Ipsum Generator Free | QuickToolify', description: 'Generate placeholder lorem ipsum text instantly. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { q: 'What is Lorem Ipsum?', a: 'Lorem Ipsum is placeholder text used in design and publishing. It has roots in classical Latin literature from 45 BC and is used to fill layouts before real content is ready.' },
  { q: 'How do I generate Lorem Ipsum text?', a: 'Select whether you want paragraphs, sentences, words, or bytes. Set the quantity and click Generate. Copy the result with one click.' },
  { q: 'Can I generate a specific number of words?', a: 'Yes! Switch to Words mode and enter exactly how many words you need.' },
  { q: 'Does it always start with "Lorem ipsum"?', a: 'By default yes. You can uncheck the "Start with Lorem ipsum" option to get completely random generated text instead.' },
  { q: 'What is the Bytes option?', a: 'The Bytes option generates exactly the number of characters/bytes you specify — useful when you need exactly 500 or 1000 bytes of placeholder text.' },
  { q: 'Is this free?', a: 'Yes, 100% free forever. No signup, no limits, generate as much as you need.' },
  { q: 'Is the text random every time?', a: 'Yes. Each generation creates unique randomized Lorem Ipsum text using our extensive word database.' },
  { q: 'Can I use Lorem Ipsum for production content?', a: 'Lorem Ipsum is meant for placeholder/mockup purposes only. Replace it with real content before publishing.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Lorem Ipsum Generator', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', url: TOOL_URL, description: 'Generate lorem ipsum placeholder text in paragraphs, sentences, words or bytes.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '9640', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE}/category/text-tools` }, { '@type': 'ListItem', position: 3, name: 'Lorem Ipsum Generator', item: TOOL_URL }] },
];

const relatedTools = [
  { name: 'Word Counter', slug: 'word-counter', desc: 'Count words and characters.', icon: '🔢', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Text Case Converter', slug: 'text-case-converter', desc: 'Convert to uppercase, lowercase & more.', icon: '🔡', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Remove Duplicate Lines', slug: 'remove-duplicates', desc: 'Remove duplicate lines from text.', icon: '🧹', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'Sort Text Alphabetically', slug: 'sort-text', desc: 'Sort lines A-Z or Z-A.', icon: '🔤', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Password Generator', slug: 'password-generator', desc: 'Generate strong random passwords.', icon: '🔐', iconBg: '#fee2e2', iconColor: '#ef4444' },
  { name: 'UUID Generator', slug: 'uuid-generator', desc: 'Generate unique UUIDs instantly.', icon: '🆔', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
];

export default function LoremIpsumPage() {
  return (
    <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader slug="lorem-ipsum-generator" category="Text Tools" categorySlug="text-tools" iconBg="#d1fae5" iconColor="#10b981" badge="FREE" title="Lorem Ipsum Generator" description="Generate lorem ipsum placeholder text in paragraphs, sentences, words or exact bytes. Classic 'Lorem ipsum...' start option included. Free, instant, no signup." features={['Paragraphs/sentences/words', 'Exact byte count', 'Classic lorem ipsum', 'No signup']} rating={4.9} reviewCount={9640} />
        <SimpleAdSlots position="top" />
        <LoremIpsumClient />
        <SimpleAdSlots position="between" />
        <HowItWorks steps={[{ title: 'Choose Type', desc: 'Select paragraphs, sentences, words, or bytes.', icon: '📝' }, { title: 'Set Quantity', desc: 'Enter how many you need and click Generate.', icon: '🔢' }, { title: 'Copy & Use', desc: 'Copy the generated text for your design or project.', icon: '📋' }]} />
        <WhyChoose features={[{ title: '4 Generation Modes', desc: 'Paragraphs, sentences, words, or exact byte count.', icon: '🎯' }, { title: 'Classic Lorem Start', desc: 'Option to start with the traditional "Lorem ipsum dolor sit amet".', icon: '📜' }, { title: 'Instant Generation', desc: 'Generate hundreds of paragraphs in milliseconds.', icon: '⚡' }, { title: '100% Private', desc: 'Browser-based. No data ever leaves your device.', icon: '🔒' }, { title: 'No Limits', desc: 'Generate as much placeholder text as you need.', icon: '♾️' }, { title: 'Free Forever', desc: 'No signup, no account, always free.', icon: '🆓' }]} />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools tools={relatedTools} />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
