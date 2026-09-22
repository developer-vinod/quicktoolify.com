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
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/random-number-generator`;

export const metadata: Metadata = {
  title: 'Random Number Generator   -   Generate Numbers Free Online',
  description: 'Generate random numbers between any min and max instantly. Custom quantity up to 1000, no duplicates option, sort results. Free, no signup.',
  alternates: { canonical: TOOL_URL },
  openGraph: { title: 'Random Number Generator Free | QuickToolify', description: 'Generate random numbers with custom min/max/quantity. No duplicates option. Free, no signup.', url: TOOL_URL, siteName: 'QuickToolify', type: 'website', images: [{ url: `https://www.quicktoolify.com/api/og?title=Random%20Number%20Generator&category=Random+Tools&color=%23a855f7&emoji=%F0%9F%8E%B2`, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Random Number Generator Free | QuickToolify', description: 'Generate random numbers instantly. Custom range and quantity. Free.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'How do I generate a random number?', answer: 'Set your minimum and maximum values, choose the quantity (1 to 1000), and click Generate. Results appear instantly.' },
  { question: 'Can I generate unique random numbers (no duplicates)?', answer: 'Yes! Uncheck Allow Duplicates and the tool guarantees all generated numbers will be unique.' },
  { question: 'What is the maximum quantity I can generate?', answer: 'You can generate up to 1000 random numbers at once.' },
  { question: 'Can I generate negative numbers?', answer: 'Yes. Set a negative minimum value (e.g. -100 to 100) and it works perfectly.' },
  { question: 'Can I sort the results?', answer: 'Yes, enable Sort Results to get numbers in ascending order.' },
  { question: 'What are common uses for random numbers?', answer: 'Lottery draws, giveaways, picking winners, dice simulation, generating test data, statistical sampling, game development, and educational purposes.' },
  { question: 'Are the numbers truly random?', answer: 'They use JavaScript\'s Math.random() which is a pseudo-random number generator   â€“   suitable for most non-cryptographic uses.' },
  { question: 'Is this free?', answer: 'Yes, 100% free forever. No signup required.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Random Number Generator', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', url: TOOL_URL, description: 'Generate random numbers between any min and max. Custom quantity, no duplicates option.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '14620', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Random Tools', item: `${SITE}/category/random-tools` }, { '@type': 'ListItem', position: 3, name: 'Random Number Generator', item: TOOL_URL }] },
];

const relatedTools = [
  { name: 'Password Generator', slug: 'password-generator', description: 'Generate strong secure passwords.', icon: 'ðŸ”', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'UUID Generator', slug: 'uuid-generator', description: 'Generate unique UUIDs instantly.', icon: 'ðŸ†”', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Hash Generator', slug: 'hash-generator', description: 'Generate MD5, SHA-256 hashes.', icon: '#', iconBg: '#fee2e2', iconColor: '#ef4444' },
  { name: 'Sort Text Alphabetically', slug: 'sort-text', description: 'Sort lines A-Z or Z-A.', icon: 'ðŸ”¤', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Lorem Ipsum Generator', slug: 'lorem-ipsum-generator', description: 'Generate placeholder text.', icon: 'ðŸ“', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Word Counter', slug: 'word-counter', description: 'Count words and characters.', icon: 'ðŸ”¢', iconBg: '#ede9fe', iconColor: '#7c3aed' },
];


const _howToSchema_random_number_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Random Number Generator Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Random Number Generator. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/random-number-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Random Number Generator requires.", url: 'https://www.quicktoolify.com/tools/random-number-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/random-number-generator' }
  ],
};

export default function RandomNumberPage() {
  return (
    <>>
      <GlobalAds />
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="random-tools">
        <ToolHeader slug="random-number-generator" category="Random Tools" categorySlug="random-tools" iconBg="#d1fae5" iconColor="#10b981" title="Random Number Generator" subtitle="Generate Random Numbers Free   â€“   Custom Range & Quantity" description="Generate random numbers between any range. Custom min/max, quantity up to 1000, no-duplicate mode, and sort option. Perfect for lotteries, giveaways, and testing." rating={4.8} reviews="14.6K+ Reviews" />
        <SimpleAdSlots position="top" />
        <RandomNumberClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Custom</span><span className="j2p-stat-lbl">Range</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Multiple</span><span className="j2p-stat-lbl">Numbers</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Repeats Option</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
        <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About random-number-generator">
          <div className="j2p-seo-content">
            <h2 id="about">Random Number Generator — Generate Random Numbers Free Online</h2>
            <p>Generate random numbers within any range. Single or multiple numbers, with or without repetition. Uses cryptographically secure random generation.</p>
            <h3 id="usecases">When to Use random-number-generator</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎲', title: 'Games', description: 'Pick lottery numbers, dice rolls or card game random draws.' },
                { icon: '🧪', title: 'Testing', description: 'Generate random inputs and sample values for software testing.' },
                { icon: '📊', title: 'Statistics', description: 'Create random samples for analysis and research experiments.' },
                { icon: '��', title: 'Decisions', description: 'Use random numbers to make unbiased selections from options.' },
                { icon: '🔢', title: 'Simulations', description: 'Generate numbers for Monte Carlo simulations and probability models.' },
                { icon: '🏆', title: 'Raffles', description: 'Randomly select winners from numbered entries in contests.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks steps={[{ number: '1', title: 'Set Range', description: 'Enter your minimum and maximum values.' }, { number: '2', title: 'Choose Options', description: 'Set quantity, enable no-duplicates, or sort results.' }, { number: '3', title: 'Generate & Copy', description: 'Click Generate and copy your random numbers.' }]} />
        <WhyChoose title="Why Use QuickToolify Random Number Generator?" features={[{ title: 'Custom Range', description: 'Any range from negatives to millions. Full flexibility.' }, { title: 'Bulk Generate', description: 'Generate up to 1000 random numbers simultaneously.' }, { title: 'No Duplicates', description: 'Guarantee unique numbers   â€“   perfect for lotteries and draws.' }, { title: 'Sort Option', description: 'Get results in ascending order with one checkbox.' }, { title: '100% Private', description: 'All generation happens in your browser. Zero data stored.' }, { title: 'Free Forever', description: 'No signup, no account, unlimited generations.' }]} />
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
