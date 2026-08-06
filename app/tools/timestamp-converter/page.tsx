import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import TimestampConverterClient from './timestampconverterclient'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Free Unix Timestamp Converter - Date & Time Tool',
  description: 'Convert Unix timestamps to dates and vice versa instantly. Free online timestamp converter with timezone support.',
  keywords: 'unix timestamp converter, timestamp to date, epoch converter, unix time converter',
  openGraph: {
    title: 'Free Unix Timestamp Converter',
    description: 'Convert Unix timestamps to human-readable dates instantly.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/timestamp-converter',
  },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Timestamp Converter',
  description: 'Free online tool to convert Unix timestamps to dates and times.',
  url: 'https://www.quicktoolify.com/tools/timestamp-converter',
  applicationCategory: 'Utility',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.7',
    ratingCount: '3920',
  },
}

const howItWorksSteps = [
  {
    number: '1',
    title: 'Enter Timestamp',
    description: 'Enter a Unix timestamp (seconds since Jan 1, 1970 UTC) or click "Now" for current time.',
  },
  {
    number: '2',
    title: 'Or Pick Date',
    description: 'Alternatively, select a date and time to convert to Unix timestamp.',
  },
  {
    number: '3',
    title: 'Get Result',
    description: 'Instantly see the conversion and copy it to clipboard.',
  },
]

const faqItems = [
  {
    question: 'What is Unix timestamp?',
    answer: 'Unix timestamp (also called Epoch time) is the number of seconds that have elapsed since January 1, 1970, 00:00:00 UTC.',
  },
  {
    question: 'Why is Unix timestamp useful?',
    answer: 'Unix timestamps are timezone-independent and make it easy to store, compare, and calculate time differences in programming.',
  },
  {
    question: 'Can I convert any date to timestamp?',
    answer: 'Yes! This tool supports any date and time. Select the date in the date picker and the timestamp will be calculated instantly.',
  },
  {
    question: 'Is this tool accurate?',
    answer: 'Yes, completely accurate. It uses standard Unix epoch calculation with precision to the second.',
  },
  {
    question: 'Does it handle timezones?',
    answer: 'The tool uses your local timezone settings for conversions. Unix timestamps are always in UTC.',
  },
]

export default function Page() {
  return (
    <ToolLayout activeCategorySlug="converter-tools">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appSchema),
        }}
      />
      <ToolHeader
        title="Unix Timestamp Converter"
        subtitle="Convert timestamps to dates and vice versa instantly"
        description="Quickly convert Unix timestamps to human-readable dates or convert any date to Unix timestamp format."
        rating={4.7}
        reviews="3920"
        category="Converter Tools"
        categorySlug="converter-tools"
        slug="timestamp-converter"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <TimestampConverterClient />
      <SimpleAdSlots position="between" />

      <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Perfect for Developers</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>⚡ Instant Conversion</h3>
            <p>Convert timestamps to dates in real-time with no delays or sign-ups needed.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🔒 Secure & Private</h3>
            <p>All conversions happen locally in your browser. No data is stored.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>📋 Easy Copy</h3>
            <p>Copy results to clipboard with one click for easy sharing and use.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Unix Timestamp   –   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Unit Converter', description: 'Convert units', slug: 'unit-converter' }, { name: 'Currency Converter', description: 'Convert currencies', slug: 'currency-converter' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner title="Convert Timestamps Instantly" subtitle="Perfect for developers working with APIs and databases!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  )
}
