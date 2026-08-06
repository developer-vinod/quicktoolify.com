import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import ExcelToJsonClient from './exceltojsonclient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/excel-to-json`

export const metadata: Metadata = {
  title: 'Excel to JSON Converter   -   Convert XLSX to JSON Free | QuickToolify',
  description: 'Convert Excel spreadsheets to JSON arrays in your browser. Support for XLSX, XLS and CSV. Download JSON instantly.',
  keywords: 'excel to json, xlsx to json, convert excel to json, excel json converter, xls to json',
  alternates: { canonical: TOOL },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Excel to JSON Converter', url: TOOL,
  description: 'Convert Excel spreadsheets to JSON arrays in your browser. Support for XLSX, XLS and CSV. Download JSON instantly.',
  applicationCategory: 'DeveloperTool', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function ExcelToJsonPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <ToolLayout activeCategorySlug="excel-tools">
        <ToolHeader title="Excel to JSON Converter" subtitle="Convert XLSX & CSV to JSON instantly in your browser" description="Convert Excel spreadsheets to JSON arrays. No upload, instant download." category="Excel Tools" categorySlug="excel-tools" slug="excel-to-json" iconBg="#dcfce7" iconColor="#16a34a" />
        <SimpleAdSlots position="top" />
        <ExcelToJsonClient />
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Excel to JSON Converter   –   Fast, Private & Free</h2>
            <p>Convert Excel (.xlsx/.xls) or CSV files to structured JSON in your browser. Perfect for developers, analysts and automation workflows.</p>
          </div>
        </section>
        <HowItWorks title="How to Convert Excel to JSON in 2 Steps" subtitle="No signup, no upload" steps={[{ number: '1', title: 'Upload File', description: 'Choose your .xlsx, .xls or .csv file.' }, { number: '2', title: 'Download JSON', description: 'Inspect and download the generated JSON file.' }]} />
        <SimpleAdSlots position="middle" />

        <WhyChoose title="Why Use QuickToolify Excel to JSON" />
        <RelatedTools title="Related Tools" tools={[{ name: 'CSV to Excel', description: 'Convert CSV ↔ Excel', slug: 'csv-excel-converter' }, { name: 'JSON Formatter', description: 'Format and validate JSON', slug: 'json-formatter' }]} />
        <FAQ title="Excel to JSON   –   FAQ" subtitle="Common questions" faqs={[{ question: 'Does my file leave my computer?', answer: 'No. Conversion happens in your browser when possible. For XLSX support we use the SheetJS library in the browser.' }]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 200+ Free Tools" subtitle="Fast, private, useful" ctaText="Browse Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
