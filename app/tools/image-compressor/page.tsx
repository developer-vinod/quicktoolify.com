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
  title: 'Image Compressor - Compress Images Online Free | QuickToolify',
  description: 'Compress images online for free. Reduce image file size without losing quality. Supports JPG, PNG, WebP. No signup required.',
  keywords: 'image compressor, compress image online, reduce image size, jpg compressor, png compressor',
}

export default function ImageCompressorPage() {
  return (
    <ToolLayout activeCategorySlug="image-tools">
      <ToolHeader
        title="Image Compressor"
        subtitle="Compress images instantly without losing quality."
        description="Reduce file size up to 90%. Free, fast & secure. No signup required."
        rating={4.9}
        reviews="18.3K+ Reviews"
        category="Image Tools"
        categorySlug="image-tools"
        slug="image-compressor"
        iconBg="#dcfce7"
        iconColor="#16a34a"
      />
      <SimpleAdSlots position="top" />
      <ImageToolUploaderClient
        toolSlug="image-compressor"
        toolName="Image Compressor"
        outputExt="jpg"
        actionLabel="Compress Image"
        accentColor="#16a34a"
      />
      <SimpleAdSlots position="between" />
      <HowItWorks
        title="How It Works"
        subtitle="3 simple steps"
        steps={[
          { number: '1', title: 'Upload', description: 'Upload your JPG, PNG or WebP image' },
          { number: '2', title: 'Compress', description: 'AI compresses while preserving quality' },
          { number: '3', title: 'Download', description: 'Download your compressed image' },
        ]}
      />
      <WhyChoose
        title="Why Use Our Image Compressor?"
        features={[
          { title: 'Up to 90% Smaller', description: 'Drastically reduce file size without visible quality loss' },
          { title: 'Batch Ready', description: 'Compress multiple formats — JPG, PNG, WebP' },
          { title: 'No Quality Loss', description: 'Smart compression keeps your images looking sharp' },
          { title: '100% Free', description: 'No limits, no signup, no hidden costs' },
        ]}
      />
      <SimpleAdSlots position="middle" />
      <RelatedTools
        title="More Image Tools"
        tools={[
          { name: 'Image Resizer', description: 'Resize to any dimension', slug: 'image-resizer' },
          { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
          { name: 'JPG to PNG', description: 'Convert JPG to transparent PNG', slug: 'jpg-to-png' },
          { name: 'Image Cropper', description: 'Crop to any size or ratio', slug: 'image-cropper' },
          { name: 'WebP Converter', description: 'Convert to/from WebP format', slug: 'webp-converter' },
          { name: 'PNG to JPG', description: 'Convert PNG images to JPG', slug: 'png-to-jpg' },
        ]}
      />
      <SimpleAdSlots position="between" />
      <FAQ
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about our Image Compressor"
        faqs={[
          { question: 'How much can I compress an image?', answer: 'Our AI can reduce image size by up to 90% while maintaining visual quality.' },
          { question: 'What formats are supported?', answer: 'JPG, JPEG, PNG, and WebP are fully supported.' },
          { question: 'Will compressing affect image quality?', answer: 'Our smart compression algorithm minimizes visible quality loss even at high compression rates.' },
          { question: 'Is there a file size limit?', answer: 'You can upload images up to 20MB in size.' },
          { question: 'Are my images stored on your servers?', answer: 'No. All processing happens in your browser. Images are never uploaded.' },
          { question: 'Can I compress multiple images at once?', answer: 'Currently one image at a time. Batch compression is coming soon.' },
        ]}
      />
      <CTABanner />
    </ToolLayout>
  )
}
