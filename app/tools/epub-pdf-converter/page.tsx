import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import EpubPdfClient from './EpubPdfClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/epub-pdf-converter`

export const metadata: Metadata = {
  title: 'EPUB to PDF & PDF to EPUB Converter   -   Free E-book Con... | QuickToolify',
  description:
    'Convert EPUB e-books to PDF or PDF to EPUB online free. High-quality conversion, no signup, no uploads. Perfect for Kindle, e-readers, and digital reading.',
  keywords: 'epub to pdf, pdf to epub, convert epub to pdf, ebook converter, e-book pdf',
  openGraph: {
    title: 'EPUB to PDF & PDF to EPUB Converter   -   Free Online',
    description: 'Convert e-books between EPUB and PDF formats instantly. No uploads, no signup required.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=EPUB%20to%20PDF%20%26%20PDF%20to%20EPUB%20Converter&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'EPUB to PDF & PDF to EPUB Converter â€” Free Online Tool at QuickToolify' }],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'EPUB to PDF & PDF to EPUB Converter',
  description: 'Free converter for EPUB e-books and PDF documents. Convert between formats in seconds.',
  url: TOOL,
  applicationCategory: 'UtilityApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}


const _faqSchema_epub_pdf_converter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the EPUB to PDF & PDF to EPUB Converter?", acceptedAnswer: { '@type': 'Answer', text: "The EPUB to PDF & PDF to EPUB Converter is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the EPUB to PDF & PDF to EPUB Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The EPUB to PDF & PDF to EPUB Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the EPUB to PDF & PDF to EPUB Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the EPUB to PDF & PDF to EPUB Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the EPUB to PDF & PDF to EPUB Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The EPUB to PDF & PDF to EPUB Converter is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the EPUB to PDF & PDF to EPUB Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the EPUB to PDF & PDF to EPUB Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_epub_pdf_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use EPUB to PDF & PDF to EPUB Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the EPUB to PDF & PDF to EPUB Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/epub-pdf-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the EPUB to PDF & PDF to EPUB Converter requires.", url: 'https://www.quicktoolify.com/tools/epub-pdf-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/epub-pdf-converter' }
  ],
};

const _breadcrumbSchema_epub_pdf_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Online Tools", item: 'https://www.quicktoolify.com/category/file-converters' },
    { '@type': 'ListItem', position: 3, name: "EPUB to PDF & PDF to EPUB Converter", item: 'https://www.quicktoolify.com/tools/epub-pdf-converter' },
  ],
};

export default function EpubPdfConverterPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <ToolLayout activeCategorySlug="file-converters">
        <ToolHeader
          title="EPUB to PDF & PDF to EPUB Converter"
          subtitle="Convert E-Books Between Formats   â€“   Free & Instant"
          description="Convert EPUB e-books to PDF or PDF documents to EPUB format directly in your browser. Perfect for reading on any device."
          rating={4.7}
          reviews="1.8K+ Reviews"
          category="File Converters"
          categorySlug="file-converters"
          slug="epub-pdf-converter"
          iconBg="#fee2e2"
          iconColor="#f59e0b"
        />

        <SimpleAdSlots position="top" />

        <EpubPdfClient />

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

        <section className="j2p-seo-section" aria-label="About epub-pdf-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Epub Pdf Converter â€” Free Online Tool</h2>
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

        <HowItWorks />

        <HowItWorks
          title="Convert EPUB â†” PDF in 3 Steps"
          subtitle="Fast e-book format conversion"
          steps={[
            { number: '1', title: 'Upload E-Book', description: 'Choose your EPUB or PDF file from your device.' },
            { number: '2', title: 'Instant Conversion', description: 'Your file is converted instantly in the browser.' },
            { number: '3', title: 'Download', description: 'Save your converted EPUB or PDF   â€“   no signup needed.' },
          ]}
        />

        <SimpleAdSlots position="middle" />


        <WhyChoose title="Why QuickToolify EPUB PDF Converter is #1" />
        <RelatedTools title="More Conversion Tools" tools={[{ name: 'PDF to Image', description: 'Convert PDF pages to images', slug: 'pdf-to-image' }, { name: 'Image to PDF', description: 'Convert images to PDF', slug: 'image-to-pdf' }]} />
        <FAQ title="EPUB PDF Converter FAQ" subtitle="Common questions about e-book conversion" faqs={[
          { question: 'How do I convert EPUB to PDF?', answer: 'Upload your EPUB file and click Convert. The tool creates a PDF in your browser instantly.' },
          { question: 'What e-readers support EPUB?', answer: 'EPUB is supported by most e-readers including Kindle, Kobo, Apple Books, and all major apps.' },
          { question: 'Is there a file size limit?', answer: 'The maximum file size is 100MB, which covers most e-books.' },
        ]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  )
}
