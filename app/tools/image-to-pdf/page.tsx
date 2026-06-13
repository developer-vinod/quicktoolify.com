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
  title: 'Image to PDF Converter - JPG to PDF Free Online | QuickToolify',
  description: 'Convert images to PDF online for free. JPG to PDF, PNG to PDF instantly. No signup required. High quality output.',
  keywords: 'image to pdf, jpg to pdf, png to pdf, convert image to pdf, jpg to pdf converter',
}

export default function ImageToPdfPage() {
  return (
    <ToolLayout activeCategorySlug="image-tools">
      <ToolHeader
        title="Image to PDF Converter"
        subtitle="Convert JPG, PNG & WebP images to PDF instantly."
        description="Professional quality PDF output. Free, fast & secure. No signup."
        rating={4.9}
        reviews="24.6K+ Reviews"
        category="Image Tools"
        categorySlug="image-tools"
        slug="image-to-pdf"
        iconBg="#fee2e2"
        iconColor="#ef4444"
      />
      <SimpleAdSlots position="top" />
      <ImageToolUploaderClient
        toolSlug="image-to-pdf"
        toolName="Image to PDF Converter"
        outputExt="pdf"
        actionLabel="Convert to PDF"
        accentColor="#ef4444"
      />
      <SimpleAdSlots position="between" />
      <HowItWorks
        title="How It Works"
        subtitle="3 simple steps"
        steps={[
          { number: '1', title: 'Upload Image', description: 'Upload JPG, PNG or WebP image' },
          { number: '2', title: 'Convert', description: 'Image converted to PDF instantly' },
          { number: '3', title: 'Download PDF', description: 'Download your PDF document' },
        ]}
      />
      <WhyChoose
        title="Why Use Our Image to PDF Converter?"
        features={[
          { title: 'High Quality Output', description: 'PDF maintains full image resolution' },
          { title: 'Multiple Formats', description: 'JPG, PNG, WebP all supported' },
          { title: 'Instant Conversion', description: 'Ready in seconds' },
          { title: 'Share Anywhere', description: 'PDF works on all devices and platforms' },
        ]}
      />
      <SimpleAdSlots position="middle" />
      <RelatedTools
        title="More PDF & Image Tools"
        tools={[
          { name: 'PDF to Word', description: 'Convert PDF to editable Word', slug: 'pdf-to-word-converter' },
          { name: 'Image Compressor', description: 'Reduce image file size', slug: 'image-compressor' },
          { name: 'JPG to PNG', description: 'Convert JPG to PNG format', slug: 'jpg-to-png' },
          { name: 'Image Resizer', description: 'Resize to any dimension', slug: 'image-resizer' },
          { name: 'PDF to Image', description: 'Convert PDF pages to images', slug: 'pdf-to-image' },
          { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
        ]}
      />
      <SimpleAdSlots position="between" />
      <FAQ
        title="Frequently Asked Questions"
        subtitle="About Image to PDF Converter"
        faqs={[
          { question: 'What image formats can I convert to PDF?', answer: 'JPG, JPEG, PNG, and WebP are all supported.' },
          { question: 'Will image quality be maintained?', answer: 'Yes. The PDF output preserves full image resolution and quality.' },
          { question: 'Can I convert multiple images into one PDF?', answer: 'Currently one image at a time. Multi-image PDF is coming soon.' },
          { question: 'What is the maximum file size?', answer: 'You can upload images up to 20MB.' },
          { question: 'Are my images stored on your servers?', answer: 'No. Conversion happens in your browser. Nothing is uploaded.' },
          { question: 'Is this free to use?', answer: 'Yes, 100% free with no limits or signup required.' },
        ]}
      />
      <CTABanner />
    </ToolLayout>
  )
}
