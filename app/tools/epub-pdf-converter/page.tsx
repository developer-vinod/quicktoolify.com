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
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'EPUB PDF Converter' }],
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

export default function EpubPdfConverterPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <ToolLayout activeCategorySlug="file-converters">
        <ToolHeader
          title="EPUB to PDF & PDF to EPUB Converter"
          subtitle="Convert E-Books Between Formats   –   Free & Instant"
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

        <SimpleAdSlots position="between" />

        <HowItWorks
          title="Convert EPUB ↔ PDF in 3 Steps"
          subtitle="Fast e-book format conversion"
          steps={[
            { number: '1', title: 'Upload E-Book', description: 'Choose your EPUB or PDF file from your device.' },
            { number: '2', title: 'Instant Conversion', description: 'Your file is converted instantly in the browser.' },
            { number: '3', title: 'Download', description: 'Save your converted EPUB or PDF   –   no signup needed.' },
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
