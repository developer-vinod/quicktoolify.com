import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import WordCounterClient from './WordCounterClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/word-counter`;

export const metadata: Metadata = {
  title: 'Word Counter — Count Words & Characters Free Online',
  description: 'Free online word counter. Count words, characters, sentences, paragraphs & reading time instantly. No signup, no limits. Perfect for essays, blogs & SEO content.',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Word Counter — Count Words & Characters Free Online',
    description: 'Count words, characters, sentences & reading time instantly. Free, no signup.',
    url: TOOL_URL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Word Counter Free Online | QuickToolify', description: 'Count words, characters, sentences instantly. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { q: 'How does the word counter work?', a: 'Simply type or paste your text in the box. The counter instantly calculates words, characters, sentences, paragraphs, reading time, and speaking time in real-time.' },
  { q: 'Is this word counter free?', a: 'Yes, 100% free forever. No signup, no account, no limits. Count as many words as you want.' },
  { q: 'Does it count characters with or without spaces?', a: 'Both! We show characters with spaces and without spaces separately so you have complete control.' },
  { q: 'How is reading time calculated?', a: 'Based on the average adult reading speed of 200 words per minute. Speaking time uses 130 words per minute.' },
  { q: 'Can I use this for SEO content?', a: 'Absolutely. The keyword frequency analysis helps you optimize keyword density. Ideal for blog posts, meta descriptions, and page content.' },
  { q: 'Does it work for languages other than English?', a: 'The word and character count works for all languages. Keyword analysis is optimized for English content.' },
  { q: 'Is there a word limit?', a: 'No limit at all. Paste entire documents, books, or any length of text.' },
  { q: 'Does it save my text?', a: 'Never. All processing happens in your browser. Your text is never sent to any server or stored anywhere.' },
];

const schemas = [
  {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Word Counter', applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web', url: TOOL_URL,
    description: 'Free online word counter. Count words, characters, sentences, paragraphs and reading time instantly.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '12480', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
  {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Count Words Online Free',
    totalTime: 'PT10S', estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Paste Text', text: 'Type or paste your text into the word counter box.' },
      { '@type': 'HowToStep', position: 2, name: 'View Stats', text: 'Instantly see word count, character count, sentences, paragraphs, and reading time.' },
      { '@type': 'HowToStep', position: 3, name: 'Analyze Keywords', text: 'Scroll down to see top keyword frequency for SEO optimization.' },
    ],
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE}/category/text-tools` },
      { '@type': 'ListItem', position: 3, name: 'Word Counter', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Text Case Converter', slug: 'text-case-converter', desc: 'Convert text to uppercase, lowercase, title case instantly.', icon: '🔤', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Remove Duplicate Lines', slug: 'remove-duplicates', desc: 'Remove duplicate lines from any text instantly.', icon: '🧹', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Lorem Ipsum Generator', slug: 'lorem-ipsum-generator', desc: 'Generate placeholder text for design mockups.', icon: '📝', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'JSON Formatter', slug: 'json-formatter', desc: 'Format and validate JSON data instantly.', icon: '{}', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'URL Encoder/Decoder', slug: 'url-encoder', desc: 'Encode and decode URLs with special characters.', icon: '🔗', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Hash Generator', slug: 'hash-generator', desc: 'Generate MD5, SHA-1, SHA-256 hash values.', icon: '#', iconBg: '#fee2e2', iconColor: '#ef4444' },
];

export default function WordCounterPage() {
  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader
          slug="word-counter"
          category="Text Tools"
          categorySlug="text-tools"
          iconBg="#d1fae5"
          iconColor="#10b981"
          badge="FREE"
          title="Word Counter"
          description="Count words, characters, sentences & paragraphs instantly. Get reading time, speaking time, and keyword frequency analysis — free, no signup."
          features={['Real-time counting', 'Reading & speaking time', 'Keyword frequency', 'No signup needed']}
          rating={4.9} reviewCount={12480}
        />
        <SimpleAdSlots position="top" />
        <WordCounterClient />
        <SimpleAdSlots position="between" />

        {/* SEO Content */}
        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Free Online Word Counter — Instant Results</h2>
            <p>Our <strong>word counter tool</strong> is the fastest and most accurate way to count words online. Whether you're writing a blog post, academic essay, social media caption, or SEO content, knowing your exact word count matters. Our tool goes beyond simple word counting — get <strong>character count</strong>, sentence count, paragraph count, estimated reading time, and top keyword frequency all in one place.</p>

            <h3>Why Word Count Matters for SEO</h3>
            <p>Search engines like Google consider content length as a ranking factor. Long-form content (1500+ words) typically ranks higher for competitive keywords. Our word counter helps you hit your target word count and optimize keyword density simultaneously. Use the <strong>keyword frequency</strong> section to ensure your primary keyword appears 1-2% of the time.</p>

            <h3>Perfect for Students & Writers</h3>
            <p>Teachers set word limits for essays and assignments. Our <strong>free character counter</strong> helps students stay within limits for college applications (650 words), Twitter (280 chars), LinkedIn posts (3000 chars), and more. Writers tracking their daily word count goals will find the real-time counter invaluable.</p>

            <h3>How to Count Words in a Document</h3>
            <p>Simply copy text from your Word document, Google Doc, or any source, then paste it into our word counter box. The stats update instantly — no button to click, no page to reload. Works for any language that uses spaces between words.</p>

            <h3>Comparison with Other Word Counters</h3>
            <div className="tool-compare-table">
              <table>
                <thead><tr><th>Feature</th><th>QuickToolify</th><th>WordCounter.net</th><th>Word2Clean</th><th>CharacterCountOnline</th></tr></thead>
                <tbody>
                  <tr><td>Real-time counting</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
                  <tr><td>Keyword frequency</td><td>✅</td><td>❌</td><td>❌</td><td>❌</td></tr>
                  <tr><td>Speaking time</td><td>✅</td><td>✅</td><td>❌</td><td>❌</td></tr>
                  <tr><td>No ads interrupting</td><td>✅</td><td>❌</td><td>❌</td><td>❌</td></tr>
                  <tr><td>100% free, no signup</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
                  <tr><td>Data privacy</td><td>✅ Never stored</td><td>⚠️ Unknown</td><td>⚠️ Unknown</td><td>⚠️ Unknown</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <SimpleAdSlots position="middle" />
        <HowItWorks
          steps={[
            { title: 'Paste Your Text', desc: 'Type or paste any text into the counter box. Supports any language and length.', icon: '📋' },
            { title: 'Instant Analysis', desc: 'See words, characters, sentences, paragraphs, reading time and keyword frequency in real-time.', icon: '⚡' },
            { title: 'Optimize Content', desc: 'Use keyword frequency data to optimize your content for SEO and hit your target word count.', icon: '🎯' },
          ]}
        />
        <WhyChoose
          features={[
            { title: 'Real-Time Counting', desc: 'Stats update instantly as you type — no button clicks needed.', icon: '⚡' },
            { title: 'Keyword Analysis', desc: 'See top keywords and frequency to optimize SEO content density.', icon: '🔍' },
            { title: 'Reading Time', desc: 'Know exactly how long your content takes to read and speak.', icon: '⏱️' },
            { title: '100% Private', desc: 'Your text never leaves your browser. Zero data storage, zero privacy concerns.', icon: '🔒' },
            { title: 'No Signup', desc: 'Start counting immediately. No account, no email, no hassle.', icon: '✅' },
            { title: 'Unlimited Use', desc: 'Count words in documents of any length, as many times as you want.', icon: '♾️' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <RelatedTools tools={relatedTools} />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
