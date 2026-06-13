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
  title: 'Image Resizer - Resize Image Online Free | QuickToolify',
  description: 'Resize images online for free. Change image dimensions to any size in seconds. Supports JPG, PNG, WebP. No signup required.',
  keywords: 'image resizer, resize image online, change image size, resize photo',
}

export default function ImageResizerPage() {
  return (
    <ToolLayout activeCategorySlug="image-tools">
      <ToolHeader
        title="Image Resizer"
        subtitle="Resize any image to exact dimensions instantly."
        description="Set custom width & height. Free, fast & no quality loss. No signup."
        rating={4.9}
        reviews="15.7K+ Reviews"
        category="Image Tools"
        categorySlug="image-tools"
        slug="image-resizer"
        iconBg="#dbeafe"
        iconColor="#2563eb"
      />
      <SimpleAdSlots position="top" />
      <ImageToolUploaderClient
        toolSlug="image-resizer"
        toolName="Image Resizer"
        outputExt="jpg"
        actionLabel="Resize Image"
        accentColor="#2563eb"
      />
      <SimpleAdSlots position="between" />
      <HowItWorks
        title="How It Works"
        subtitle="3 simple steps"
        steps={[
          { number: '1', title: 'Upload', description: 'Upload your image file' },
          { number: '2', title: 'Set Size', description: 'Enter your desired dimensions' },
          { number: '3', title: 'Download', description: 'Download your resized image' },
        ]}
      />
      <WhyChoose
        title="Why Use Our Image Resizer?"
        features={[
          { title: 'Pixel-Perfect Resize', description: 'Set exact width and height in pixels' },
          { title: 'Aspect Ratio Lock', description: 'Maintain proportions automatically' },
          { title: 'No Quality Loss', description: 'Crisp output at any size' },
          { title: 'All Formats', description: 'Supports JPG, PNG, WebP and more' },
        ]}
      />
      <SimpleAdSlots position="middle" />
      <RelatedTools
        title="More Image Tools"
        tools={[
          { name: 'Image Compressor', description: 'Reduce image file size', slug: 'image-compressor' },
          { name: 'Image Cropper', description: 'Crop to any size or ratio', slug: 'image-cropper' },
          { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
          { name: 'JPG to PNG', description: 'Convert JPG to PNG format', slug: 'jpg-to-png' },
          { name: 'WebP Converter', description: 'Convert to/from WebP', slug: 'webp-converter' },
          { name: 'PNG to JPG', description: 'Convert PNG to JPG', slug: 'png-to-jpg' },
        ]}
      />
      <SimpleAdSlots position="between" />
      <FAQ
        title="Frequently Asked Questions"
        subtitle="Everything about our Image Resizer"
        faqs={[
          { question: 'Can I resize to any dimension?', answer: 'Yes! Enter any width and height in pixels.' },
          { question: 'Will resizing reduce image quality?', answer: 'Our algorithm maintains sharpness even when scaling up or down.' },
          { question: 'What formats are supported?', answer: 'JPG, PNG, WebP, and JPEG are all supported.' },
          { question: 'Is there a max file size?', answer: 'You can upload images up to 20MB.' },
          { question: 'Are my images stored?', answer: 'No. Processing is browser-based. Nothing is uploaded.' },
          { question: 'Can I resize for social media?', answer: 'Yes! Common social media presets are available (Instagram, Twitter, Facebook, etc.).' },
        ]}
      />
      <CTABanner />
    </ToolLayout>
  )
}
