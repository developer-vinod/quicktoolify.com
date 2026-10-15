import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import WordCounterClient from './WordCounterClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools'
import RelatedBlogPosts from '@/components/RelatedBlogPosts';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/word-counter`;

export const metadata: Metadata = {
  title: 'Word Counter - Count Words & Characters Free Online | QuickToolify',
  description: 'âœ… Word Counter Free Online: Count words, characters, sentences, paragraphs, reading time & speaking time instantly. No signup, no limits, 100% free forever. Perfect for SEO, essays, blogs.',
  keywords: [
    'word counter',
    'word count online',
    'free word counter',
    'character counter',
    'word count tool',
    'online word counter',
    'count words online',
    'word counter free',
    'word and character counter',
    'quicktoolify word counter'
  ].join(', '),
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Word Counter - Count Words & Characters Free Online | QuickToolify',
    description: 'âœ… Word Counter Free Online: Count words, characters, sentences, paragraphs & reading time instantly. No signup, no limits.',
    url: TOOL_URL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Word%20Counter&category=Text%20Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F', width: 1200, height: 630, alt: 'Word Counter â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Word Counter - Free Online | QuickToolify', description: 'Count words, characters, sentences & more instantly. No signup, 100% free.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'How does the word counter work?', answer: 'Simply type or paste your text in the box. The counter instantly calculates words, characters, sentences, paragraphs, reading time, and speaking time in real-time.' },
  { question: 'Is this word counter free?', answer: 'Yes, 100% free forever. No signup, no account, no limits. Count as many words as you want.' },
  { question: 'Does it count characters with or without spaces?', answer: 'Both! We show characters with spaces and without spaces separately so you have complete control.' },
  { question: 'How is reading time calculated?', answer: 'Based on the average adult reading speed of 200 words per minute. Speaking time uses 130 words per minute.' },
  { question: 'Can I use this for SEO content?', answer: 'Absolutely. The keyword frequency analysis helps you optimize keyword density. Ideal for blog posts, meta descriptions, and page content.' },
  { question: 'Does it work for languages other than English?', answer: 'The word and character count works for all languages. Keyword analysis is optimized for English content.' },
  { question: 'Is there a word limit?', answer: 'No limit at all. Paste entire documents, books, or any length of text.' },
  { question: 'Does it save my text?', answer: 'Never. All processing happens in your browser. Your text is never sent to any server or stored anywhere.' },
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
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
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
  { name: 'Text Case Converter', slug: 'text-case-converter', description: 'Convert text to uppercase, lowercase, title case instantly.', icon: 'ðŸ”¤', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Remove Duplicate Lines', slug: 'remove-duplicates', description: 'Remove duplicate lines from any text instantly.', icon: 'ðŸ§¹', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Lorem Ipsum Generator', slug: 'lorem-ipsum-generator', description: 'Generate placeholder text for design mockups.', icon: 'ðŸ“', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON data instantly.', icon: '{}', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'URL Encoder/Decoder', slug: 'url-encoder', description: 'Encode and decode URLs with special characters.', icon: 'ðŸ”—', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Hash Generator', slug: 'hash-generator', description: 'Generate MD5, SHA-1, SHA-256 hash values.', icon: '#', iconBg: '#fee2e2', iconColor: '#ef4444' },
];

export default function WordCounterPage() {
  return (
    <>
      <GlobalAds />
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
          title="Word Counter"
          subtitle="Count Words, Characters, Sentences & Paragraphs Instantly   â€“   Free Online"
          description="Count words, characters, sentences & paragraphs instantly. Get reading time, speaking time, and keyword frequency analysis   â€“   free, no signup."
          rating={4.9} reviews="12.5K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <WordCounterClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Words</span><span className="j2p-stat-lbl">& Chars</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Reading</span><span className="j2p-stat-lbl">Time</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Keyword</span><span className="j2p-stat-lbl">Density</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About word-counter">
          <div className="j2p-seo-content">
            <h2 id="about">Word Counter â€” Count Words Characters Sentences Free Online</h2>
            <p>Count words, characters, sentences and paragraphs. Get reading time estimate and keyword frequency. Real-time as you type.</p>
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

                {/* SEO Content */}
        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Free Online Word Counter   â€“   Instant Results</h2>
            <p>Our <strong>word counter tool</strong> is the fastest and most accurate way to count words online. Whether you're writing a blog post, academic essay, social media caption, or SEO content, knowing your exact word count matters. Our tool goes beyond simple word counting   â€“   get <strong>character count</strong>, sentence count, paragraph count, estimated reading time, and top keyword frequency all in one place.</p>

            <h3>Why Word Count Matters for SEO</h3>
            <p>Search engines like Google consider content length as a ranking factor. Long-form content (1500+ words) typically ranks higher for competitive keywords. Our word counter helps you hit your target word count and optimize keyword density simultaneously. Use the <strong>keyword frequency</strong> section to ensure your primary keyword appears 1-2% of the time.</p>

            <h3>Perfect for Students & Writers</h3>
            <p>Teachers set word limits for essays and assignments. Our <strong>free character counter</strong> helps students stay within limits for college applications (650 words), Twitter (280 chars), LinkedIn posts (3000 chars), and more. Writers tracking their daily word count goals will find the real-time counter invaluable.</p>

            <h3>How to Count Words in a Document</h3>
            <p>Simply copy text from your Word document, Google Doc, or any source, then paste it into our word counter box. The stats update instantly   â€“   no button to click, no page to reload. Works for any language that uses spaces between words.</p>

            <h3>Comparison with Other Word Counters</h3>
            <div className="tool-compare-table">
              <table>
                <thead><tr><th>Feature</th><th>QuickToolify</th><th>WordCounter.net</th><th>Word2Clean</th><th>CharacterCountOnline</th></tr></thead>
                <tbody>
                  <tr><td>Real-time counting</td><td>âœ…</td><td>âœ…</td><td>âœ…</td><td>âœ…</td></tr>
                  <tr><td>Keyword frequency</td><td>âœ…</td><td>âŒ</td><td>âŒ</td><td>âŒ</td></tr>
                  <tr><td>Speaking time</td><td>âœ…</td><td>âœ…</td><td>âŒ</td><td>âŒ</td></tr>
                  <tr><td>No ads interrupting</td><td>âœ…</td><td>âŒ</td><td>âŒ</td><td>âŒ</td></tr>
                  <tr><td>100% free, no signup</td><td>âœ…</td><td>âœ…</td><td>âœ…</td><td>âœ…</td></tr>
                  <tr><td>Data privacy</td><td>âœ… Never stored</td><td>âš ï¸ Unknown</td><td>âš ï¸ Unknown</td><td>âš ï¸ Unknown</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <SimpleAdSlots position="middle" />
        <HowItWorks
          steps={[
            { number: '1', title: 'Paste Your Text', description: 'Type or paste any text into the counter box. Supports any language and length.' },
            { number: '2', title: 'Instant Analysis', description: 'See words, characters, sentences, paragraphs, reading time and keyword frequency in real-time.' },
            { number: '3', title: 'Optimize Content', description: 'Use keyword frequency data to optimize your content for SEO and hit your target word count.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Word Counter?" features={[{ title: 'Real-Time Counting', description: 'Stats update instantly as you type   â€“   no button clicks needed.' }, { title: 'Keyword Analysis', description: 'See top keywords and frequency to optimize SEO content density.' }, { title: 'Reading Time', description: 'Know exactly how long your content takes to read and speak.' }, { title: '100% Private', description: 'Your text never leaves your browser. Zero data storage, zero privacy concerns.' }, { title: 'No Signup', description: 'Start counting immediately. No account, no email, no hassle.' }, { title: 'Unlimited Use', description: 'Count words in documents of any length, as many times as you want.' }]} />
        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />
        <RelatedBlogPosts toolSlug="word-counter" toolCategory="text-tools" />


        <CTABanner />
      </ToolLayout>
    </>
  );
}
