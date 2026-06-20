import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import CsvExcelClient from './CsvExcelClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/csv-excel-converter`

export const metadata: Metadata = {
  title: 'CSV to Excel & Excel to CSV Converter   -   Free Spreadsh... | QuickToolify',
  description:
    'Convert CSV to Excel (XLSX) or Excel to CSV online free. Custom separator support, no upload, instant results. Perfect for data analysis and spreadsheet...',
  keywords: 'csv to excel, excel to csv, convert csv to xlsx, csv to xlsx converter, spreadsheet converter',
  openGraph: {
    title: 'CSV to Excel & Excel to CSV Converter   -   Free Online',
    description: 'Convert between CSV and Excel formats instantly. Support for custom delimiters, no signup required.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'CSV Excel Converter' }],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'CSV to Excel & Excel to CSV Converter',
  description: 'Free online converter for CSV and Excel spreadsheet files. Support for multiple delimiters.',
  url: TOOL,
  applicationCategory: 'UtilityApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function CsvExcelConverterPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <ToolLayout activeCategorySlug="file-converters">
        <ToolHeader
          title="CSV to Excel & Excel to CSV Converter"
          subtitle="Convert Spreadsheet Formats Instantly   –   Free & Secure"
          description="Convert CSV files to Excel (XLSX) or Excel to CSV with full support for custom delimiters. Perfect for data analysts and business professionals."
          rating={4.8}
          reviews="2.3K+ Reviews"
          category="File Converters"
          categorySlug="file-converters"
          slug="csv-excel-converter"
          iconBg="#ecfdf5"
          iconColor="#10b981"
        />

        <SimpleAdSlots position="top" />

        <CsvExcelClient />

        <SimpleAdSlots position="between" />

        <HowItWorks
          title="Convert CSV ↔ Excel in 3 Steps"
          subtitle="Fast spreadsheet format conversion"
          steps={[
            { number: '1', title: 'Upload File', description: 'Choose your CSV or Excel file from your device.' },
            { number: '2', title: 'Set Options', description: 'Select delimiter for CSV conversion (comma, semicolon, tab, pipe).' },
            { number: '3', title: 'Download', description: 'Your converted file downloads instantly   –   no signup needed.' },
          ]}
        />

        <WhyChoose title="Why QuickToolify CSV Excel Converter is #1" />
        <RelatedTools title="More Conversion Tools" tools={[{ name: 'PDF to Excel', description: 'Convert PDF to Excel spreadsheet', slug: 'pdf-to-excel' }, { name: 'JSON Formatter', description: 'Format and validate JSON', slug: 'json-formatter' }]} />
        <FAQ title="CSV Excel Converter FAQ" subtitle="Common questions about CSV and Excel conversion" faqs={[
          { question: 'How do I convert CSV to Excel?', answer: 'Upload your CSV file, select the correct delimiter, and click Convert. Your Excel file downloads instantly.' },
          { question: 'What delimiters does the converter support?', answer: 'We support comma, semicolon, tab, and pipe delimiters. Choose the correct one for your CSV file.' },
          { question: 'Is there a file size limit?', answer: 'File size limit is 50MB. Most spreadsheet files are well under this limit.' },
        ]} />
        <CTABanner />
      </ToolLayout>
    </>
  )
}
