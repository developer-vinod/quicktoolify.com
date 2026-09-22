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


const _faqSchema_excel_to_json = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Excel to JSON Converter?", acceptedAnswer: { '@type': 'Answer', text: "The Excel to JSON Converter is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Excel to JSON Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Excel to JSON Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Excel to JSON Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Excel to JSON Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Excel to JSON Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Excel to JSON Converter is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Excel to JSON Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Excel to JSON Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_excel_to_json = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Excel to JSON Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Excel to JSON Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/excel-to-json' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Excel to JSON Converter requires.", url: 'https://www.quicktoolify.com/tools/excel-to-json' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/excel-to-json' }
  ],
};

const _breadcrumbSchema_excel_to_json = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Excel Tools", item: 'https://www.quicktoolify.com/category/excel-tools' },
    { '@type': 'ListItem', position: 3, name: "Excel to JSON Converter", item: 'https://www.quicktoolify.com/tools/excel-to-json' },
  ],
};

export default function ExcelToJsonPage() {
  return (
    <>>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <ToolLayout activeCategorySlug="excel-tools">
        <ToolHeader title="Excel to JSON Converter" subtitle="Convert XLSX & CSV to JSON instantly in your browser" description="Convert Excel spreadsheets to JSON arrays. No upload, instant download." category="Excel Tools" categorySlug="excel-tools" slug="excel-to-json" iconBg="#dcfce7" iconColor="#16a34a" />
        <SimpleAdSlots position="top" />
        <ExcelToJsonClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">XLSX</span><span className="j2p-stat-lbl">to JSON</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All</span><span className="j2p-stat-lbl">Sheets Supported</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Copy</span><span className="j2p-stat-lbl">& Download</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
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
