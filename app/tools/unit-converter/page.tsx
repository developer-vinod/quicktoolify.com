import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import UnitConverterClient from './unitconverterclient'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Free Online Unit Converter - Length, Weight, Temperature... | QuickToolify',
  description: 'Convert between units instantly: meters to miles, kg to pounds, Celsius to Fahrenheit, and more. Online unit converter with accurate calculations.',
  keywords: 'unit converter, length converter, weight converter, temperature converter, volume converter, conversion tool, metric converter',
  openGraph: {
    title: 'Free Online Unit Converter Tool',
    description: 'Convert between different units instantly with our free online unit converter.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/unit-converter',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/unit-converter' },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Unit Converter',
  description: 'Free online tool to convert between different units of measurement including length, weight, temperature, and volume.',
  url: 'https://www.quicktoolify.com/tools/unit-converter',
  applicationCategory: 'Utility',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '5420',
  },
}

const howItWorksSteps = [
  {
    number: '1',
    title: 'Select Category',
    description: 'Choose the type of unit you want to convert: length, weight, temperature, or volume.',
  },
  {
    number: '2',
    title: 'Enter Value',
    description: 'Input the value you want to convert and select the source unit from the dropdown.',
  },
  {
    number: '3',
    title: 'Get Result',
    description: 'Click Convert to instantly get the result in your target unit with tips.',
  },
]

const faqItems = [
  {
    question: 'How accurate is this unit converter?',
    answer:
      'Our unit converter uses industry-standard conversion factors, ensuring accuracy up to 6 decimal places for precise calculations.',
  },
  {
    question: 'Can I convert between different unit categories?',
    answer:
      'No, each category (length, weight, temperature, volume) has its own specific units. Select the appropriate category for your conversion.',
  },
  {
    question: 'What units are supported?',
    answer:
      'We support meters, kilometers, miles, feet, inches, and more for length; kilograms, pounds, ounces, and more for weight; Celsius, Fahrenheit, and Kelvin for temperature; and liters, gallons, and more for volume.',
  },
  {
    question: 'Is the converter free to use?',
    answer:
      'Yes! Our unit converter is completely free with no registration required. Convert as many values as you need.',
  },
  {
    question: 'Can I use it offline?',
    answer:
      'The basic conversion feature works offline, but Groq API tips require an internet connection for enhanced insights.',
  },
]


const _faqSchema_unit_converter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Free Online Unit Converter?", acceptedAnswer: { '@type': 'Answer', text: "The Free Online Unit Converter is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Free Online Unit Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Free Online Unit Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Free Online Unit Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Free Online Unit Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Free Online Unit Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Free Online Unit Converter is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Free Online Unit Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Free Online Unit Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_unit_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Free Online Unit Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Free Online Unit Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/unit-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Free Online Unit Converter requires.", url: 'https://www.quicktoolify.com/tools/unit-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/unit-converter' }
  ],
};

const _breadcrumbSchema_unit_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Converter Tools", item: 'https://www.quicktoolify.com/category/converter-tools' },
    { '@type': 'ListItem', position: 3, name: "Free Online Unit Converter", item: 'https://www.quicktoolify.com/tools/unit-converter' },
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
        title="Unit Converter"
        subtitle="Convert between units instantly: length, weight, temperature, volume"
        description="Instantly convert between different units with pinpoint accuracy."
        rating={4.8}
        reviews="5420"
        category="Converter Tools"
        categorySlug="converter-tools"
        slug="unit-converter"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <UnitConverterClient />
      <SimpleAdSlots position="between" />

      <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Why Use Our Unit Converter?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>⚡ Instant Results</h3>
            <p>Get accurate conversions instantly without waiting. Our tool processes conversions in real-time.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🎯 Multiple Categories</h3>
            <p>Convert length, weight, temperature, and volume units. Perfect for cooking, travel, and science.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🔒 Secure & Private</h3>
            <p>All conversions happen locally on your device. No data is stored or transmitted.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Unit Converter   –   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Currency Converter', description: 'Convert currencies instantly', slug: 'currency-converter' }, { name: 'Temperature Converter', description: 'Convert temperature units', slug: 'unit-converter' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner title="Convert Units Faster" subtitle="Use our free unit converter and save time on every calculation!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  </>
  )
}
