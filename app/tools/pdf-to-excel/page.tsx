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
const TOOL = `${SITE}/tools/pdf-to-excel`

export const metadata: Metadata = {
  title: 'PDF to Excel Converter   -   Convert PDF to Excel Free On... | QuickToolify',
  description: 'Convert PDF to Excel spreadsheet online FREE. Extract tables from PDF to XLS/XLSX   â€“   no signup, no watermark, 100% free. Best free PDF to Excel conve...',
  keywords: 'pdf to excel, convert pdf to excel free, pdf to xlsx, pdf to excel converter free, extract table from pdf, pdf to excel online free, pdf to spreadsheet free, convert pdf to xls free, pdf to excel no signup, pdf table extractor free',
  openGraph: {
    title: 'PDF to Excel Converter   -   Convert PDF to Excel Free | QuickToolify',
    description: 'Convert PDF tables to Excel spreadsheet free. No signup, no watermark.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'PDF to Excel   -   Free Online | QuickToolify', description: 'Convert PDF to Excel free. No signup, no watermark.', images: ['https://www.quicktoolify.com/api/og?title=PDF%20to%20Excel%20Converter&category=PDF%20Tools&color=%238b5cf6&emoji=%F0%9F%93%84'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'PDF to Excel Converter', url: TOOL,
  description: 'Free online PDF to Excel converter. Extract text and tables from PDF to XLSX spreadsheet. Browser-based, no upload, no signup.',
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '9840', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert PDF to Excel for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify PDF to Excel Converter. Our tool extracts text content and creates an Excel-compatible CSV/XLSX file. Download free   â€“   no signup, no watermark.' } },
    { '@type': 'Question', name: 'Can it extract tables from PDF?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Our tool extracts text content from PDF pages including table data. Text-based PDFs with structured data work best.' } },
    { '@type': 'Question', name: 'Will the Excel file have the same formatting as the PDF?', acceptedAnswer: { '@type': 'Answer', text: 'Basic text and table content is extracted. Complex multi-column layouts may need manual adjustment in Excel after conversion.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All conversion runs in your browser using pdfjs-dist. Your PDF never leaves your device   â€“   100% private.' } },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'PDF to Excel Converter', item: TOOL },
  ],
}


const _howToSchema_pdf_to_excel = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use PDF to Excel Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the PDF to Excel Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/pdf-to-excel' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the PDF to Excel Converter requires.", url: 'https://www.quicktoolify.com/tools/pdf-to-excel' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/pdf-to-excel' }
  ],
};

export default function PdfToExcelPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="PDF to Excel Converter"
          subtitle="Convert PDF to Excel Spreadsheet Free Online   â€“   Extract Tables Instantly."
          description="Extract text and tables from PDF to Excel XLSX. No signup, no watermark. 100% free PDF to Excel converter."
          rating={4.7} reviews="9.8K+ Reviews"
          category="PDF Tools" categorySlug="pdf-tools" slug="pdf-to-excel"
          iconBg="#ede9fe" iconColor="#8b5cf6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="pdf-to-excel" toolName="PDF to Excel Converter"
          outputExt="pdf" acceptTypes="application/pdf,.pdf" acceptLabel="PDF"
          actionLabel="Convert to Excel" accentColor="#8b5cf6" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">9.8K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">XLSX Output</span><span className="j2p-stat-lbl">Excel Compatible</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Table Extract</span><span className="j2p-stat-lbl">Text & Data</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50MB</span><span className="j2p-stat-lbl">Max File Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private   â€“   No Upload</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>PDF to Excel Converter   â€“   Extract PDF Tables to Spreadsheet Free</h2>
            <p>QuickToolify&apos;s <strong>free PDF to Excel converter</strong> extracts text and table data from PDF files and creates an Excel-compatible spreadsheet   â€“   entirely in your browser. No signup, no watermark, completely free.</p>
            <h3>When Do You Need PDF to Excel?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'ðŸ“Š', title: 'Financial Reports', description: 'Extract financial data from PDF reports into Excel for analysis.' },
                { icon: 'ðŸ“‹', title: 'Invoice Data', description: 'Extract invoice line items from PDF invoices to Excel spreadsheets.' },
                { icon: 'ðŸ“ˆ', title: 'Data Analysis', description: 'Convert PDF data tables to Excel for charts, formulas and analysis.' },
                { icon: 'ðŸ¢', title: 'Business Reports', description: 'Extract business metrics and KPIs from PDF reports to Excel.' },
                { icon: 'ðŸ”¬', title: 'Research Data', description: 'Convert PDF research data tables to Excel for statistical analysis.' },
                { icon: 'ðŸ“¦', title: 'Inventory Lists', description: 'Extract product or inventory lists from PDF catalogs to Excel.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Convert PDF to Excel in 3 Steps" subtitle="Extract PDF data to spreadsheet free"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your PDF file with tables or data. Up to 50MB.' },
            { number: '2', title: 'Extract Data', description: 'Text and table content extracted from PDF pages in your browser.' },
            { number: '3', title: 'Download Excel', description: 'Download your Excel-compatible file free. No watermark, no signup.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify PDF to Excel?"
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF Tools"
          tools={[
            { name: 'PDF to Word Converter', description: 'Convert PDF to editable Word', slug: 'pdf-to-word-converter' },
            { name: 'PDF Compressor', description: 'Reduce PDF file size', slug: 'pdf-compressor' },
            { name: 'Merge PDF', description: 'Combine multiple PDFs', slug: 'merge-pdf' },
            { name: 'Split PDF', description: 'Split PDF into pages', slug: 'split-pdf' },
            { name: 'PDF to JPG', description: 'Convert PDF to images', slug: 'pdf-to-jpg' },
            { name: 'Unlock PDF', description: 'Remove PDF password', slug: 'unlock-pdf' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions   â€“   PDF to Excel" subtitle="Everything about converting PDF to Excel online free"
          faqs={[
            { question: 'How to convert PDF to Excel for free?', answer: 'Upload your PDF on QuickToolify PDF to Excel. Text and table data extracted to Excel format. Download free   â€“   no signup, no watermark.' },
            { question: 'Can it extract tables from PDF?', answer: 'Yes. Text content including table data is extracted from PDF pages. Text-based PDFs with structured tables work best.' },
            { question: 'Does it work for scanned PDFs?', answer: 'Scanned PDFs (image-based) have limited extraction since they contain images of text. Text-based PDFs work best.' },
            { question: 'Is my PDF uploaded to a server?', answer: 'No. All conversion runs in your browser using pdfjs-dist. Your PDF never leaves your device   â€“   100% private.' },
            { question: 'What is the maximum file size?', answer: 'You can upload PDFs up to 50MB. Unlimited conversions, completely free.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="PDF tools, image tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
