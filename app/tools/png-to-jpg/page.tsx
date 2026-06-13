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
  title: 'PNG to JPG Converter - Convert PNG to JPG Free Online | QuickToolify',
  description: 'Convert PNG images to JPG online for free. High quality, fast conversion. Reduce file size. No signup required.',
  keywords: 'png to jpg, convert png to jpg, png to jpeg, png converter',
}

export default function PngToJpgPage() {
  return (
    <ToolLayout activeCategorySlug="image-tools">
      <ToolHeader
        title="PNG to JPG Converter"
        subtitle="Convert PNG images to JPG format instantly."
        description="Smaller file size, same great quality. 100% free. No signup."
        rating={4.8}
        reviews="19.4K+ Reviews"
        category="Image Tools"
        categorySlug="image-tools"
        slug="png-to-jpg"
        iconBg="#fef3c7"
        iconColor="#d97706"
      />
      <SimpleAdSlots position="top" />
      <ImageToolUploaderClient
        toolSlug="png-to-jpg"
        toolName="PNG to JPG Converter"
        outputExt="jpg"
        acceptTypes="image/png"
        acceptLabel="PNG"
        actionLabel="Convert to JPG"
        accentColor="#d97706"
      />
      <SimpleAdSlots position="between" />
      <HowItWorks
        title="How It Works"
        subtitle="3 simple steps"
        steps={[
          { number: '1', title: 'Upload PNG', description: 'Upload your PNG image file' },
          { number: '2', title: 'Convert', description: 'Converted to JPG instantly' },
          { number: '3', title: 'Download JPG', description: 'Download your JPG image' },
        ]}
      />
      <WhyChoose
        title="Why Convert PNG to JPG?"
        features={[
          { title: 'Smaller File Size', description: 'JPG files are much smaller than PNG' },
          { title: 'Universal Compatibility', description: 'JPG works everywhere — web, email, print' },
          { title: 'Adjustable Quality', description: 'Balance between size and quality' },
          { title: 'Instant Conversion', description: 'Done in seconds, no waiting' },
        ]}
      />
      <SimpleAdSlots position="middle" />
      <RelatedTools
        title="More Image Tools"
        tools={[
          { name: 'JPG to PNG', description: 'Convert JPG to PNG format', slug: 'jpg-to-png' },
          { name: 'Image Compressor', description: 'Reduce image file size', slug: 'image-compressor' },
          { name: 'WebP Converter', description: 'Convert to/from WebP', slug: 'webp-converter' },
          { name: 'Image Resizer', description: 'Resize to any dimension', slug: 'image-resizer' },
          { name: 'Image to PDF', description: 'Convert images to PDF', slug: 'image-to-pdf' },
          { name: 'Image Background Remover', description: 'Remove backgrounds', slug: 'image-background-remover' },
        ]}
      />
      <SimpleAdSlots position="between" />
      <FAQ
        title="Frequently Asked Questions"
        subtitle="About PNG to JPG Converter"
        faqs={[
          { question: 'Why convert PNG to JPG?', answer: 'JPG files are significantly smaller than PNG, making them ideal for web use and email sharing.' },
          { question: 'Will I lose image quality?', answer: 'Some minor quality loss may occur as JPG is a lossy format, but our converter optimizes the balance.' },
          { question: 'What happens to transparency?', answer: 'JPG does not support transparency. Transparent areas will be filled with white background.' },
          { question: 'What is the maximum file size?', answer: 'You can upload PNG files up to 20MB.' },
          { question: 'Are my images stored?', answer: 'No. Everything happens in your browser. Nothing is stored on our servers.' },
          { question: 'Is this really free?', answer: 'Yes, 100% free with no limits or signup required.' },
        ]}
      />
      <CTABanner />
    </ToolLayout>
  )
}
