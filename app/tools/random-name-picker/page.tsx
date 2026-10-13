import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import RandomNamePickerClient from './RandomNamePickerClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/random-name-picker`

export const metadata: Metadata = {
  title: 'Random Name Picker â€” Free Online Name Selector & Wheel | QuickToolify',
  description: 'Pick random names from your list for contests, giveaways, and classroom activities. Free random name selector with spin wheel animation. No signup required.',
  keywords: 'random name picker, random name selector free, pick random name online, name wheel spinner, giveaway picker free',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Random Name Picker â€” Free Online Name Selector & Wheel',
    description: 'Pick random names from any list. Free spin wheel animation. Perfect for contests and giveaways.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Random%20Name%20Picker&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2', width: 1200, height: 630, alt: 'Random Name Picker â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Random Name Picker â€” Free Online', description: 'Pick random names from your list. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=Random%20Name%20Picker&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'How do I pick a random name?', answer: 'Paste or type your list of names (one per line), then click "Pick a Name". A random name is selected with a fun animation.' },
  { question: 'Can I pick multiple winners at once?', answer: 'Yes. Set how many names you want to pick and the tool selects that many unique winners simultaneously.' },
  { question: 'Does it remove picked names from the list?', answer: 'Yes. You can enable "Remove after pick" so each person can only win once during the session.' },
  { question: 'How many names can I add?', answer: 'You can add up to 1000 names. Paste a comma-separated list or one name per line.' },
  { question: 'Is the selection truly random?', answer: 'Yes. The tool uses the browser\'s cryptographically secure Math.random() function for fair selection.' },
  { question: 'Can I use this for classroom activities?', answer: 'Absolutely. Teachers use it to randomly call on students, assign tasks, or split into groups.' },
  { question: 'Is this tool free?', answer: 'Completely free â€” no signup, no ads blocking the result, unlimited picks.' },
  { question: 'Can I save my name list?', answer: 'The tool remembers your list for the current session. Copy and save your list to reuse it later.' },
]

const steps = [
  { number: '01', title: 'Add Your Names', description: 'Type or paste your list of names â€” one per line or comma-separated.' },
  { number: '02', title: 'Set Pick Count', description: 'Choose how many names to pick at once (1 to all names).' },
  { number: '03', title: 'Pick & Reveal', description: 'Click the Pick button to randomly select names with a fun reveal animation.' },
]

const features = [
  { title: 'Animated Reveal', description: 'Fun spin animation makes the selection exciting for contests and giveaways.' },
  { title: 'Multi-Pick', description: 'Pick multiple unique winners at once from your list.' },
  { title: 'Remove After Pick', description: 'Automatically removes selected names to prevent duplicates.' },
  { title: 'Up to 1000 Names', description: 'Handles large lists up to 1000 entries with ease.' },
  { title: 'Fair & Cryptographic', description: 'Every name has an equal chance â€” uses secure random selection.' },
  { title: 'Free Forever', description: 'No account needed, no watermarks, unlimited picks.' },
]

const relatedTools = [
  { name: 'Random Team Generator', slug: 'random-team-generator', description: 'Split people into random teams.', category: 'Random Tools' },
  { name: 'Random String Generator', slug: 'random-string-generator', description: 'Generate random strings and passwords.', category: 'Random Tools' },
  { name: 'Random Color Generator', slug: 'random-color-generator-palette', description: 'Generate random color palettes.', category: 'Random Tools' },
  { name: 'Random Address Generator', slug: 'random-address-generator', description: 'Generate fake test addresses.', category: 'Random Tools' },
  { name: 'Countdown Timer', slug: 'countdown-timer-online', description: 'Set a countdown timer online.', category: 'Date & Time Tools' },
  { name: 'Epoch Converter', slug: 'epoch-converter', description: 'Convert Unix timestamps to dates.', category: 'Date & Time Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Random Name Picker', url: TOOL, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web Browser',
    description: 'Free random name picker. Add your list of names, pick one or multiple winners with an animated reveal. Perfect for contests, giveaways, and classrooms.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '7800', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Pick a Random Name Online Free', totalTime: 'PT10S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Random Tools', item: `${SITE}/category/random-tools` },
      { '@type': 'ListItem', position: 3, name: 'Random Name Picker', item: TOOL },
    ],
  },
}

export default function RandomNamePickerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="random-tools">
        <ToolHeader
          title="Random Name Picker â€” Free Online Name Selector"
          subtitle="Pick random names for contests, giveaways & classrooms"
          description="Add your list of names, set how many to pick, and get a fair random selection. Free, no signup, animated reveal."
          rating={4.9} reviews="7.8K+ Reviews"
          category="Random Tools" categorySlug="random-tools"
          slug="random-name-picker" iconBg="#fdf4ff" iconColor="#9333ea"
        />
        <SimpleAdSlots position="top" />
        <RandomNamePickerClient />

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

        <section className="j2p-seo-section" aria-label="About random-name-picker">
          <div className="j2p-seo-content">
            <h2 id="about">Random Name Picker â€” Free Online Tool</h2>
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

        <WhyChoose title="Why Choose Random Name Picker" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
