import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import RandomNamePickerClient from './randomnamepickerclient'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Free Random Name Picker - Select Names Instantly',
  description: 'Pick random names from your list. Perfect for contests, games, classroom activities, and random selections. Free online name picker tool.',
  keywords: 'random name picker, name selector, random selection, name chooser, pick random names',
  openGraph: {
    title: 'Free Random Name Picker',
    description: 'Pick random names from your list for contests, games, and selections.',
    type: 'website',
    url: 'https://quicktoolify.com/tools/random-name-picker',
  },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Random Name Picker',
  description: 'Free online tool to pick random names from a list. Perfect for games, contests, and classroom use.',
  url: 'https://quicktoolify.com/tools/random-name-picker',
  applicationCategory: 'Game',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '4650',
  },
}

const howItWorksSteps = [
  {
    number: '1',
    title: 'Enter Names',
    description: 'Type or paste names in the text area, one name per line.',
  },
  {
    number: '2',
    title: 'Click Pick',
    description: 'Click "Pick One" to select a random name or "Pick Multiple" for several names.',
  },
  {
    number: '3',
    title: 'View Result',
    description: 'See the selected name highlighted. View the history of all picks.',
  },
]

const faqItems = [
  {
    question: 'How many names can I add?',
    answer: 'You can add as many names as you want! There are no limits to the number of names.',
  },
  {
    question: 'Is the selection truly random?',
    answer:
      'Yes! This tool uses JavaScript Math.random() for fair, unbiased random selection from your name list.',
  },
  {
    question: 'Can I pick multiple names at once?',
    answer:
      'Yes! Click "Pick Multiple" and enter how many names you want to select. It will remove duplicates automatically.',
  },
  {
    question: 'Can I use this for classroom activities?',
    answer:
      'Absolutely! Many teachers use name pickers to select students fairly for activities, presentations, and tasks.',
  },
  {
    question: 'Is this tool free?',
    answer:
      'Yes, completely free! No registration, no login, no watermarks. Use it unlimited times.',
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
        title="Random Name Picker"
        subtitle="Pick random names from your list for games and contests"
        description="Select random names fairly and unbiased. Perfect for contests, games, classroom activities, and random selections."
        rating={4.8}
        reviews="4650"
        category="Random Tools"
        categorySlug="random-tools"
        slug="random-name-picker"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <RandomNamePickerClient />
      <SimpleAdSlots position="between" />

      <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Perfect For</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🎓 Classroom</h3>
            <p>Randomly select students for activities, presentations, or participation.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🎮 Games</h3>
            <p>Fair random selection for games, contests, and competitions.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🎁 Drawings</h3>
            <p>Pick winners for giveaways, raffles, and lucky draw selections.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Random Name Picker   –   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Coin Flip', description: 'Flip a coin for decisions', slug: 'coin-flip' }, { name: 'Random Number Generator', description: 'Generate random numbers', slug: 'random-number-generator' }]} />
      <CTABanner title="Pick Names Fairly and Randomly" subtitle="Perfect for games, contests, and classroom use!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  )
}
