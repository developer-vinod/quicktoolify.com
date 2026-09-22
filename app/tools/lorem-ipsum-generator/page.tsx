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
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/lorem-ipsum-generator`;

export const metadata: Metadata = {
  title: 'Lorem Ipsum Generator - Free Placeholder Text Online | QuickToolify',
  description: 'âœ… Lorem Ipsum Generator Free Online: Generate lorem ipsum placeholder text instantly. Choose paragraphs, sentences, words or bytes. Classic lorem ipsum start option. Free, no signup, 100% free.',
  keywords: [
    'lorem ipsum generator',
    'placeholder text generator',
    'free lorem ipsum',
    'dummy text generator',
    'quicktoolify lorem ipsum'
  ].join(', '),
  alternates: { canonical: TOOL_URL },
  openGraph: { title: 'Lorem Ipsum Generator Free | QuickToolify', description: 'âœ… Generate lorem ipsum placeholder text   â€“   paragraphs, sentences or words. Free, no signup.', url: TOOL_URL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=Lorem%20Ipsum%20Generator&category=Text%20Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F', width: 1200, height: 630, alt: 'Lorem Ipsum Generator â€” Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'Lorem Ipsum Generator Free | QuickToolify', description: 'âœ… Generate placeholder lorem ipsum text instantly. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'What is Lorem Ipsum?', answer: 'Lorem Ipsum is placeholder text used in design and publishing. It has roots in classical Latin literature from 45 BC and is used to fill layouts before real content is ready.' },
  { question: 'How do I generate Lorem Ipsum text?', answer: 'Select whether you want paragraphs, sentences, words, or bytes. Set the quantity and click Generate. Copy the result with one click.' },
  { question: 'Can I generate a specific number of words?', answer: 'Yes! Switch to Words mode and enter exactly how many words you need.' },
  { question: 'Does it always start with "Lorem ipsum"?', answer: 'By default yes. You can uncheck the "Start with Lorem ipsum" option to get completely random generated text instead.' },
  { question: 'What is the Bytes option?', answer: 'The Bytes option generates exactly the number of characters/bytes you specify   â€“   useful when you need exactly 500 or 1000 bytes of placeholder text.' },
  { question: 'Is this free?', answer: 'Yes, 100% free forever. No signup, no limits, generate as much as you need.' },
  { question: 'Is the text random every time?', answer: 'Yes. Each generation creates unique randomized Lorem Ipsum text using our extensive word database.' },
  { question: 'Can I use Lorem Ipsum for production content?', answer: 'Lorem Ipsum is meant for placeholder/mockup purposes only. Replace it with real content before publishing.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Lorem Ipsum Generator', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', url: TOOL_URL, description: 'Generate lorem ipsum placeholder text in paragraphs, sentences, words or bytes.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '9640', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE}/category/text-tools` }, { '@type': 'ListItem', position: 3, name: 'Lorem Ipsum Generator', item: TOOL_URL }] },
];

const relatedTools = [
  { name: 'Word Counter', slug: 'word-counter', description: 'Count words and characters.', icon: 'ðŸ”¢', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Text Case Converter', slug: 'text-case-converter', description: 'Convert to uppercase, lowercase & more.', icon: 'ðŸ”¡', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Remove Duplicate Lines', slug: 'remove-duplicates', description: 'Remove duplicate lines from text.', icon: 'ðŸ§¹', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'Sort Text Alphabetically', slug: 'sort-text', description: 'Sort lines A-Z or Z-A.', icon: 'ðŸ”¤', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Password Generator', slug: 'password-generator', description: 'Generate strong random passwords.', icon: 'ðŸ”', iconBg: '#fee2e2', iconColor: '#ef4444' },
  { name: 'UUID Generator', slug: 'uuid-generator', description: 'Generate unique UUIDs instantly.', icon: 'ðŸ†”', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
];


const _howToSchema_lorem_ipsum_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Lorem Ipsum Generator Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Lorem Ipsum Generator. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/lorem-ipsum-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Lorem Ipsum Generator requires.", url: 'https://www.quicktoolify.com/tools/lorem-ipsum-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/lorem-ipsum-generator' }
  ],
};

export default function LoremIpsumPage() {
  return (
    <>>
      <GlobalAds />
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader slug="lorem-ipsum-generator" category="Text Tools" categorySlug="text-tools" iconBg="#d1fae5" iconColor="#10b981" title="Lorem Ipsum Generator" subtitle="Generate Placeholder Text Instantly   â€“   Free Online" description="Generate lorem ipsum placeholder text in paragraphs, sentences, words or exact bytes. Classic 'Lorem ipsum...' start option included. Free, instant, no signup." rating={4.9} reviews="9.6K+ Reviews" />
        <SimpleAdSlots position="top" />
        <LoremIpsumClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Words/Sentences/Paras</span><span className="j2p-stat-lbl">Words/Sentences/Paras</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Customizable</span><span className="j2p-stat-lbl">Amount</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">HTML</span><span className="j2p-stat-lbl">Support</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
        <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About lorem-ipsum-generator">
          <div className="j2p-seo-content">
            <h2 id="about">Lorem Ipsum Generator — Generate Placeholder Text Free Online</h2>
            <p>Generate lorem ipsum placeholder text in words, sentences or paragraphs. Customize the amount and optionally wrap in HTML paragraph tags for use in code.</p>
            <h3 id="usecases">When to Use lorem-ipsum-generator</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎨', title: 'UI Design', description: 'Fill wireframes and mockups with realistic placeholder text.' },
                { icon: '🌐', title: 'Web Dev', description: 'Use lorem ipsum in templates before real content is available.' },
                { icon: '📱', title: 'Prototypes', description: 'Add placeholder text to app screens during design and development.' },
                { icon: '🖨️', title: 'Print Design', description: 'Fill brochure layouts with dummy text for client review.' },
                { icon: '📧', title: 'Email Templates', description: 'Test email formatting with placeholder paragraphs.' },
                { icon: '🧪', title: 'Testing', description: 'Populate text fields in automated tests with realistic content.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks steps={[{ number: '1', title: 'Choose Type', description: 'Select paragraphs, sentences, words, or bytes.' }, { number: '2', title: 'Set Quantity', description: 'Enter how many you need and click Generate.' }, { number: '3', title: 'Copy & Use', description: 'Copy the generated text for your design or project.' }]} />
        <WhyChoose title="Why Use QuickToolify Lorem Ipsum Generator?" features={[{ title: '4 Generation Modes', description: 'Paragraphs, sentences, words, or exact byte count.' }, { title: 'Classic Lorem Start', description: 'Option to start with the traditional "Lorem ipsum dolor sit amet".' }, { title: 'Instant Generation', description: 'Generate hundreds of paragraphs in milliseconds.' }, { title: '100% Private', description: 'Browser-based. No data ever leaves your device.' }, { title: 'No Limits', description: 'Generate as much placeholder text as you need.' }, { title: 'Free Forever', description: 'No signup, no account, always free.' }]} />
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
