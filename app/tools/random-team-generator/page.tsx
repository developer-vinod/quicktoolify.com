import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import RandomTeamClient from './RandomTeamClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/random-team-generator`

export const metadata: Metadata = {
  title: 'Random Team Generator â€” Split People Into Teams Free Online | QuickToolify',
  description: 'Randomly divide a list of people into equal teams. Perfect for sports, projects, games, and classrooms. Free random team maker â€” no signup required.',
  keywords: 'random team generator, team randomizer free, split into teams online, random group generator, team maker free',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Random Team Generator â€” Split People Into Teams Free',
    description: 'Randomly divide people into balanced teams. Perfect for sports, projects, and games. Free, no signup.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Random%20Team%20Generator&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2', width: 1200, height: 630, alt: 'Random Team Generator â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Random Team Generator â€” Free Online', description: 'Split people into random teams instantly. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=Random%20Team%20Generator&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'How do I split people into random teams?', answer: 'Enter your list of names (one per line), set the number of teams or team size, and click Generate Teams. The tool randomly distributes everyone into balanced groups.' },
  { question: 'Can I set the number of teams or people per team?', answer: 'Yes. You can either specify the number of teams (e.g. 3 teams) or the team size (e.g. 4 people per team) and the tool calculates the rest.' },
  { question: 'What happens if people can\'t be divided equally?', answer: 'Remaining people are distributed one by one to the first teams, so teams may vary by 1 person in size.' },
  { question: 'Can I shuffle teams again without re-entering names?', answer: 'Yes. Click "Shuffle Again" to re-randomize the same list into new teams without retyping anything.' },
  { question: 'Can I name the teams?', answer: 'Yes. By default teams are named Team 1, Team 2, etc. You can click on any team name to rename it.' },
  { question: 'Is there a limit on the number of people?', answer: 'No hard limit â€” the tool can handle up to 500 names comfortably.' },
  { question: 'Is this free?', answer: '100% free with no signup, no account, and no limits.' },
  { question: 'Can I copy or export the teams?', answer: 'Yes. Click the Copy button to copy all teams as formatted text, or use the individual team copy buttons.' },
]

const steps = [
  { number: '01', title: 'Enter Participants', description: 'Paste your list of names â€” one per line or comma-separated.' },
  { number: '02', title: 'Set Team Size or Count', description: 'Choose the number of teams or how many people per team.' },
  { number: '03', title: 'Generate & Copy', description: 'Click Generate Teams to get randomly balanced teams. Copy or shuffle again instantly.' },
]

const features = [
  { title: 'Balanced Distribution', description: 'Teams are as equal as possible with no person left out.' },
  { title: 'Shuffle Again', description: 'Re-randomize without re-entering names.' },
  { title: 'Rename Teams', description: 'Click any team name to give it a custom label.' },
  { title: 'Copy All Teams', description: 'Export all teams as formatted text with one click.' },
  { title: 'Up to 500 People', description: 'Handles large groups for any event or project.' },
  { title: 'Free Forever', description: 'No signup, no ads blocking results, unlimited use.' },
]

const relatedTools = [
  { name: 'Random Name Picker', slug: 'random-name-picker', description: 'Pick random winners from a list.', category: 'Random Tools' },
  { name: 'Random String Generator', slug: 'random-string-generator', description: 'Generate random strings and passwords.', category: 'Random Tools' },
  { name: 'Random Color Generator', slug: 'random-color-generator-palette', description: 'Generate random color palettes.', category: 'Random Tools' },
  { name: 'Random Address Generator', slug: 'random-address-generator', description: 'Generate fake test addresses.', category: 'Random Tools' },
  { name: 'Countdown Timer', slug: 'countdown-timer-online', description: 'Set a countdown timer online.', category: 'Date & Time Tools' },
  { name: 'Epoch Converter', slug: 'epoch-converter', description: 'Convert Unix timestamps to dates.', category: 'Date & Time Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Random Team Generator', url: TOOL, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web Browser',
    description: 'Free random team generator. Split any list of people into balanced teams instantly. Set team count or size. Perfect for sports, projects, and classrooms.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '4900', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Randomly Split People Into Teams Online', totalTime: 'PT15S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Random Tools', item: `${SITE}/category/random-tools` },
      { '@type': 'ListItem', position: 3, name: 'Random Team Generator', item: TOOL },
    ],
  },
}

export default function RandomTeamGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="random-tools">
        <ToolHeader
          title="Random Team Generator â€” Split People Into Teams Free"
          subtitle="Randomly divide any group into balanced teams"
          description="Enter names, set team count or size, and get perfectly balanced random teams. Shuffle again anytime. Free, no signup."
          rating={4.8} reviews="4.9K+ Reviews"
          category="Random Tools" categorySlug="random-tools"
          slug="random-team-generator" iconBg="#f0fdf4" iconColor="#16a34a"
        />
        <SimpleAdSlots position="top" />
        <RandomTeamClient />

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

        <section className="j2p-seo-section" aria-label="About random-team-generator">
          <div className="j2p-seo-content">
            <h2 id="about">Random Team Generator â€” Free Online Tool</h2>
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

        <WhyChoose title="Why Choose Random Team Generator" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
