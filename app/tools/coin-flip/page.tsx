import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import CoinFlipClient from './coinflipclass'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Free Online Coin Flip - Make Random Decisions Instantly',
  description: 'Flip a coin online for quick decisions. Heads or tails? Track flip statistics and history instantly.',
  keywords: 'coin flip, flip a coin online, coin flipper, make decisions, random',
  openGraph: {
    title: 'Free Online Coin Flip',
    description: 'Flip a coin to make random decisions instantly.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/coin-flip',
  },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Coin Flip',
  description: 'Free online coin flipper to make quick random decisions. 50/50 heads or tails.',
  url: 'https://www.quicktoolify.com/tools/coin-flip',
  applicationCategory: 'Game',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '7821',
  },
}

const howItWorksSteps = [
  {
    number: '1',
    title: 'Click Flip',
    description: 'Press the "Flip Coin" button to flip a coin.',
  },
  {
    number: '2',
    title: 'See Result',
    description: 'Get instant heads or tails result with animation.',
  },
  {
    number: '3',
    title: 'Track Stats',
    description: 'View flip history and statistics of all your flips.',
  },
]

const faqItems = [
  {
    question: 'Is this a truly random coin flip?',
    answer:
      'Yes! This tool uses JavaScript Math.random() for a 50/50 random chance between heads and tails.',
  },
  {
    question: 'Can I use this to make decisions?',
    answer:
      'Absolutely! Many people use coin flips for quick decisions. Have fun with it!',
  },
  {
    question: 'Does it track my history?',
    answer:
      'Yes! The coin flip tracker shows your complete flip history and statistics during your session.',
  },
  {
    question: 'Is this tool free?',
    answer:
      'Yes, completely free! No registration, no limits, no hidden costs. Flip as many times as you want.',
  },
  {
    question: 'Does it work on mobile?',
    answer:
      'Absolutely! This coin flipper works perfectly on smartphones, tablets, and desktop computers.',
  },
]

export default function Page() {
  return (
    <ToolLayout activeCategorySlug="random-tools">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appSchema),
        }}
      />
      <ToolHeader
        title="Coin Flip"
        subtitle="Flip a coin online for instant random decisions"
        description="Make quick decisions with a free online coin flipper. Heads or tails? Track flip statistics instantly."
        rating={4.9}
        reviews="7821"
        category="Random Tools"
        categorySlug="random-tools"
        slug="coin-flip"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <CoinFlipClient />
      <SimpleAdSlots position="between" />

      <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Why Flip a Coin?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>⚡ Instant Decisions</h3>
            <p>Make quick decisions instantly without overthinking. Perfect for simple yes/no choices.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🎲 Truly Random</h3>
            <p>50/50 chance between heads and tails. No bias, pure randomness.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>📊 Track Stats</h3>
            <p>View your flip history and statistics. See which side comes up more.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Coin Flip   –   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Random Number Generator', description: 'Generate random numbers', slug: 'random-number-generator' }, { name: 'Random Name Picker', description: 'Pick random names', slug: 'random-name-picker' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner title="Make a Quick Decision" subtitle="Flip a coin and let randomness decide!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  )
}
