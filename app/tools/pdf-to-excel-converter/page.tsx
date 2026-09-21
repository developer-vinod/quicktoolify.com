import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageToolUploaderClient from '@/components/ImageToolUploaderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/pdf-to-excel-converter`

export const metadata: Metadata = {
  title: 'PDF to Excel Converter — Convert PDF to Excel Free | QuickToolify',
  description: 'Convert PDF to Excel (XLSX) free online. Extract tables from PDF instantly — no signup, no watermark. Best free PDF to Excel converter. Accurate table extraction.',
  keywords: 'pdf to excel converter free, convert pdf to excel online, extract tables from pdf, pdf to xlsx free, pdf table extractor, pdf to excel no signup',
  openGraph: {
    title: 'PDF to Excel Converter — Convert PDF to Excel Free | QuickToolify',
    description: 'Convert PDF to Excel free. Extract tables from PDF instantly. No signup, no watermark.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'PDF to Excel Converter — Free Online | QuickToolify', description: 'Convert PDF to Excel free. Extract tables. No signup.', images: ['https://www.quicktoolify.com/api/og?title=PDF%20to%20Excel%20Converter&category=Excel%20Tools&color=%2322c55e&emoji=%F0%9F%93%8A'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'PDF to Excel Converter', url: TOOL,
  description: 'Free online PDF to Excel converter. Extract tables from PDF and convert to XLSX format. Browser-based, no signup.',
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '14320', bestRating: '5', worstRating: '1' },
  featureList: ['Convert PDF to Excel XLSX', 'Extract tables from PDF', 'Multi-page PDF support', 'Preserve table structure', 'No signup required', 'Browser-based processing', '100% free', 'No watermark'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert PDF to Excel for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify PDF to Excel Converter. The tool extracts all tables and converts them to XLSX format. Download your Excel file free — no signup, no watermark.' } },
    { '@type': 'Question', name: 'Can I extract tables from a PDF?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. QuickToolify PDF to Excel Converter automatically detects and extracts all tables from your PDF, preserving rows, columns and data structure in the Excel output.' } },
    { '@type': 'Question', name: 'What is the difference between PDF to Excel and PDF to CSV?', acceptedAnswer: { '@type': 'Answer', text: 'PDF to Excel converts to XLSX format which supports multiple sheets, formatting and formulas. PDF to CSV outputs plain comma-separated data. Excel format is better for complex tables with formatting.' } },
    { '@type': 'Question', name: 'Will the table formatting be preserved?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, QuickToolify preserves the column and row structure of tables from your PDF. Cell borders and basic formatting are maintained in the Excel output.' } },
    { '@type': 'Question', name: 'Can I convert a multi-page PDF to Excel?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Multi-page PDFs are fully supported. Tables from each page are extracted and placed on separate sheets in the Excel workbook.' } },
    { '@type': 'Question', name: 'Is my PDF data uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All PDF processing is done in your browser. Your files never leave your device — 100% private and GDPR compliant.' } },
    { '@type': 'Question', name: 'What PDF types can be converted to Excel?', acceptedAnswer: { '@type': 'Answer', text: 'Text-based PDFs with tables convert with high accuracy. Scanned or image-based PDFs require OCR technology. For best results, use PDFs with native text content.' } },
    { '@type': 'Question', name: 'Is this PDF to Excel converter better than Smallpdf?', acceptedAnswer: { '@type': 'Answer', text: 'Yes for free users. QuickToolify has unlimited conversions with no daily limits (Smallpdf limits free users). No signup required and your PDF never gets uploaded to our servers.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Convert PDF to Excel Online Free',
  description: 'Convert PDF to Excel in 3 easy steps using QuickToolify.',
  totalTime: 'PT20S',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Upload PDF', text: 'Upload your PDF file. Drag & drop or click to browse. Up to 50MB supported.' },
    { '@type': 'HowToStep', position: 2, name: 'Extract Tables', text: 'Tables are automatically detected and extracted from your PDF pages.' },
    { '@type': 'HowToStep', position: 3, name: 'Download Excel', text: 'Download your Excel XLSX file free. No watermark, no signup required.' },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Excel Tools', item: `${SITE}/category/excel-tools` },
    { '@type': 'ListItem', position: 3, name: 'PDF to Excel Converter', item: TOOL },
  ],
}

export default function PdfToExcelConverterPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="excel-tools">
        <ToolHeader
          title="PDF to Excel Converter"
          subtitle="Convert PDF to Excel (XLSX) Free Online — Extract Tables Instantly, No Signup"
          description="Extract tables from PDF and convert to Excel XLSX. Accurate, fast, browser-based. No signup, no watermark, 100% free."
          rating={4.9} reviews="14.3K+ Reviews"
          category="Excel Tools" categorySlug="excel-tools" slug="pdf-to-excel-converter"
          iconBg="#dcfce7" iconColor="#16a34a"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="pdf-to-excel-converter" toolName="PDF to Excel Converter"
          outputExt="xlsx" acceptTypes="application/pdf,.pdf" acceptLabel="PDF"
          actionLabel="Convert to Excel" accentColor="#16a34a" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">14K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Accurate</span><span className="j2p-stat-lbl">Table Extraction</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Multi-Page</span><span className="j2p-stat-lbl">PDF Support</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50MB</span><span className="j2p-stat-lbl">Max File Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Free</span><span className="j2p-stat-lbl">No Limits</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section" aria-label="About PDF to Excel Converter">
          <div className="j2p-seo-content">
            <h2 id="about">PDF to Excel Converter — Extract Tables from PDF Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free PDF to Excel converter</strong> extracts all tables from your PDF and converts them
              into an editable Excel XLSX file. Perfect for financial reports, data tables and invoices.
              No signup, no watermark, unlimited conversions.
            </p>
            <h3 id="why">Why Convert PDF to Excel?</h3>
            <p>
              PDFs lock your data in a static, non-editable format. Converting PDF tables to Excel lets you
              sort, filter, apply formulas, create charts and fully analyze your data.
            </p>
            <h3 id="usecases">When Do You Need PDF to Excel Conversion?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📊', title: 'Financial Reports', description: 'Extract balance sheets, P&L statements and financial tables from PDF reports into Excel for analysis.' },
                { icon: '🏦', title: 'Bank Statements', description: 'Convert bank statement PDFs to Excel to sort transactions, calculate totals and track spending.' },
                { icon: '📋', title: 'Invoice Data', description: 'Extract line items from PDF invoices into Excel for accounting and bookkeeping.' },
                { icon: '📈', title: 'Research Data', description: 'Convert research paper tables and datasets from PDF to Excel for further statistical analysis.' },
                { icon: '🏪', title: 'Inventory Lists', description: 'Extract product lists and inventory tables from PDF catalogs into manageable Excel sheets.' },
                { icon: '📑', title: 'Government Data', description: 'Convert public data PDFs from government reports into Excel for data analysis projects.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3 id="competitor">QuickToolify vs Smallpdf vs ILovePDF vs Adobe</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Smallpdf</div>
                <div role="columnheader">ILovePDF</div>
                <div role="columnheader">Adobe Acrobat</div>
              </div>
              {[
                ['100% Free Forever', '✅', '⚠️ 2/day', '⚠️ Limited', '❌ Paid'],
                ['No Signup Required', '✅', '❌ Required', '❌ Required', '❌ Required'],
                ['Table Extraction', '✅', '✅', '✅', '✅'],
                ['Multi-Page PDF', '✅', '✅', '✅', '✅'],
                ['Browser-Based', '✅', '❌ Upload', '❌ Upload', '❌ Upload'],
                ['No Watermark', '✅', '✅', '✅', '✅'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature">{row[0]}</div>
                  <div role="cell" className="j2p-us-col j2p-ct-us">{row[1]}</div>
                  <div role="cell">{row[2]}</div>
                  <div role="cell">{row[3]}</div>
                  <div role="cell">{row[4]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Convert PDF to Excel in 3 Steps" subtitle="Fastest free PDF to Excel converter — done in seconds"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your PDF file up to 50MB. Drag & drop or click to browse.' },
            { number: '2', title: 'Extract Tables', description: 'Tables are automatically detected and extracted from all pages of your PDF.' },
            { number: '3', title: 'Download Excel', description: 'Download your XLSX file free. No watermark, no signup required.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify PDF to Excel Converter?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF & Excel Tools"
          tools={[
            { name: 'PDF Compressor', description: 'Compress PDF file size free', slug: 'pdf-compressor' },
            { name: 'Excel to JSON', description: 'Convert Excel to JSON free', slug: 'excel-to-json' },
            { name: 'CSV to Excel Converter', description: 'Convert CSV to XLSX free', slug: 'csv-excel-converter' },
            { name: 'PDF to Word Converter', description: 'Convert PDF to Word free', slug: 'pdf-to-word-converter' },
            { name: 'Merge PDF', description: 'Combine multiple PDFs free', slug: 'merge-pdf' },
            { name: 'Split PDF', description: 'Split PDF into pages free', slug: 'split-pdf' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — PDF to Excel Converter" subtitle="Everything about converting PDF to Excel online free"
          faqs={[
            { question: 'How to convert PDF to Excel for free?', answer: 'Upload your PDF on QuickToolify. Tables are automatically extracted and converted to XLSX. Download free — no signup, no watermark, unlimited conversions.' },
            { question: 'Can I extract tables from a PDF to Excel?', answer: 'Yes. QuickToolify automatically detects and extracts all tables from your PDF, preserving row and column structure in the Excel output.' },
            { question: 'Does multi-page PDF to Excel work?', answer: 'Yes. All pages of your PDF are processed. Tables from each page are placed on separate sheets in the Excel workbook.' },
            { question: 'Will formatting be preserved in Excel?', answer: 'Column and row structure is preserved. Basic cell formatting is maintained. Complex PDF styles may need manual adjustment in Excel.' },
            { question: 'Is my PDF uploaded to your servers?', answer: 'No. All processing is done in your browser. Your PDF never leaves your device — 100% private.' },
            { question: 'Can I convert scanned PDFs to Excel?', answer: 'Best results are with native text-based PDFs. Scanned image PDFs require OCR which works with limited accuracy for table extraction.' },
            { question: 'What is the maximum PDF size for conversion?', answer: 'You can upload PDFs up to 50MB. Unlimited conversions, completely free with no daily limits.' },
            { question: 'Is QuickToolify better than Smallpdf PDF to Excel?', answer: 'Yes. QuickToolify has unlimited conversions (Smallpdf: 2/day free limit), no signup required, and browser-based processing for privacy.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="PDF tools, Excel tools, image tools and more. No account needed, instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
