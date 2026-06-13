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

export const metadata: Metadata = {
  title: 'PDF to Image Converter - Convert PDF to JPG Free Online | QuickToolify',
  description: 'Convert PDF to JPG, PNG images online for free. Extract PDF pages as high-quality images. No signup required.',
  keywords: 'pdf to jpg, pdf to image, convert pdf to jpg, pdf to png, extract images from pdf',
}

export default function PdfToImagePage() {
  return (
    <ToolLayout activeCategorySlug="image-tools">
      <ToolHeader
        title="PDF to Image Converter"
        subtitle="Convert PDF pages to high-quality JPG or PNG images."
        description="Extract every page as an image. Free, fast & no signup required."
        rating={4.8}
        reviews="16.2K+ Reviews"
        category="Image Tools"
        categorySlug="image-tools"
        slug="pdf-to-image"
        iconBg="#ede9fe"
        iconColor="#7c3aed"
      />
      <SimpleAdSlots position="top" />
      <ImageToolUploaderClient
        toolSlug="pdf-to-image"
        toolName="PDF to Image Converter"
        outputExt="jpg"
        acceptTypes="application/pdf"
        acceptLabel="PDF"
        actionLabel="Convert to Image"
        accentColor="#7c3aed"
      />
      <SimpleAdSlots position="between" />
      <HowItWorks
        title="How It Works"
        subtitle="3 simple steps"
        steps={[
          { number: '1', title: 'Upload PDF', description: 'Upload your PDF file' },
          { number: '2', title: 'Convert', description: 'Each page converted to image' },
          { number: '3', title: 'Download', description: 'Download your images as ZIP' },
        ]}
      />
      <WhyChoose
        title="Why Use PDF to Image Converter?"
        features={[
          { title: 'High Resolution', description: 'Images extracted at maximum quality' },
          { title: 'All Pages', description: 'Every PDF page converted to an image' },
          { title: 'JPG & PNG Output', description: 'Choose your preferred output format' },
          { title: 'No Quality Loss', description: 'Pixel-perfect page rendering' },
        ]}
      />
      <SimpleAdSlots position="middle" />
      <RelatedTools
        title="More Tools"
        tools={[
          { name: 'Image to PDF', description: 'Convert images to PDF', slug: 'image-to-pdf' },
          { name: 'PDF to Word', description: 'Convert PDF to editable Word', slug: 'pdf-to-word-converter' },
          { name: 'Image Compressor', description: 'Reduce image file size', slug: 'image-compressor' },
          { name: 'JPG to PNG', description: 'Convert JPG to PNG format', slug: 'jpg-to-png' },
          { name: 'Image Resizer', description: 'Resize to any dimension', slug: 'image-resizer' },
          { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
        ]}
      />
      <SimpleAdSlots position="between" />
      <FAQ
        title="Frequently Asked Questions"
        subtitle="About PDF to Image Converter"
        faqs={[
          { question: 'What image format will I get?', answer: 'You can get JPG or PNG output for each PDF page.' },
          { question: 'Does it convert all pages?', answer: 'Yes, every page of your PDF is converted to a separate image.' },
          { question: 'What is the output resolution?', answer: 'Images are rendered at 150 DPI by default for optimal quality.' },
          { question: 'What is the maximum PDF size?', answer: 'You can upload PDFs up to 20MB.' },
          { question: 'Are my files stored?', answer: 'No. Everything is processed in your browser and immediately discarded.' },
          { question: 'Is this free?', answer: 'Yes, completely free with no signup or limits.' },
        ]}
      />
      <CTABanner />
    </ToolLayout>
  )
}
