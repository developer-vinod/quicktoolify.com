import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import RandomStringClient from './RandomStringClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/random-string-generator`

export const metadata: Metadata = {
  title: 'Random String Generator â€” Free Passwords & Tokens Online | QuickToolify',
  description: 'Generate random strings, passwords, tokens, and API keys online. Custom length, charset, and quantity. Free, secure, no signup required.',
  keywords: 'random string generator, random password generator, generate random token, secure password generator free',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Random String Generator â€” Free Passwords & Tokens Online',
    description: 'Generate secure random strings, passwords, and tokens instantly. Free, no signup.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Random%20String%20Generator&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2', width: 1200, height: 630, alt: 'Random String Generator â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Random String Generator â€” Free Online', description: 'Generate secure random strings and passwords free.', images: ['https://www.quicktoolify.com/api/og?title=Random%20String%20Generator&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'How do I generate a random string?', answer: 'Set your desired length, choose which character types to include (uppercase, lowercase, numbers, symbols), set the quantity, and click Generate.' },
  { question: 'Can I generate multiple random strings at once?', answer: 'Yes. Set the quantity up to 100 and the tool generates that many unique strings simultaneously.' },
  { question: 'Is this tool suitable for generating passwords?', answer: 'Yes. Include uppercase, lowercase, numbers, and symbols for maximum password strength. The tool uses the browser\'s cryptographically secure random number generator.' },
  { question: 'What is the maximum string length?', answer: 'You can generate strings up to 256 characters long.' },
  { question: 'Can I generate API keys or tokens?', answer: 'Yes. Use hex or alphanumeric mode with lengths of 32â€“64 characters to generate secure API keys and tokens.' },
  { question: 'Are the generated strings truly random?', answer: 'Yes. The tool uses window.crypto.getRandomValues(), which is a cryptographically secure random number generator.' },
  { question: 'Is my generated data stored anywhere?', answer: 'No. All generation happens locally in your browser. Nothing is sent to any server.' },
  { question: 'Can I exclude similar-looking characters?', answer: 'Yes. There is an option to exclude ambiguous characters like 0/O, 1/l/I to make strings easier to read and transcribe.' },
]

const steps = [
  { number: '01', title: 'Configure Options', description: 'Set string length, choose character types (letters, numbers, symbols), and select how many strings to generate.' },
  { number: '02', title: 'Click Generate', description: 'Hit Generate and get cryptographically secure random strings instantly.' },
  { number: '03', title: 'Copy Results', description: 'Copy individual strings or all results at once with a single click.' },
]

const features = [
  { title: 'Cryptographically Secure', description: 'Uses window.crypto.getRandomValues() â€” suitable for passwords and tokens.' },
  { title: 'Fully Customizable', description: 'Choose length, charset, quantity, and exclude ambiguous characters.' },
  { title: 'Bulk Generation', description: 'Generate up to 100 unique strings at once.' },
  { title: 'Multiple Presets', description: 'One-click presets for passwords, API keys, UUIDs, and hex tokens.' },
  { title: '100% Private', description: 'All generation is local. Nothing sent to any server.' },
  { title: 'Free Forever', description: 'No signup, no account, unlimited use at zero cost.' },
]

const relatedTools = [
  { name: 'Random Name Picker', slug: 'random-name-picker', description: 'Pick random names from a list.', category: 'Random Tools' },
  { name: 'Random Team Generator', slug: 'random-team-generator', description: 'Split people into random teams.', category: 'Random Tools' },
  { name: 'Random Color Generator', slug: 'random-color-generator-palette', description: 'Generate random color palettes.', category: 'Random Tools' },
  { name: 'Random Address Generator', slug: 'random-address-generator', description: 'Generate fake addresses for testing.', category: 'Random Tools' },
  { name: 'Number Base Converter', slug: 'number-base-converter', description: 'Convert binary, decimal, hex.', category: 'Converter Tools' },
  { name: 'JWT Decoder', slug: 'jwt-decoder', description: 'Decode JWT tokens instantly.', category: 'Developer Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Random String Generator', url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser',
    description: 'Free random string generator. Create secure passwords, tokens, API keys with custom length and charset. Uses cryptographically secure randomness.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '5600', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Generate Random Strings Online Free', totalTime: 'PT5S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Random Tools', item: `${SITE}/category/random-tools` },
      { '@type': 'ListItem', position: 3, name: 'Random String Generator', item: TOOL },
    ],
  },
}

export default function RandomStringGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="random-tools">
        <ToolHeader
          title="Random String Generator â€” Passwords, Tokens & API Keys Free"
          subtitle="Generate cryptographically secure random strings instantly"
          description="Custom length, charset, and quantity. Perfect for passwords, tokens, API keys. Uses secure browser randomness."
          rating={4.8} reviews="5.6K+ Reviews"
          category="Random Tools" categorySlug="random-tools"
          slug="random-string-generator" iconBg="#f0f9ff" iconColor="#0284c7"
        />
        <SimpleAdSlots position="top" />
        <RandomStringClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About random-string-generator">
          <div className="j2p-seo-content">
            <h2 id="about">Random String Generator â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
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

        <WhyChoose title="Why Choose Random String Generator" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
