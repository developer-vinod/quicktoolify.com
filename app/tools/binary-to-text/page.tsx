import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import BinaryToTextClient from './BinaryToTextClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/binary-to-text`;

export const metadata: Metadata = {
  title: 'Binary to Text Converter - Decode Binary Code Free Online | QuickToolify',
  description: 'âœ… Binary to Text Converter Free Online: Convert binary code to text or text to binary instantly. Free online binary translator. Enter 0s and 1s to decode. No signup, instant results, 100% free.',
  keywords: [
    'binary to text',
    'text to binary',
    'binary converter',
    'binary translator',
    'quicktoolify binary'
  ].join(', '),
  alternates: { canonical: TOOL_URL },
  openGraph: { title: 'Binary to Text Converter - Free Online | QuickToolify', description: 'âœ… Convert binary to text or text to binary instantly. Free, no signup.', url: TOOL_URL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=Binary%20to%20Text%20Converter&category=Converter%20Tools&color=%2306b6d4&emoji=%F0%9F%94%84', width: 1200, height: 630, alt: 'Binary to Text Converter â€” Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'Binary to Text Converter - Free Online | QuickToolify', description: 'âœ… Convert binary code to text instantly. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'How do I convert binary to text?', answer: 'Enter your binary code (8-bit groups separated by spaces, e.g. "01001000 01100101 01101100 01101100 01101111") and click Convert. The tool decodes each 8-bit group to its ASCII character.' },
  { question: 'What format should binary input be in?', answer: 'Each character should be represented as 8 binary digits (bits). Groups should be separated by spaces. Example: 01001000 = H, 01100101 = e.' },
  { question: 'Can I convert text to binary?', answer: 'Yes! Switch to Textâ†’Binary mode and enter any text. The tool converts each character to its 8-bit binary representation.' },
  { question: 'Why does binary use 8 bits per character?', answer: 'Standard ASCII encoding uses 7 bits (128 characters) but is stored in 8-bit bytes. Our tool uses 8-bit representation for standard ASCII characters.' },
  { question: 'What if my binary has errors?', answer: 'The tool validates input and shows exactly which group has an error, making debugging easy.' },
  { question: 'Can it handle Unicode characters?', answer: 'This tool handles standard ASCII (0-127). For Unicode characters, the output may vary.' },
  { question: 'Is this free?', answer: 'Yes, 100% free forever. No signup required.' },
  { question: 'Is my data private?', answer: 'Yes. All conversion happens in your browser. Nothing is ever sent to any server.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Binary to Text Converter', applicationCategory: 'DeveloperApplication', operatingSystem: 'Web', url: TOOL_URL, description: 'Convert binary code to text or text to binary online. Free tool.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', reviewCount: '7340', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Converter Tools', item: `${SITE}/category/converter-tools` }, { '@type': 'ListItem', position: 3, name: 'Binary to Text Converter', item: TOOL_URL }] },
];

const relatedTools = [
  { name: 'Base64 Encoder/Decoder', slug: 'base64-encoder', description: 'Encode and decode Base64 strings.', icon: '64', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'URL Encoder/Decoder', slug: 'url-encoder', description: 'Encode and decode URL strings.', icon: 'ðŸ”—', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Hash Generator', slug: 'hash-generator', description: 'Generate MD5, SHA-256 hashes.', icon: '#', iconBg: '#fee2e2', iconColor: '#ef4444' },
  { name: 'JWT Decoder', slug: 'jwt-decoder', description: 'Decode JWT tokens securely.', icon: 'ðŸ”‘', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON data.', icon: '{}', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'UUID Generator', slug: 'uuid-generator', description: 'Generate unique UUIDs.', icon: 'ðŸ†”', iconBg: '#d1fae5', iconColor: '#10b981' },
];


const _howToSchema_binary_to_text = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Binary to Text Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Binary to Text Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/binary-to-text' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Binary to Text Converter requires.", url: 'https://www.quicktoolify.com/tools/binary-to-text' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/binary-to-text' }
  ],
};

export default function BinaryToTextPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="converter-tools">
        <ToolHeader slug="binary-to-text" category="Converter Tools" categorySlug="converter-tools" iconBg="#e0e7ff" iconColor="#4f46e5" title="Binary to Text Converter" subtitle="Convert Binary Code to Text or Text to Binary   â€“   Free Online" description="Convert binary code (0s and 1s) to readable text or convert text to binary. 8-bit ASCII encoding. Instant error detection. Free, no signup." rating={4.7} reviews="7.3K+ Reviews" />
        <SimpleAdSlots position="top" />
        <BinaryToTextClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Binaryâ†”Text</span><span className="j2p-stat-lbl">Conversion</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">8-bit</span><span className="j2p-stat-lbl">Groups</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Binary to Text Converter">
          <div className="j2p-seo-content">
            <h2 id="about">Binary to Text Converter â€” Convert Binary Code to Text Free Online</h2>
            <p>Convert binary code (0s and 1s) to readable text and vice versa instantly. Supports standard 8-bit ASCII binary encoding used in computer science and networking.</p>
            <h3 id="usecases">Common Use Cases for Binary to Text Converter</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'ðŸŽ“', title: 'CS Education', description: 'Learn binary encoding as part of computer science fundamentals and coursework.' },
                { icon: 'ðŸ’»', title: 'Programming', description: 'Understand how text characters are stored as binary in memory and files.' },
                { icon: 'ðŸ”', title: 'Cryptography', description: 'Decode binary-encoded messages in cybersecurity challenges and CTF competitions.' },
                { icon: 'ðŸ“¡', title: 'Networking', description: 'Understand binary data representation in network protocols and packet analysis.' },
                { icon: 'ðŸ§ª', title: 'Debugging', description: 'Inspect binary data representations when debugging low-level programming issues.' },
                { icon: 'ðŸŽ®', title: 'Puzzle Games', description: 'Solve binary encoded messages in escape rooms and puzzle games.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks steps={[{ number: '1', title: 'Choose Direction', description: 'Select Binaryâ†’Text or Textâ†’Binary conversion mode.' }, { number: '2', title: 'Enter Input', description: 'Paste binary code (space-separated 8-bit groups) or plain text.' }, { number: '3', title: 'Convert & Copy', description: 'Click Convert and copy your decoded or encoded result.' }]} />
        <WhyChoose title="Why Use QuickToolify Binary Converter?" features={[{ title: 'Bidirectional', description: 'Convert binary to text AND text to binary in one tool.' }, { title: 'Error Detection', description: 'Shows exactly which binary group is invalid with clear messages.' }, { title: 'Instant Results', description: 'Converts in milliseconds, no matter how much binary data.' }, { title: '100% Private', description: 'All conversion in your browser. Zero data sent to server.' }, { title: 'Educational', description: 'Perfect for students learning computer science fundamentals.' }, { title: 'Free Forever', description: 'No signup, no account, always free.' }]} />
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
