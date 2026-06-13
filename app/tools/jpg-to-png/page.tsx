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
  title: 'JPG to PNG Converter - Convert JPG to PNG Free Online | QuickToolify',
  description: 'Convert JPG to PNG online for free. High quality conversion with transparency support. No signup required. Instant download.',
  keywords: 'jpg to png, convert jpg to png, jpg to png converter, jpeg to png',
}

export default function JpgToPngPage() {
  return (
    <ToolLayout activeCategorySlug="image-tools">
      <ToolHeader
        title="JPG to PNG Converter"
        subtitle="Convert JPG images to transparent PNG format instantly."
        description="100% free, lossless quality. Supports batch conversion. No signup."
        rating={4.9}
        reviews="22.1K+ Reviews"
        category="Image Tools"
        categorySlug="image-tools"
        slug="jpg-to-png"
        iconBg="#ede9fe"
        iconColor="#7c3aed"
      />
      <SimpleAdSlots position="top" />
      <ImageToolUploaderClient
        toolSlug="jpg-to-png"
        toolName="JPG to PNG Converter"
        outputExt="png"
        acceptTypes="image/jpeg,image/jpg"
        acceptLabel="JPG, JPEG"
        actionLabel="Convert to PNG"
        accentColor="#7c3aed"
      />
      <SimpleAdSlots position="between" />
      <HowItWorks
        title="How It Works"
        subtitle="3 simple steps"
        steps={[
          { number: '1', title: 'Upload JPG', description: 'Upload your JPG or JPEG image' },
          { number: '2', title: 'Convert', description: 'Instantly converted to PNG format' },
          { number: '3', title: 'Download PNG', description: 'Download your high-quality PNG' },
        ]}
      />
      <WhyChoose
        title="Why Convert JPG to PNG?"
        features={[
          { title: 'Lossless Quality', description: 'PNG is lossless — no quality degradation' },
          { title: 'Transparency Support', description: 'PNG supports transparent backgrounds' },
          { title: 'Instant Conversion', description: 'Converted in under 2 seconds' },
          { title: 'No Watermark', description: 'Clean output with no added branding' },
        ]}
      />
      <SimpleAdSlots position="middle" />
      <RelatedTools
        title="More Image Tools"
        tools={[
          { name: 'PNG to JPG', description: 'Convert PNG to JPG format', slug: 'png-to-jpg' },
          { name: 'Image Compressor', description: 'Reduce image file size', slug: 'image-compressor' },
          { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
          { name: 'WebP Converter', description: 'Convert to/from WebP', slug: 'webp-converter' },
          { name: 'Image Resizer', description: 'Resize to any dimension', slug: 'image-resizer' },
          { name: 'Image to PDF', description: 'Convert images to PDF', slug: 'image-to-pdf' },
        ]}
      />
      <SimpleAdSlots position="between" />
      <FAQ
        title="Frequently Asked Questions"
        subtitle="About JPG to PNG Converter"
        faqs={[
          { question: 'Why convert JPG to PNG?', answer: 'PNG offers lossless compression and transparency support, making it ideal for logos, graphics, and web images.' },
          { question: 'Will the quality be affected?', answer: 'No. PNG is a lossless format, so your converted image will be identical in quality to the original.' },
          { question: 'Does PNG support transparency?', answer: 'Yes! PNG fully supports transparent backgrounds unlike JPG.' },
          { question: 'What is the maximum file size?', answer: 'You can upload JPG files up to 20MB.' },
          { question: 'Are my images stored?', answer: 'No. Conversion happens entirely in your browser. Nothing is uploaded to our servers.' },
          { question: 'Can I convert JPEG to PNG too?', answer: 'Yes! JPEG and JPG are the same format. Both are supported.' },
        ]}
      />
      <CTABanner />
    </ToolLayout>
  )
}
