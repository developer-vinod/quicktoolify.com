import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import JSONToCSVConverterClient from '@/components/JSONToCSVConverterClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/json-to-csv-converter`

export const metadata: Metadata = {
  title: 'JSON to CSV Converter â€” Convert JSON to CSV Spreadsheet Free Online | QuickToolify',
  description: 'Free JSON to CSV Converter â€” Convert JSON arrays to CSV spreadsheet format instantly. Export JSON data to Excel-compatible CSV. Handles nested objects. No signup, 100% free.',
  keywords: 'json to csv converter, convert json to csv online free, json array to csv, json data to spreadsheet, json csv export, json to excel csv',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'JSON to CSV Converter â€” Convert JSON to CSV Free Online',
    description: 'Convert JSON arrays to CSV instantly. Excel-compatible output. Handles nested objects. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png', width: 1200, height: 630, alt: 'JSON to CSV Converter â€” QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'JSON to CSV Converter Free | QuickToolify', description: 'Convert JSON arrays to CSV instantly. Excel-compatible. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'JSON to CSV Converter', url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '11800', bestRating: '5', worstRating: '1' }, description: 'Free online JSON to CSV converter. Convert JSON arrays to CSV spreadsheet format. Excel-compatible output. Handles nested objects.' }

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How do I convert JSON to CSV online?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your JSON array into the editor and click Convert to CSV. The tool generates a CSV with headers from JSON keys and rows from each object in the array.' } },
    { '@type': 'Question', name: 'What JSON structure is required?', acceptedAnswer: { '@type': 'Answer', text: 'Input should be a JSON array of objects: [{"key": "value"}, ...]. Each object becomes a row in the CSV. All object keys become column headers.' } },
    { '@type': 'Question', name: 'Can I open the CSV in Excel?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” the generated CSV is fully Excel-compatible. Open it directly in Microsoft Excel, Google Sheets or LibreOffice Calc.' } },
    { '@type': 'Question', name: 'How are nested JSON objects handled?', acceptedAnswer: { '@type': 'Answer', text: 'Nested objects are flattened using dot notation (e.g., address.city). For deeply nested structures, consider flattening JSON first for cleaner CSV output.' } },
    { '@type': 'Question', name: 'What about special characters and commas in values?', acceptedAnswer: { '@type': 'Answer', text: 'Values containing commas, quotes or newlines are automatically wrapped in double quotes per CSV RFC 4180 standard. Your data remains intact.' } },
    { '@type': 'Question', name: 'Is this JSON to CSV converter free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” 100% free forever. No account, no file size limits, no watermark.' } },
  ],
}

const howToSchema = { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Convert JSON to CSV Online Free', totalTime: 'PT20S', step: [{ '@type': 'HowToStep', position: 1, name: 'Paste JSON', text: 'Paste your JSON array into the editor.' }, { '@type': 'HowToStep', position: 2, name: 'Click Convert', text: 'Press Convert to CSV. Instant conversion with proper headers.' }, { '@type': 'HowToStep', position: 3, name: 'Download CSV', text: 'Copy the CSV or download as a .csv file ready for Excel or Google Sheets.' }] }

const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` }, { '@type': 'ListItem', position: 3, name: 'JSON to CSV Converter', item: TOOL }] }

export default function JsonToCsvConverterPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader
          title="JSON to CSV Converter"
          subtitle="Convert JSON Arrays to CSV Spreadsheet Free Online"
          description="Convert JSON data to Excel-compatible CSV instantly. Auto-generates headers from JSON keys. Handles nested objects. Download and open in Excel or Google Sheets. No signup, free."
          rating={4.8} reviews="11.8K+ Reviews"
          category="Developer Tools" categorySlug="developer-tools" slug="json-to-csv-converter"
          iconBg="#dbeafe" iconColor="#2563eb"
        />
        <SimpleAdSlots position="top" />
        <JSONToCSVConverterClient />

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

        <section className="j2p-seo-section" aria-label="About json-to-csv-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Json To Csv Converter â€” Free Online Tool</h2>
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
          title="How to Convert JSON to CSV in 3 Steps"
          subtitle="Instant â€” Excel-compatible output"
          steps={[
            { number: '1', title: 'Paste Your JSON', description: 'Paste your JSON array into the editor. Format: [{"key": "value"}, ...]' },
            { number: '2', title: 'Click Convert', description: 'Press Convert to CSV. Headers auto-generated from JSON keys, each object becomes a row.' },
            { number: '3', title: 'Download or Copy', description: 'Download the .csv file or copy and paste directly into Excel or Google Sheets.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify JSON to CSV Converter?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Data Converter Tools"
          tools={[
            { name: 'JSON Formatter', description: 'Format and validate JSON online', slug: 'json-formatter' },
            { name: 'CSV to JSON Converter', description: 'Convert CSV data to JSON', slug: 'csv-to-json-converter' },
            { name: 'Excel to JSON', description: 'Convert Excel spreadsheet to JSON', slug: 'excel-to-json' },
            { name: 'CSV to Excel Converter', description: 'Convert CSV to XLSX format', slug: 'csv-excel-converter' },
            { name: 'XML to JSON', description: 'Convert XML to JSON format', slug: 'xml-to-json' },
            { name: 'YAML to JSON Converter', description: 'Convert YAML to JSON', slug: 'yaml-to-json-converter' },
          ]}
        />
        <FAQ
          title="JSON to CSV Converter â€” Frequently Asked Questions"
          faqs={[
            { question: 'How do I convert JSON to CSV online?', answer: 'Paste JSON array, click Convert. Headers from JSON keys, rows from each object. Instant CSV output.' },
            { question: 'What JSON structure is required?', answer: 'JSON array of objects: [{"key": "value"}, ...]. Each object = one CSV row.' },
            { question: 'Can I open the CSV in Excel?', answer: 'Yes â€” fully Excel-compatible. Open directly in Excel, Google Sheets or LibreOffice.' },
            { question: 'How are nested objects handled?', answer: 'Flattened using dot notation (address.city). For complex nesting, flatten JSON first.' },
            { question: 'What about special characters?', answer: 'Values with commas, quotes or newlines are auto-quoted per CSV RFC 4180 standard.' },
            { question: 'Is it free?', answer: '100% free. No account, no size limits, no watermark.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Developer tools, data converters, file tools and more â€” 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
