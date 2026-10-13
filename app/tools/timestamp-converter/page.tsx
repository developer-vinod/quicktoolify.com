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
  alternates: { canonical: 'https://www.quicktoolify.com/tools/timestamp-converter' },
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


const _faqSchema_timestamp_converter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Free Unix Timestamp Converter - Date & Time Tool?", acceptedAnswer: { '@type': 'Answer', text: "The Free Unix Timestamp Converter - Date & Time Tool is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Free Unix Timestamp Converter - Date & Time Tool free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Free Unix Timestamp Converter - Date & Time Tool is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Free Unix Timestamp Converter - Date & Time Tool?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Free Unix Timestamp Converter - Date & Time Tool?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Free Unix Timestamp Converter - Date & Time Tool on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Free Unix Timestamp Converter - Date & Time Tool is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Free Unix Timestamp Converter - Date & Time Tool add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Free Unix Timestamp Converter - Date & Time Tool is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_timestamp_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Free Unix Timestamp Converter - Date & Time Tool Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Free Unix Timestamp Converter - Date & Time Tool. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/timestamp-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Free Unix Timestamp Converter - Date & Time Tool requires.", url: 'https://www.quicktoolify.com/tools/timestamp-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/timestamp-converter' }
  ],
};

const _breadcrumbSchema_timestamp_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Converter Tools", item: 'https://www.quicktoolify.com/category/converter-tools' },
    { '@type': 'ListItem', position: 3, name: "Free Unix Timestamp Converter - Date & Time Tool", item: 'https://www.quicktoolify.com/tools/timestamp-converter' },
  ],
};

export default function Page() {
  return (
    <>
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

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Epoch</span><span className="j2p-stat-lbl">â†” Date</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Milliseconds</span><span className="j2p-stat-lbl">Milliseconds</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Any</span><span className="j2p-stat-lbl">Timezone</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About timestamp-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Timestamp Converter â€” Convert Unix Timestamps Free Online</h2>
            <p>Convert between Unix timestamps, milliseconds and human-readable dates. Supports any timezone. Instant conversion.</p>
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

              <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Perfect for Developers</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>âš¡ Instant Conversion</h3>
            <p>Convert timestamps to dates in real-time with no delays or sign-ups needed.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>ðŸ”’ Secure & Private</h3>
            <p>All conversions happen locally in your browser. No data is stored.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>ðŸ“‹ Easy Copy</h3>
            <p>Copy results to clipboard with one click for easy sharing and use.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Unix Timestamp   â€“   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Unit Converter', description: 'Convert units', slug: 'unit-converter' }, { name: 'Currency Converter', description: 'Convert currencies', slug: 'currency-converter' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner title="Convert Timestamps Instantly" subtitle="Perfect for developers working with APIs and databases!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  </>
  )
}
