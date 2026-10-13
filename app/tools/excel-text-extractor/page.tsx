import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ExcelTextExtractorClient from '@/components/ExcelTextExtractorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/excel-text-extractor`

export const metadata: Metadata = {
  title: 'Excel Text Extractor â€” Extract Text from Excel & CSV Free Online | QuickToolify',
  description: 'Free Excel Text Extractor â€” Extract all text content from Excel XLSX and CSV files online. Get plain text output from spreadsheet data instantly. No signup, no watermark, 100% free.',
  keywords: 'excel text extractor, extract text from excel, excel to text online, xlsx text extractor, spreadsheet text converter, excel content extractor',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Excel Text Extractor â€” Extract Text from Excel Free Online',
    description: 'Extract all text from Excel XLSX and CSV files instantly. Plain text output. No signup, 100% free.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png', width: 1200, height: 630, alt: 'Excel Text Extractor â€” QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Excel Text Extractor Free | QuickToolify', description: 'Extract text from Excel/CSV files instantly. Plain text output. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Excel Text Extractor', url: TOOL, applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '5600', bestRating: '5', worstRating: '1' }, description: 'Free online Excel text extractor. Extract all text from XLSX and CSV files. Get plain text output instantly.' }

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How do I extract text from an Excel file online?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your Excel XLSX or CSV file and click Extract. All text content is pulled out as plain text that you can copy or download.' } },
    { '@type': 'Question', name: 'What file formats are supported?', acceptedAnswer: { '@type': 'Answer', text: 'Excel XLSX files and CSV (comma-separated values) files are both supported for text extraction.' } },
    { '@type': 'Question', name: 'Does it extract from multiple sheets?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” for XLSX files with multiple sheets, text is extracted from all sheets and clearly labeled by sheet name.' } },
    { '@type': 'Question', name: 'Is the output formatted or plain text?', acceptedAnswer: { '@type': 'Answer', text: 'Output is plain text with cell values separated. Perfect for importing into text editors, NLP tools or content management systems.' } },
    { '@type': 'Question', name: 'Is my spreadsheet data secure?', acceptedAnswer: { '@type': 'Answer', text: 'All processing runs entirely in your browser. Your file is never uploaded to any server. 100% private and GDPR compliant.' } },
    { '@type': 'Question', name: 'Is this Excel text extractor free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” 100% free forever. No account, no file size limits, no watermark.' } },
  ],
}

const howToSchema = { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Extract Text from Excel Online Free', totalTime: 'PT20S', step: [{ '@type': 'HowToStep', position: 1, name: 'Upload Excel File', text: 'Upload your XLSX or CSV file by dragging it in or clicking to browse.' }, { '@type': 'HowToStep', position: 2, name: 'Click Extract', text: 'Press Extract Text to pull all text content from the spreadsheet.' }, { '@type': 'HowToStep', position: 3, name: 'Copy or Download', text: 'Copy the extracted plain text or download it as a .txt file.' }] }

const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'File Tools', item: `${SITE}/category/file-tools` }, { '@type': 'ListItem', position: 3, name: 'Excel Text Extractor', item: TOOL }] }

export default function ExcelTextExtractorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          title="Excel Text Extractor"
          subtitle="Extract Text from Excel & CSV Files Free Online"
          description="Extract all text content from XLSX and CSV files instantly. Get clean plain text output from spreadsheet data. Browser-based â€” no server upload, 100% private. No signup, free."
          rating={4.7} reviews="5.6K+ Reviews"
          category="File Tools" categorySlug="file-tools" slug="excel-text-extractor"
          iconBg="#ede9fe" iconColor="#7c3aed"
        />
        <SimpleAdSlots position="top" />
        <ExcelTextExtractorClient />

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

        <section className="j2p-seo-section" aria-label="About excel-text-extractor">
          <div className="j2p-seo-content">
            <h2 id="about">Excel Text Extractor â€” Free Online Tool</h2>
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
          title="How to Extract Text from Excel in 3 Steps"
          subtitle="Instant â€” browser-based, no upload"
          steps={[
            { number: '1', title: 'Upload Excel or CSV', description: 'Drag & drop or click to upload your XLSX or CSV file. All processing happens in your browser.' },
            { number: '2', title: 'Click Extract Text', description: 'Press Extract. All text from every cell and sheet is pulled out instantly.' },
            { number: '3', title: 'Copy or Download', description: 'Copy the plain text to clipboard or download as a .txt file.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Excel Text Extractor?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free File & Data Tools"
          tools={[
            { name: 'Excel to JSON', description: 'Convert Excel data to JSON format', slug: 'excel-to-json' },
            { name: 'CSV to Excel Converter', description: 'Convert CSV to XLSX format', slug: 'csv-excel-converter' },
            { name: 'Excel Formula Builder', description: 'Build Excel formulas easily', slug: 'excel-formula-builder' },
            { name: 'PDF to Excel', description: 'Extract tables from PDF to Excel', slug: 'pdf-to-excel' },
            { name: 'JSON to CSV Converter', description: 'Convert JSON arrays to CSV', slug: 'json-to-csv-converter' },
            { name: 'Data Validator', description: 'Validate data formats online', slug: 'data-validator' },
          ]}
        />
        <FAQ
          title="Excel Text Extractor â€” Frequently Asked Questions"
          faqs={[
            { question: 'How do I extract text from Excel online?', answer: 'Upload your XLSX or CSV, click Extract. All cell text is pulled out as plain text instantly.' },
            { question: 'What formats are supported?', answer: 'Excel XLSX files and CSV files are both supported.' },
            { question: 'Does it extract from multiple sheets?', answer: 'Yes â€” extracts from all sheets in XLSX files, labeled by sheet name.' },
            { question: 'Is the output plain text?', answer: 'Yes â€” plain text with cell values separated. Perfect for text editors, NLP or CMS import.' },
            { question: 'Is my data secure?', answer: 'Completely. All processing runs in your browser â€” never sent to any server.' },
            { question: 'Is it free?', answer: '100% free. No account, no size limits, no watermark.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="File tools, Excel tools, PDF tools and more â€” 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
