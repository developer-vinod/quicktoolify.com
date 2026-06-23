import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import CsvToJsonOnlineClient from './CsvToJsonOnlineClient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/csv-to-json-converter-online`

export const metadata: Metadata = {
  title: 'CSV to JSON Converter Online — Free, Instant, No Signup | QuickToolify',
  description: 'Convert CSV to JSON online free. Paste CSV data or upload a file and get instant JSON output. No signup, no watermark — 100% free.',
  keywords: 'csv to json converter, csv to json online, convert csv to json free, csv converter',
  openGraph: {
    title: 'CSV to JSON Converter Online — Free, Instant, No Signup',
    description: 'Convert CSV to JSON online free. Paste CSV data or upload a file and get instant JSON output. No signup, no watermark.',
    type: 'website',
    url: TOOL,
    siteName: 'QuickToolify',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify CSV to JSON Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CSV to JSON Converter Online — Free, Instant',
    description: 'Convert CSV to JSON online free. No signup, no watermark.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
}

const faqs = [
  {
    question: 'How do I convert CSV to JSON online?',
    answer: 'Paste your CSV data into the input box or upload a CSV file, choose your delimiter, and click Convert. Your JSON output appears instantly.',
  },
  {
    question: 'What delimiters are supported?',
    answer: 'The converter supports comma (,), semicolon (;), tab, and pipe (|) as delimiters.',
  },
  {
    question: 'What happens if my CSV has no header row?',
    answer: 'Uncheck the "First row is header" option. The output will be an array of arrays instead of an array of objects.',
  },
  {
    question: 'Can my CSV fields contain commas?',
    answer: 'Yes. Fields wrapped in double quotes (e.g., "New York, NY") are handled correctly — the comma inside is treated as part of the value.',
  },
  {
    question: 'Is my data safe?',
    answer: 'Absolutely. All conversion happens 100% in your browser. No data is sent to any server.',
  },
]

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'CSV to JSON Converter Online',
  description: 'Free online CSV to JSON converter. Paste CSV data or upload a file and get instant JSON output. Supports custom delimiters and header row toggle. No signup required.',
  url: TOOL,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '5200', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I convert CSV to JSON online?',
      acceptedAnswer: { '@type': 'Answer', text: 'Paste your CSV data into the input box or upload a CSV file, choose your delimiter, and click Convert. Your JSON output appears instantly.' },
    },
    {
      '@type': 'Question',
      name: 'What delimiters are supported?',
      acceptedAnswer: { '@type': 'Answer', text: 'The converter supports comma (,), semicolon (;), tab, and pipe (|) as delimiters.' },
    },
    {
      '@type': 'Question',
      name: 'What happens if my CSV has no header row?',
      acceptedAnswer: { '@type': 'Answer', text: 'Uncheck the "First row is header" option. The output will be an array of arrays instead of an array of objects.' },
    },
    {
      '@type': 'Question',
      name: 'Can my CSV fields contain commas?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. Fields wrapped in double quotes (e.g., "New York, NY") are handled correctly — the comma inside is treated as part of the value.' },
    },
    {
      '@type': 'Question',
      name: 'Is my data safe when converting CSV to JSON?',
      acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. All conversion happens 100% in your browser. No data is ever sent to any server.' },
    },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Convert CSV to JSON Online Free',
  totalTime: 'PT5S',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Paste or upload your CSV', text: 'Paste your CSV data into the input textarea, or upload a .csv file directly.' },
    { '@type': 'HowToStep', position: 2, name: 'Choose delimiter and options', text: 'Select your delimiter (comma, semicolon, tab, or pipe) and toggle the header row option.' },
    { '@type': 'HowToStep', position: 3, name: 'Convert and copy', text: 'Click "Convert to JSON" and copy the formatted JSON output to your clipboard instantly.' },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Converter Tools', item: `${SITE}/category/converter-tools` },
    { '@type': 'ListItem', position: 3, name: 'CSV to JSON Converter', item: TOOL },
  ],
}

export default function CsvToJsonConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout>
        <GlobalAds />
        <ToolHeader
          title="CSV to JSON Converter"
          subtitle="Convert CSV to JSON online free"
          description="Paste CSV data or upload a file and get instant JSON output. No signup required."
          rating={4.8}
          reviews="5.2K+ Reviews"
          category="Converter Tools"
          categorySlug="converter-tools"
          slug="csv-to-json-converter-online"
          iconBg="#f5f3ff"
          iconColor="#7c3aed"
        />
        <SimpleAdSlots position="top" />
        <CsvToJsonOnlineClient />
        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
