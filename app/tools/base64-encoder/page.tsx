import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import Base64Client from './Base64Client';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/base64-encoder`;

export const metadata: Metadata = {
  title: 'Base64 Encoder Decoder - Encode & Decode Online Free | QuickToolify',
  description: 'âœ… Base64 Encoder Decoder Free Online: Encode text to Base64 or decode Base64 strings instantly. Free online Base64 encoder decoder. No signup, secure, works in browser. Instant results, 100% free.',
  keywords: [
    'base64 encoder',
    'base64 decoder',
    'base64 encode',
    'base64 decode',
    'quicktoolify base64'
  ].join(', '),
  alternates: { canonical: TOOL_URL },
  openGraph: { title: 'Base64 Encoder Decoder - Free Online | QuickToolify', description: 'âœ… Encode and decode Base64 strings instantly. Free, secure, no signup.', url: TOOL_URL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=Base64%20Encoder%20Decoder&category=Converter%20Tools&color=%2306b6d4&emoji=%F0%9F%94%84', width: 1200, height: 630, alt: 'Base64 Encoder Decoder â€” Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'Base64 Encoder Decoder - Free Online | QuickToolify', description: 'âœ… Encode/decode Base64 instantly. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'What is Base64 encoding?', answer: 'Base64 is an encoding scheme that converts binary data to ASCII text. It represents binary data using 64 printable characters (A-Z, a-z, 0-9, +, /), making it safe for transmission in text-based protocols.' },
  { question: 'When should I use Base64 encoding?', answer: 'Use Base64 when embedding binary data (images, files) in text formats like JSON, XML, HTML, or email. Also used in HTTP Basic Authentication and JWT tokens.' },
  { question: 'Does Base64 encrypt my data?', answer: 'No. Base64 is encoding, not encryption. It is easily decoded. Do not use it to protect sensitive data   â€“   use proper encryption for security.' },
  { question: 'How much larger is Base64 output?', answer: 'Base64 encoded output is approximately 33% larger than the original data. Every 3 bytes of input becomes 4 Base64 characters.' },
  { question: 'Can I decode any Base64 string?', answer: 'Yes, as long as it is valid Base64 encoding. Invalid characters will show an error message.' },
  { question: 'Does it support Unicode/emoji?', answer: 'Yes, our tool properly handles UTF-8 text including Unicode characters and emojis.' },
  { question: 'Is my data sent to a server?', answer: 'No. All encoding and decoding happens entirely in your browser using built-in browser APIs. Nothing is ever sent to our servers.' },
  { question: 'Is this free?', answer: 'Yes, 100% free forever. No signup required.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Base64 Encoder Decoder', applicationCategory: 'DeveloperApplication', operatingSystem: 'Web', url: TOOL_URL, description: 'Encode text to Base64 or decode Base64 strings instantly online.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '11280', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Converter Tools', item: `${SITE}/category/converter-tools` }, { '@type': 'ListItem', position: 3, name: 'Base64 Encoder Decoder', item: TOOL_URL }] },
];

const relatedTools = [
  { name: 'URL Encoder/Decoder', slug: 'url-encoder', description: 'Encode and decode URL strings.', icon: 'ðŸ”—', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Binary to Text', slug: 'binary-to-text', description: 'Convert binary code to text and vice versa.', icon: '01', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Hash Generator', slug: 'hash-generator', description: 'Generate MD5, SHA-256 hashes.', icon: '#', iconBg: '#fee2e2', iconColor: '#ef4444' },
  { name: 'JWT Decoder', slug: 'jwt-decoder', description: 'Decode JWT tokens securely.', icon: 'ðŸ”‘', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON data.', icon: '{}', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Password Generator', slug: 'password-generator', description: 'Generate strong secure passwords.', icon: 'ðŸ”', iconBg: '#d1fae5', iconColor: '#10b981' },
];


const _howToSchema_base64_encoder = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Base64 Encoder Decoder Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Base64 Encoder Decoder. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/base64-encoder' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Base64 Encoder Decoder requires.", url: 'https://www.quicktoolify.com/tools/base64-encoder' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/base64-encoder' }
  ],
};

export default function Base64Page() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="converter-tools">
        <ToolHeader slug="base64-encoder" category="Converter Tools" categorySlug="converter-tools" iconBg="#e0e7ff" iconColor="#4f46e5" title="Base64 Encoder / Decoder" subtitle="Encode & Decode Base64 Strings Instantly   â€“   Free Online" description="Encode text to Base64 or decode Base64 strings back to plain text. Supports UTF-8, Unicode, and emoji. Secure browser-based processing. Free, instant, no signup." rating={4.8} reviews="11.3K+ Reviews" />
        <SimpleAdSlots position="top" />
        <Base64Client />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Encode</span><span className="j2p-stat-lbl">&amp; Decode</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Text</span><span className="j2p-stat-lbl">&amp; Files</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Result</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Base64 Encoder">
          <div className="j2p-seo-content">
            <h2 id="about">Base64 Encoder &amp; Decoder â€” Encode Text and Files Free Online</h2>
            <p>Encode text or files to Base64 and decode Base64 strings back to readable text instantly. Essential for embedding images in CSS/HTML, working with APIs and data transmission.</p>
            <h3 id="usecases">Common Use Cases for Base64 Encoder</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'ðŸŒ', title: 'API Development', description: 'Encode credentials and binary data for HTTP Basic Auth and API payloads.' },
                { icon: 'ðŸ–¼ï¸', title: 'CSS Images', description: 'Convert small images to Base64 for inline embedding in CSS and HTML.' },
                { icon: 'ðŸ“§', title: 'Email Attachments', description: 'Understand MIME Base64 encoding used for email attachments.' },
                { icon: 'ðŸ”', title: 'Authentication', description: 'Decode JWT tokens and OAuth credentials encoded in Base64 format.' },
                { icon: 'ðŸ› ï¸', title: 'Web Development', description: 'Embed fonts, icons and small images directly in stylesheets without extra HTTP requests.' },
                { icon: 'ðŸ”', title: 'Debugging', description: 'Decode Base64 encoded API responses to inspect the actual data content.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks steps={[{ number: '1', title: 'Select Mode', description: 'Choose Encode (textâ†’Base64) or Decode (Base64â†’text).' }, { number: '2', title: 'Enter Input', description: 'Type or paste your text or Base64 string.' }, { number: '3', title: 'Copy Result', description: 'Click Encode/Decode and copy the output.' }]} />
        <WhyChoose title="Why Use QuickToolify Base64 Tool?" features={[{ title: 'Encode & Decode', description: 'Both encoding and decoding in one tool with easy mode switching.' }, { title: 'Unicode Support', description: 'Handles UTF-8, emojis, and international characters correctly.' }, { title: 'Error Detection', description: 'Clear error messages for invalid Base64 input.' }, { title: '100% Private', description: 'All processing in your browser. Zero data sent to server.' }, { title: 'Swap Feature', description: 'One-click swap to reverse encode/decode direction.' }, { title: 'Free Forever', description: 'No signup, no account, always free.' }]} />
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
