import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import PasswordGeneratorClient from './PasswordGeneratorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/password-generator`;

export const metadata: Metadata = {
  title: 'Password Generator   -   Strong Random Password Free Online',
  description: 'Generate strong random passwords instantly. Custom length 4-128 chars, uppercase, lowercase, numbers, symbols. Bulk generation. 100% secure, no signup.',
  alternates: { canonical: TOOL_URL },
  openGraph: { title: 'Strong Password Generator Free | QuickToolify', description: 'Generate strong random passwords up to 128 chars. Bulk generation. 100% secure, free.', url: TOOL_URL, siteName: 'QuickToolify', type: 'website', images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Password Generator Free | QuickToolify', description: 'Generate strong secure passwords instantly. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'How does the password generator work?', answer: 'It uses the browser\'s cryptographically secure crypto.getRandomValues() API to generate truly random passwords. You choose length and character types.' },
  { question: 'How long should my password be?', answer: 'For most accounts, 16+ characters is recommended. For high-security accounts (banking, email), use 20+ characters with all character types.' },
  { question: 'Is it safe to generate passwords online?', answer: 'Yes. Our tool uses your browser\'s built-in cryptographic random number generator. Passwords are generated locally and never sent to any server.' },
  { question: 'What is the "Exclude Ambiguous" option?', answer: 'This removes characters that look similar (0/O, l/1, I) making passwords easier to read and type manually.' },
  { question: 'Can I generate multiple passwords at once?', answer: 'Yes! Select up to 50 passwords at once and copy them all with one click.' },
  { question: 'What makes a strong password?', answer: 'Length (16+), mix of uppercase, lowercase, numbers, and symbols. Avoid dictionary words and personal information.' },
  { question: 'Do you store generated passwords?', answer: 'Never. Everything happens in your browser. No passwords are ever sent to or stored on our servers.' },
  { question: 'Is this free?', answer: 'Yes, 100% free forever. No signup, no limits.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Strong Password Generator', applicationCategory: 'SecurityApplication', operatingSystem: 'Web', url: TOOL_URL, description: 'Generate cryptographically secure random passwords with custom length and character options.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '18420', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Random Tools', item: `${SITE}/category/random-tools` }, { '@type': 'ListItem', position: 3, name: 'Password Generator', item: TOOL_URL }] },
];

const relatedTools = [
  { name: 'UUID Generator', slug: 'uuid-generator', description: 'Generate unique UUIDs instantly.', icon: '🆔', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Hash Generator', slug: 'hash-generator', description: 'Generate MD5, SHA-256 hashes.', icon: '#', iconBg: '#fee2e2', iconColor: '#ef4444' },
  { name: 'Random Number Generator', slug: 'random-number-generator', description: 'Generate random numbers in range.', icon: '🎲', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Base64 Encoder/Decoder', slug: 'base64-encoder', description: 'Encode and decode Base64 strings.', icon: '🔐', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'JWT Decoder', slug: 'jwt-decoder', description: 'Decode JWT tokens securely.', icon: '🔑', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'Word Counter', slug: 'word-counter', description: 'Count words and characters.', icon: '🔢', iconBg: '#dbeafe', iconColor: '#3b82f6' },
];

export default function PasswordGeneratorPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="random-tools">
        <ToolHeader slug="password-generator" category="Random Tools" categorySlug="random-tools" iconBg="#d1fae5" iconColor="#10b981" title="Strong Password Generator" subtitle="Generate Secure Random Passwords Free   –   Up to 128 Characters" description="Generate cryptographically secure random passwords. Custom length 4-128 chars. Include uppercase, lowercase, numbers, symbols. Generate up to 50 passwords at once." rating={4.9} reviews="18.4K+ Reviews" />
        <SimpleAdSlots position="top" />
        <PasswordGeneratorClient />
        <SimpleAdSlots position="between" />
        <HowItWorks steps={[{ number: '1', title: 'Set Length', description: 'Use the slider to choose password length from 4 to 128 characters.' }, { number: '2', title: 'Choose Characters', description: 'Select uppercase, lowercase, numbers, and symbols to include.' }, { number: '3', title: 'Generate & Copy', description: 'Click Generate and copy your strong password instantly.' }]} />
        <WhyChoose title="Why Use QuickToolify Password Generator?" features={[{ title: 'Crypto-Secure', description: "Uses browser's crypto.getRandomValues()   –   truly unpredictable passwords." }, { title: 'Up to 128 Chars', description: 'Generate passwords from 4 to 128 characters long.' }, { title: 'Bulk Generate', description: 'Generate up to 50 passwords simultaneously.' }, { title: 'Strength Meter', description: 'Visual indicator shows how strong your generated password is.' }, { title: 'Never Stored', description: 'Passwords never leave your browser. Zero server involvement.' }, { title: 'Free Forever', description: 'No signup, no account, unlimited generations.' }]} />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
