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

const SITE = 'https://quicktoolify-com.vercel.app'
const TOOL = `${SITE}/tools/image-to-pdf`

export const metadata: Metadata = {
  title: 'Image to PDF Converter - JPG to PDF Free Online | QuickToolify',
  description: 'Convert JPG to PDF, PNG to PDF, WebP to PDF online FREE in seconds. High quality image to PDF converter — no signup, no watermark, 100% free. Convert multiple images to PDF.',
  keywords: 'image to pdf, jpg to pdf, png to pdf, convert image to pdf, jpg to pdf converter, jpg to pdf free, image to pdf free online, convert jpg to pdf online free, png to pdf converter, photo to pdf, picture to pdf, jpeg to pdf, convert images to pdf, jpg to pdf no signup',
  openGraph: {
    title: 'Image to PDF Converter — JPG to PDF Free Online',
    description: 'Convert JPG, PNG, WebP images to PDF instantly. High quality, no signup, no watermark, 100% free.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Image to PDF — JPG to PDF Free Online', description: 'Convert JPG, PNG to PDF free. No signup, no watermark.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Image to PDF Converter',
  description: 'Free online image to PDF converter. Convert JPG, PNG, WebP images to PDF documents instantly.',
  url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '24600', bestRating: '5' },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert JPG to PDF for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your JPG image on QuickToolify Image to PDF Converter. The tool instantly converts it to a PDF document. Download free — no signup, no watermark.' } },
    { '@type': 'Question', name: 'Can I convert multiple images to one PDF?', acceptedAnswer: { '@type': 'Answer', text: 'Currently one image at a time is supported. Each image becomes a full-page PDF. Batch multi-image PDF is coming soon.' } },
    { '@type': 'Question', name: 'What image formats can I convert to PDF?', acceptedAnswer: { '@type': 'Answer', text: 'JPG, JPEG, PNG and WebP are all supported as input formats for PDF conversion.' } },
    { '@type': 'Question', name: 'Will image quality be maintained in the PDF?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The PDF output preserves the full original image resolution with no quality loss.' } },
  ],
}

export default function ImageToPdfPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Image to PDF Converter"
          subtitle="Convert JPG, PNG & WebP to PDF Online Free — High Quality, Instant."
          description="JPG to PDF, PNG to PDF in seconds. No signup, no watermark. 100% free image to PDF converter."
          rating={4.9} reviews="24.6K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="image-to-pdf"
          iconBg="#fee2e2" iconColor="#ef4444"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="image-to-pdf" toolName="Image to PDF Converter"
          outputExt="pdf" actionLabel="Convert to PDF" accentColor="#ef4444"
        />
        <SimpleAdSlots position="between" />
        <section className="tool-seo-section">
          <h2>Image to PDF Converter — Convert JPG, PNG to PDF Free Online</h2>
          <p>QuickToolify&apos;s <strong>free image to PDF converter</strong> converts your JPG, PNG and WebP images into professional PDF documents instantly. Upload any image and download a <strong>high-quality PDF</strong> in seconds — no signup, no watermark, completely free.</p>
          <h3>JPG to PDF — Convert JPEG Images to PDF</h3>
          <p>Need to <strong>convert JPG to PDF</strong> for sharing, printing or official submission? Our tool converts any JPEG image to a perfectly-sized PDF page that matches your original image dimensions. Fast, free and works on any device.</p>
          <h3>PNG to PDF — Convert PNG with Transparency</h3>
          <p><strong>Convert PNG to PDF</strong> instantly. Our converter handles PNG transparency correctly — transparent areas appear as white in the PDF output, giving you a clean professional document every time.</p>
          <h3>Convert Images to PDF for Documents & Scanning</h3>
          <p>Perfect for <strong>converting photos to PDF</strong> for official documents, application forms, scanned receipts and e-commerce product sheets. Create a PDF from any image in just one click.</p>
        </section>
        <HowItWorks
          title="How to Convert Image to PDF in 3 Steps"
          subtitle="Fastest free image to PDF converter online"
          steps={[
            { number: '1', title: 'Upload Image', description: 'Upload your JPG, PNG or WebP image file.' },
            { number: '2', title: 'Auto Convert', description: 'Image is instantly converted to a PDF document.' },
            { number: '3', title: 'Download PDF', description: 'Download your PDF free. No watermark, no signup.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Image to PDF Converter?"
          features={[
            { title: 'Full Resolution PDF', description: 'PDF output preserves your original image quality — no downscaling.' },
            { title: 'JPG, PNG, WebP Support', description: 'All major image formats supported for PDF conversion.' },
            { title: 'Instant Conversion', description: 'Image to PDF in under 3 seconds in your browser.' },
            { title: 'No Watermark', description: 'Clean PDF output with absolutely no watermarks.' },
            { title: '100% Free — No Limits', description: 'Convert unlimited images to PDF. No signup, no monthly limits.' },
            { title: 'Private & Secure', description: 'All conversion in your browser. Files never leave your device.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free PDF & Image Tools"
          tools={[
            { name: 'PDF to Image Converter', description: 'Convert PDF pages to JPG/PNG', slug: 'pdf-to-image' },
            { name: 'PDF to Word Converter', description: 'Convert PDF to editable Word', slug: 'pdf-to-word-converter' },
            { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' },
            { name: 'Image Resizer', description: 'Resize images to any dimension', slug: 'image-resizer' },
            { name: 'JPG to PNG Converter', description: 'Convert JPG to PNG format', slug: 'jpg-to-png' },
            { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ
          title="Frequently Asked Questions — Image to PDF Converter"
          subtitle="Everything about converting images to PDF online free"
          faqs={[
            { question: 'How to convert JPG to PDF for free?', answer: 'Upload your JPG on QuickToolify Image to PDF. It instantly converts to PDF. Download free — no signup, no watermark, no limits.' },
            { question: 'Can I convert PNG to PDF?', answer: 'Yes! PNG, JPG and WebP are all supported. Upload any image format and get a high-quality PDF download.' },
            { question: 'Will image quality be maintained in PDF?', answer: 'Yes. The PDF preserves your original image at full resolution. No quality loss or downscaling.' },
            { question: 'Can I convert multiple images to one PDF?', answer: 'Currently one image per PDF. Each image creates a single-page PDF. Batch multi-image PDF coming soon.' },
            { question: 'What is the maximum file size?', answer: 'You can upload images up to 20MB for PDF conversion.' },
            { question: 'How to convert a photo to PDF on mobile?', answer: 'Visit quicktoolify.com/tools/image-to-pdf on your phone browser. Upload your photo and download the PDF — works on all mobile devices.' },
            { question: 'Is the image to PDF converter completely free?', answer: 'Yes. 100% free with no limits, no signup, and no watermark. Convert as many images as you need.' },
            { question: 'Are my images stored after conversion?', answer: 'No. All processing happens in your browser. Your files are never uploaded or stored.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI Tools — All 100% Free" subtitle="Image tools, PDF tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
