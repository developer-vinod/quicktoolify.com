import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import NumberBaseConverterClient from './NumberBaseConverterClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/number-base-converter`

export const metadata: Metadata = {
  title: 'Number Base Converter â€” Binary, Decimal, Hex, Octal Free | QuickToolify',
  description: 'Convert numbers between decimal, binary, octal, and hexadecimal instantly. Free number base converter online â€” no signup required.',
  keywords: 'number base converter, binary to decimal, decimal to hex, hex to binary, octal converter online free',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Number Base Converter â€” Binary, Decimal, Hex, Octal Free',
    description: 'Convert between decimal, binary, octal, and hexadecimal instantly. Free, no signup.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Number%20Base%20Converter&category=Converter%20Tools&color=%2306b6d4&emoji=%F0%9F%94%84', width: 1200, height: 630, alt: 'Number Base Converter â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Number Base Converter â€” Free Online', description: 'Convert binary, decimal, hex, octal instantly. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=Number%20Base%20Converter&category=Converter%20Tools&color=%2306b6d4&emoji=%F0%9F%94%84'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'How do I convert decimal to binary?', answer: 'Enter your decimal number, select "Decimal" as the input base, and the tool instantly shows binary, octal, and hexadecimal equivalents.' },
  { question: 'What number bases are supported?', answer: 'The tool supports Decimal (base 10), Binary (base 2), Octal (base 8), and Hexadecimal (base 16).' },
  { question: 'Can I convert hexadecimal to decimal?', answer: 'Yes. Select "Hexadecimal" as the input base, enter your hex value (e.g. FF), and get the decimal equivalent instantly.' },
  { question: 'Does it support negative numbers?', answer: 'Yes, negative numbers are supported for decimal input. The converter handles the sign correctly.' },
  { question: 'What is the maximum number I can convert?', answer: 'The converter handles numbers up to JavaScript\'s safe integer limit (2^53 - 1) accurately.' },
  { question: 'Is it free to use?', answer: 'Completely free â€” no signup, no account, unlimited conversions.' },
  { question: 'What are hexadecimal numbers used for?', answer: 'Hexadecimal is widely used in programming for memory addresses, color codes (#FF5733), and byte-level data representation.' },
  { question: 'How is binary used in computers?', answer: 'Computers store all data in binary (0s and 1s) at the hardware level. Understanding binary helps with low-level programming, networking, and security.' },
]

const steps = [
  { number: '01', title: 'Enter Your Number', description: 'Type your number into the input field and select its current base (decimal, binary, octal, or hex).' },
  { number: '02', title: 'All Bases Shown Instantly', description: 'The tool simultaneously displays the equivalent value in all four number bases.' },
  { number: '03', title: 'Copy Any Result', description: 'Click the copy button next to any result to copy it to your clipboard in one click.' },
]

const features = [
  { title: 'All 4 Bases At Once', description: 'Decimal, binary, octal, and hexadecimal shown simultaneously.' },
  { title: 'Instant Conversion', description: 'Results update live as you type â€” no button press needed.' },
  { title: 'Supports Hex Input', description: 'Enter hex values like FF, 1A3F directly without any prefix.' },
  { title: '100% Browser-Based', description: 'No server calls. All math happens locally in your browser.' },
  { title: 'One-Click Copy', description: 'Copy any result with a single click.' },
  { title: 'Free Forever', description: 'No account or signup required. Unlimited use at zero cost.' },
]

const relatedTools = [
  { name: 'Epoch Converter', slug: 'epoch-converter', description: 'Convert Unix timestamps to dates.', category: 'Date & Time Tools' },
  { name: 'JWT Decoder', slug: 'jwt-decoder', description: 'Decode JWT tokens instantly.', category: 'Developer Tools' },
  { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON.', category: 'Developer Tools' },
  { name: 'Random String Generator', slug: 'random-string-generator', description: 'Generate random strings and passwords.', category: 'Random Tools' },
  { name: 'CSV to JSON Converter', slug: 'csv-to-json-converter-online', description: 'Convert CSV to JSON instantly.', category: 'Converter Tools' },
  { name: 'File Metadata Extractor', slug: 'file-metadata-extractor', description: 'Extract metadata from files.', category: 'File Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Number Base Converter', url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser',
    description: 'Free online number base converter. Convert between decimal, binary, octal, and hexadecimal instantly. No signup required.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '2800', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Convert Number Bases Online Free', totalTime: 'PT5S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Converter Tools', item: `${SITE}/category/converter-tools` },
      { '@type': 'ListItem', position: 3, name: 'Number Base Converter', item: TOOL },
    ],
  },
}

export default function NumberBaseConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="converter-tools">
        <ToolHeader
          title="Number Base Converter â€” Binary, Decimal, Hex, Octal"
          subtitle="Convert numbers between all major bases instantly"
          description="Convert between decimal, binary, octal, and hexadecimal in real-time. Free, no signup, works in browser."
          rating={4.8} reviews="2.8K+ Reviews"
          category="Converter Tools" categorySlug="converter-tools"
          slug="number-base-converter" iconBg="#f0fdf4" iconColor="#16a34a"
        />
        <SimpleAdSlots position="top" />
        <NumberBaseConverterClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Decimal/Binary/Hex</span><span className="j2p-stat-lbl">Decimal/Binary/Hex</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Octal</span><span className="j2p-stat-lbl">Too</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About number-base-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Number Base Converter â€” Convert Decimal Binary Hex Octal Free Online</h2>
            <p>Convert numbers between decimal, binary, hexadecimal and octal. Essential for programming, computer science and digital electronics.</p>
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

                <HowItWorks steps={steps} />
        <SimpleAdSlots position="middle" />

        <WhyChoose title="Why Choose Number Base Converter" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
