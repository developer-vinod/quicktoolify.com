import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import PivotTableGeneratorClient from '@/components/PivotTableGeneratorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/pivot-table-generator`

export const metadata: Metadata = {
  title: 'Pivot Table Generator â€” Create Pivot Tables from CSV Free Online | QuickToolify',
  description: 'Free Pivot Table Generator Online â€” Create pivot tables from CSV data instantly. Summarize and analyze data by categories and dimensions. No Excel needed. No signup, 100% free.',
  keywords: 'pivot table generator online, create pivot table, data summarization tool, pivot table maker, csv pivot table, online data analysis',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Pivot Table Generator â€” Create Pivot Tables from CSV Free',
    description: 'Create pivot tables from CSV data. Summarize and analyze by categories. No Excel needed. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png', width: 1200, height: 630, alt: 'Pivot Table Generator â€” QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Pivot Table Generator Free | QuickToolify', description: 'Create pivot tables from CSV data. No Excel needed. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Pivot Table Generator', url: TOOL, applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '6100', bestRating: '5', worstRating: '1' }, description: 'Free online pivot table generator. Create pivot tables from CSV data. No Excel needed. Summarize by categories and dimensions instantly.' }

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is a pivot table?', acceptedAnswer: { '@type': 'Answer', text: 'A pivot table reshapes and summarizes data by grouping rows into categories and aggregating numeric values (sum, count, average). Great for finding patterns in large datasets.' } },
    { '@type': 'Question', name: 'How do I create a pivot table online from CSV?', acceptedAnswer: { '@type': 'Answer', text: 'Upload or paste your CSV data, select the row field (category to group by), column field and value field, then click Generate. The pivot table is created instantly.' } },
    { '@type': 'Question', name: 'What aggregation methods are supported?', acceptedAnswer: { '@type': 'Answer', text: 'Sum, Count, Average, Min and Max aggregations are supported. Sum is the default and most commonly used.' } },
    { '@type': 'Question', name: 'What CSV format is required?', acceptedAnswer: { '@type': 'Answer', text: 'Standard CSV with headers in the first row. Each column becomes a selectable field for rows, columns or values in the pivot.' } },
    { '@type': 'Question', name: 'Can I export the pivot table?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” copy the pivot table or export it as CSV for further use in Excel or Google Sheets.' } },
    { '@type': 'Question', name: 'Is this pivot table generator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” 100% free forever. No account, no row limits, no watermark.' } },
  ],
}

const howToSchema = { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Create a Pivot Table Online Free', totalTime: 'PT30S', step: [{ '@type': 'HowToStep', position: 1, name: 'Upload or Paste CSV', text: 'Upload your CSV file or paste CSV data directly.' }, { '@type': 'HowToStep', position: 2, name: 'Select Fields', text: 'Choose row field (group by), column field and value field. Pick aggregation method.' }, { '@type': 'HowToStep', position: 3, name: 'Generate & Export', text: 'Click Generate Pivot. View the summarized table and export as CSV.' }] }

const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'File Tools', item: `${SITE}/category/file-tools` }, { '@type': 'ListItem', position: 3, name: 'Pivot Table Generator', item: TOOL }] }

export default function PivotTableGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          title="Pivot Table Generator"
          subtitle="Create Pivot Tables from CSV Data Free Online"
          description="Summarize and analyze CSV data with pivot tables â€” no Excel required. Group by categories, aggregate values (sum, count, avg). Export results as CSV. No signup, 100% free."
          rating={4.7} reviews="6.1K+ Reviews"
          category="File Tools" categorySlug="file-tools" slug="pivot-table-generator"
          iconBg="#ede9fe" iconColor="#7c3aed"
        />
        <SimpleAdSlots position="top" />
        <PivotTableGeneratorClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About pivot-table-generator">
          <div className="j2p-seo-content">
            <h2 id="about">Pivot Table Generator â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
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

                <HowItWorks
          title="How to Create a Pivot Table in 3 Steps"
          subtitle="Instant analysis â€” no Excel needed"
          steps={[
            { number: '1', title: 'Upload or Paste CSV', description: 'Upload your CSV file or paste CSV data. First row must be headers.' },
            { number: '2', title: 'Select Row, Column & Value Fields', description: 'Choose which field to group by (rows), which to pivot (columns) and which numeric field to aggregate.' },
            { number: '3', title: 'Generate & Export', description: 'Click Generate Pivot. View the summary table and export as CSV for Excel or reporting.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Pivot Table Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Data & Excel Tools"
          tools={[
            { name: 'Excel to JSON', description: 'Convert Excel data to JSON format', slug: 'excel-to-json' },
            { name: 'CSV to Excel Converter', description: 'Convert CSV to XLSX format', slug: 'csv-excel-converter' },
            { name: 'Excel Formula Builder', description: 'Build Excel formulas easily', slug: 'excel-formula-builder' },
            { name: 'JSON Formatter', description: 'Format and validate JSON', slug: 'json-formatter' },
            { name: 'Data Validator', description: 'Validate data format online', slug: 'data-validator' },
            { name: 'Column Calculator', description: 'Sum and analyze column data', slug: 'column-calculator' },
          ]}
        />
        <FAQ
          title="Pivot Table Generator â€” Frequently Asked Questions"
          faqs={[
            { question: 'What is a pivot table?', answer: 'Groups and summarizes data by categories, aggregating numeric values (sum, count, avg). Great for finding patterns.' },
            { question: 'How do I create a pivot table from CSV?', answer: 'Upload CSV, select row/column/value fields, click Generate. Instant pivot table.' },
            { question: 'What aggregations are supported?', answer: 'Sum, Count, Average, Min and Max. Sum is the default.' },
            { question: 'What CSV format is required?', answer: 'Standard CSV with headers in the first row. Each column becomes a selectable field.' },
            { question: 'Can I export the pivot?', answer: 'Yes â€” copy or export as CSV for Excel or Google Sheets.' },
            { question: 'Is it free?', answer: '100% free. No account, no row limits, no watermark.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Data tools, Excel tools, developer tools and more â€” 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
