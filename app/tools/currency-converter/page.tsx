import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import CurrencyConverterClient from './currencyconverterclient'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Free Currency Converter - Live Exchange Rates for 150+ Cu... | QuickToolify',
  description: 'Convert any currency with live exchange rates. Support for 150+ currencies worldwide. Instant, accurate, and completely free currency converter tool.',
  keywords: 'currency converter, exchange rates, forex converter, money converter, live currency rates, international currency',
  openGraph: {
    title: 'Free Live Currency Converter',
    description: 'Convert currencies instantly with real-time exchange rates. Support for 150+ currencies.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/currency-converter',
  },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Currency Converter',
  description: 'Free online currency converter with live exchange rates supporting 150+ currencies worldwide.',
  url: 'https://www.quicktoolify.com/tools/currency-converter',
  applicationCategory: 'FinanceApplication',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '12850',
  },
}

const howItWorksSteps = [
  {
    number: '1',
    title: 'Enter Amount',
    description: 'Input the amount you want to convert in the amount field.',
  },
  {
    number: '2',
    title: 'Select Currencies',
    description: 'Choose the source and target currencies from the dropdown lists.',
  },
  {
    number: '3',
    title: 'Get Rate',
    description: 'Click Convert to get the instant conversion with current exchange rates.',
  },
]

const faqItems = [
  {
    question: 'Are the exchange rates real-time?',
    answer:
      'Yes, we fetch live exchange rates from exchangerate-api.com, ensuring you always get the most current conversion rates.',
  },
  {
    question: 'How many currencies are supported?',
    answer:
      'Our currency converter supports 150+ currencies from around the world, including major currencies like USD, EUR, GBP, JPY, and many others.',
  },
  {
    question: 'Is there a conversion limit?',
    answer:
      'No limits! Convert as many times as you want with no restrictions. The tool is completely free and unlimited.',
  },
  {
    question: 'Does this include cryptocurrency?',
    answer:
      'Currently, we focus on traditional fiat currencies. Cryptocurrency support may be added in future updates.',
  },
  {
    question: 'Can I use this offline?',
    answer:
      'The converter requires an internet connection to fetch live exchange rates. If offline, cached rates are used.',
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
        title="Currency Converter"
        subtitle="Convert 150+ currencies with live exchange rates"
        description="Convert any currency with real-time exchange rates. Instant, accurate, completely free."
        rating={4.9}
        reviews="12850"
        category="Converter Tools"
        categorySlug="converter-tools"
        slug="currency-converter"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
      />
      <SimpleAdSlots position="top" />
      <CurrencyConverterClient />
      <SimpleAdSlots position="between" />

      <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Why Choose Our Currency Converter?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>📊 Live Exchange Rates</h3>
            <p>Get real-time exchange rates updated continuously for accurate currency conversions.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🌐 150+ Currencies</h3>
            <p>Support for major and minor currencies worldwide including USD, EUR, GBP, JPY, INR, and many more.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>⚡ Instant Results</h3>
            <p>Get conversion results instantly. No waiting, no fees, completely free to use.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Currency Converter   –   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Unit Converter', description: 'Convert units instantly', slug: 'unit-converter' }, { name: 'Exchange Rate API', description: 'Get live exchange rates', slug: 'currency-converter' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner title="Convert Currencies Fast" subtitle="Get live exchange rates for 150+ currencies worldwide!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  )
}
