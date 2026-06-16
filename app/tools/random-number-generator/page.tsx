import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import RandomNumberClient from './RandomNumberClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';

const SITE = 'https://quicktoolify.com';
const TOOL_URL = `${SITE}/tools/random-number-generator`;

export const metadata: Metadata = {
  title: 'Random Number Generator — Generate Numbers Free Online',
  description: 'Generate random numbers between any min and max instantly. Custom quantity up to 1000, no duplicates option, sort results. Free, no signup.',
  alternates: { canonical: TOOL_URL },
  openGraph: { title: 'Random Number Generator Free | QuickToolify', description: 'Generate random numbers with custom min/max/quantity. No duplicates option. Free, no signup.', url: TOOL_URL, siteName: 'QuickToolify', type: 'website', images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Random Number Generator Free | QuickToolify', description: 'Generate random numbers instantly. Custom range and quantity. Free.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { q: 'How do I generate a random number?', a: 'Set your minimum and maximum values, choose the quantity (1 to 1000), and click Generate. Results appear instantly.' },
  { q: 'Can I generate unique random numbers (no duplicates)?', a: 'Yes! Uncheck Allow Duplicates and the tool guarantees all generated numbers will be unique.' },
  { q: 'What is the maximum quantity I can generate?', a: 'You can generate up to 1000 random numbers at once.' },
  { q: 'Can I generate negative numbers?', a: 'Yes. Set a negative minimum value (e.g. -100 to 100) and it works perfectly.' },
  { q: 'Can I sort the results?', a: 'Yes, enable Sort Results to get numbers in ascending order.' },
  { q: 'What are common uses for random numbers?', a: 'Lottery draws, giveaways, picking winners, dice simulation, generating test data, statistical sampling, game development, and educational purposes.' },
  { q: 'Are the numbers truly random?', a: 'They use JavaScript\'s Math.random() which is a pseudo-random number generator — suitable for most non-cryptographic uses.' },
  { q: 'Is this free?', a: 'Yes, 100% free forever. No signup required.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Random Number Generator', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', url: TOOL_URL, description: 'Generate random numbers between any min and max. Custom quantity, no duplicates option.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '14620', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Random Tools', item: `${SITE}/category/random-tools` }, { '@type': 'ListItem', position: 3, name: 'Random Number Generator', item: TOOL_URL }] },
];

const relatedTools = [
  { name: 'Password Generator', slug: 'password-generator', desc: 'Generate strong secure passwords.', icon: '🔐', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'UUID Generator', slug: 'uuid-generator', desc: 'Generate unique UUIDs instantly.', icon: '🆔', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Hash Generator', slug: 'hash-generator', desc: 'Generate MD5, SHA-256 hashes.', icon: '#', iconBg: '#fee2e2', iconColor: '#ef4444' },
  { name: 'Sort Text Alphabetically', slug: 'sort-text', desc: 'Sort lines A-Z or Z-A.', icon: '🔤', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Lorem Ipsum Generator', slug: 'lorem-ipsum-generator', desc: 'Generate placeholder text.', icon: '📝', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Word Counter', slug: 'word-counter', desc: 'Count words and characters.', icon: '🔢', iconBg: '#ede9fe', iconColor: '#7c3aed' },
];

export default function RandomNumberPage() {
  return (
    <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="random-tools">
        <ToolHeader slug="random-number-generator" category="Random Tools" categorySlug="random-tools" iconBg="#d1fae5" iconColor="#10b981" badge="FREE" title="Random Number Generator" description="Generate random numbers between any range. Custom min/max, quantity up to 1000, no-duplicate mode, and sort option. Perfect for lotteries, giveaways, and testing." features={['Custom min/max range', 'Up to 1000 numbers', 'No duplicates option', 'Sort results']} rating={4.8} reviewCount={14620} />
        <SimpleAdSlots position="top" />
        <RandomNumberClient />
        <SimpleAdSlots position="between" />
        <HowItWorks steps={[{ title: 'Set Range', desc: 'Enter your minimum and maximum values.', icon: '🎯' }, { title: 'Choose Options', desc: 'Set quantity, enable no-duplicates, or sort results.', icon: '⚙️' }, { title: 'Generate & Copy', desc: 'Click Generate and copy your random numbers.', icon: '🎲' }]} />
        <WhyChoose features={[{ title: 'Custom Range', desc: 'Any range from negatives to millions. Full flexibility.', icon: '📏' }, { title: 'Bulk Generate', desc: 'Generate up to 1000 random numbers simultaneously.', icon: '⚡' }, { title: 'No Duplicates', desc: 'Guarantee unique numbers — perfect for lotteries and draws.', icon: '🎰' }, { title: 'Sort Option', desc: 'Get results in ascending order with one checkbox.', icon: '🔢' }, { title: '100% Private', desc: 'All generation happens in your browser. Zero data stored.', icon: '🔒' }, { title: 'Free Forever', desc: 'No signup, no account, unlimited generations.', icon: '🆓' }]} />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools tools={relatedTools} />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
