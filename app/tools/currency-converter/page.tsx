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
  alternates: { canonical: 'https://www.quicktoolify.com/tools/currency-converter' },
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


const _faqSchema_currency_converter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Free Currency Converter?", acceptedAnswer: { '@type': 'Answer', text: "The Free Currency Converter is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Free Currency Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Free Currency Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Free Currency Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Free Currency Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Free Currency Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Free Currency Converter is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Free Currency Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Free Currency Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_currency_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Free Currency Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Free Currency Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/currency-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Free Currency Converter requires.", url: 'https://www.quicktoolify.com/tools/currency-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/currency-converter' }
  ],
};

const _breadcrumbSchema_currency_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Converter Tools", item: 'https://www.quicktoolify.com/category/converter-tools' },
    { '@type': 'ListItem', position: 3, name: "Free Currency Converter", item: 'https://www.quicktoolify.com/tools/currency-converter' },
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

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">150+</span><span className="j2p-stat-lbl">Currencies</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Live</span><span className="j2p-stat-lbl">Rates</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About currency-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Currency Converter â€” Convert Currency with Live Exchange Rates Free</h2>
            <p>Convert between 150+ currencies with live exchange rates. Supports USD, EUR, GBP, INR, JPY, AUD and all major currencies.</p>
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
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Why Choose Our Currency Converter?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>ðŸ“Š Live Exchange Rates</h3>
            <p>Get real-time exchange rates updated continuously for accurate currency conversions.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>ðŸŒ 150+ Currencies</h3>
            <p>Support for major and minor currencies worldwide including USD, EUR, GBP, JPY, INR, and many more.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>âš¡ Instant Results</h3>
            <p>Get conversion results instantly. No waiting, no fees, completely free to use.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Currency Converter   â€“   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Unit Converter', description: 'Convert units instantly', slug: 'unit-converter' }, { name: 'Exchange Rate API', description: 'Get live exchange rates', slug: 'currency-converter' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner title="Convert Currencies Fast" subtitle="Get live exchange rates for 150+ currencies worldwide!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  </>
  )
}
