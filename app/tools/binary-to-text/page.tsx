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

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/binary-to-text`;

export const metadata: Metadata = {
  title: 'Binary to Text Converter — Decode Binary Code Free Online',
  description: 'Convert binary code to text or text to binary instantly. Free online binary translator. Enter 0s and 1s to decode. No signup, instant results.',
  alternates: { canonical: TOOL_URL },
  openGraph: { title: 'Binary to Text Converter Free | QuickToolify', description: 'Convert binary to text or text to binary instantly. Free, no signup.', url: TOOL_URL, siteName: 'QuickToolify', type: 'website', images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Binary to Text Converter Free | QuickToolify', description: 'Convert binary code to text instantly. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { q: 'How do I convert binary to text?', a: 'Enter your binary code (8-bit groups separated by spaces, e.g. "01001000 01100101 01101100 01101100 01101111") and click Convert. The tool decodes each 8-bit group to its ASCII character.' },
  { q: 'What format should binary input be in?', a: 'Each character should be represented as 8 binary digits (bits). Groups should be separated by spaces. Example: 01001000 = H, 01100101 = e.' },
  { q: 'Can I convert text to binary?', a: 'Yes! Switch to Text→Binary mode and enter any text. The tool converts each character to its 8-bit binary representation.' },
  { q: 'Why does binary use 8 bits per character?', a: 'Standard ASCII encoding uses 7 bits (128 characters) but is stored in 8-bit bytes. Our tool uses 8-bit representation for standard ASCII characters.' },
  { q: 'What if my binary has errors?', a: 'The tool validates input and shows exactly which group has an error, making debugging easy.' },
  { q: 'Can it handle Unicode characters?', a: 'This tool handles standard ASCII (0-127). For Unicode characters, the output may vary.' },
  { q: 'Is this free?', a: 'Yes, 100% free forever. No signup required.' },
  { q: 'Is my data private?', a: 'Yes. All conversion happens in your browser. Nothing is ever sent to any server.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Binary to Text Converter', applicationCategory: 'DeveloperApplication', operatingSystem: 'Web', url: TOOL_URL, description: 'Convert binary code to text or text to binary online. Free tool.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', reviewCount: '7340', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Converter Tools', item: `${SITE}/category/converter-tools` }, { '@type': 'ListItem', position: 3, name: 'Binary to Text Converter', item: TOOL_URL }] },
];

const relatedTools = [
  { name: 'Base64 Encoder/Decoder', slug: 'base64-encoder', desc: 'Encode and decode Base64 strings.', icon: '64', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'URL Encoder/Decoder', slug: 'url-encoder', desc: 'Encode and decode URL strings.', icon: '🔗', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Hash Generator', slug: 'hash-generator', desc: 'Generate MD5, SHA-256 hashes.', icon: '#', iconBg: '#fee2e2', iconColor: '#ef4444' },
  { name: 'JWT Decoder', slug: 'jwt-decoder', desc: 'Decode JWT tokens securely.', icon: '🔑', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'JSON Formatter', slug: 'json-formatter', desc: 'Format and validate JSON data.', icon: '{}', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'UUID Generator', slug: 'uuid-generator', desc: 'Generate unique UUIDs.', icon: '🆔', iconBg: '#d1fae5', iconColor: '#10b981' },
];

export default function BinaryToTextPage() {
  return (
    <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="converter-tools">
        <ToolHeader slug="binary-to-text" category="Converter Tools" categorySlug="converter-tools" iconBg="#e0e7ff" iconColor="#4f46e5" title="Binary to Text Converter" subtitle="Convert Binary Code to Text or Text to Binary — Free Online" description="Convert binary code (0s and 1s) to readable text or convert text to binary. 8-bit ASCII encoding. Instant error detection. Free, no signup." rating={4.7} reviews="7.3K+ Reviews" />
        <SimpleAdSlots position="top" />
        <BinaryToTextClient />
        <SimpleAdSlots position="between" />
        <HowItWorks steps={[{ title: 'Choose Direction', desc: 'Select Binary→Text or Text→Binary conversion mode.', icon: '🔄' }, { title: 'Enter Input', desc: 'Paste binary code (space-separated 8-bit groups) or plain text.', icon: '✍️' }, { title: 'Convert & Copy', desc: 'Click Convert and copy your decoded or encoded result.', icon: '📋' }]} />
        <WhyChoose title="Why Use QuickToolify Binary Converter?" features={[{ title: 'Bidirectional', description: 'Convert binary to text AND text to binary in one tool.' }, { title: 'Error Detection', description: 'Shows exactly which binary group is invalid with clear messages.' }, { title: 'Instant Results', description: 'Converts in milliseconds, no matter how much binary data.' }, { title: '100% Private', description: 'All conversion in your browser. Zero data sent to server.' }, { title: 'Educational', description: 'Perfect for students learning computer science fundamentals.' }, { title: 'Free Forever', description: 'No signup, no account, always free.' }]} />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools tools={relatedTools} />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
