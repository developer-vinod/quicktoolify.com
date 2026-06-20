import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import CSVToJSONClient from './csvtojsonclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'CSV to JSON Converter - Convert Data Online Free',
  description: 'Free CSV to JSON converter. Convert comma-separated data to JSON format instantly. Download converted files.',
  keywords: 'CSV to JSON, converter, data conversion, JSON converter, CSV parser',
  openGraph: {
    title: 'CSV to JSON Converter',
    description: 'Convert CSV files to JSON format',
    type: 'website',
    url: 'https://quicktoolify.com/tools/csv-to-json-converter-online',
  },
}

const faqs = [
  {
    question: 'Can I convert large files?',
    answer: 'Yes! Convert files up to 10MB in size.',
  },
  {
    question: 'Is there a limit on rows?',
    answer: 'No row limits. Convert as many rows as your file contains.',
  },
]

export default function CSVToJSONPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="CSV to JSON Converter"
        subtitle="Convert data format instantly"
        description="Free CSV to JSON converter. Transform comma-separated values to JSON format easily."
        category="Converter Tools"
        categorySlug="converter-tools"
        slug="csv-to-json-converter-online"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <CSVToJSONClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
