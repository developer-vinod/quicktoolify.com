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
  title: 'Image Cropper - Crop Image Online Free | QuickToolify',
  description: 'Crop images online for free. Trim, cut and resize photos to any size. Free crop tool with custom ratios. No signup required.',
  keywords: 'crop image online, image cropper, photo cropper, crop photo free, online image crop tool',
}

export default function ImageCropperPage() {
  return (
    <ToolLayout activeCategorySlug="image-tools">
      <ToolHeader
        title="Image Cropper"
        subtitle="Crop images to any size, shape or aspect ratio."
        description="Free online photo cropping tool. No signup. Instant download."
        rating={4.8}
        reviews="13.9K+ Reviews"
        category="Image Tools"
        categorySlug="image-tools"
        slug="image-cropper"
        iconBg="#cffafe"
        iconColor="#0891b2"
      />
      <SimpleAdSlots position="top" />
      <ImageToolUploaderClient
        toolSlug="image-cropper"
        toolName="Image Cropper"
        outputExt="jpg"
        actionLabel="Crop Image"
        accentColor="#0891b2"
      />
      <SimpleAdSlots position="between" />
      <HowItWorks
        title="How It Works"
        subtitle="3 simple steps"
        steps={[
          { number: '1', title: 'Upload', description: 'Upload your image file' },
          { number: '2', title: 'Crop', description: 'Select the crop area or ratio' },
          { number: '3', title: 'Download', description: 'Download your cropped image' },
        ]}
      />
      <WhyChoose
        title="Why Use Our Image Cropper?"
        features={[
          { title: 'Custom Crop Area', description: 'Drag to select any area of your image' },
          { title: 'Preset Ratios', description: '1:1, 16:9, 4:3, and more presets' },
          { title: 'No Quality Loss', description: 'Cropped output at full resolution' },
          { title: 'All Formats', description: 'JPG, PNG, WebP supported' },
        ]}
      />
      <SimpleAdSlots position="middle" />
      <RelatedTools
        title="More Image Tools"
        tools={[
          { name: 'Image Resizer', description: 'Resize to any dimension', slug: 'image-resizer' },
          { name: 'Image Compressor', description: 'Reduce image file size', slug: 'image-compressor' },
          { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
          { name: 'JPG to PNG', description: 'Convert JPG to PNG', slug: 'jpg-to-png' },
          { name: 'Image to PDF', description: 'Convert images to PDF', slug: 'image-to-pdf' },
          { name: 'WebP Converter', description: 'Convert to/from WebP', slug: 'webp-converter' },
        ]}
      />
      <SimpleAdSlots position="between" />
      <FAQ
        title="Frequently Asked Questions"
        subtitle="About Image Cropper"
        faqs={[
          { question: 'Can I crop to a specific pixel size?', answer: 'Yes! You can enter exact pixel dimensions for your crop area.' },
          { question: 'What aspect ratios are available?', answer: 'Free crop, 1:1 (square), 16:9 (widescreen), 4:3, 3:2, and more.' },
          { question: 'Will cropping reduce quality?', answer: 'No. The cropped area is exported at full original resolution.' },
          { question: 'What formats are supported?', answer: 'JPG, PNG, and WebP images are all supported.' },
          { question: 'Is my image uploaded?', answer: 'No. All processing happens locally in your browser.' },
          { question: 'Can I crop for social media?', answer: 'Yes! Use our presets for Instagram, Facebook, Twitter, and more.' },
        ]}
      />
      <CTABanner />
    </ToolLayout>
  )
}
