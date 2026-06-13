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
  title: 'AI Image Upscaler - Enhance & Upscale Image Free Online | QuickToolify',
  description: 'Upscale and enhance images with AI for free. Increase image resolution up to 4x without losing quality. No signup required.',
  keywords: 'image upscaler, ai image enhancer, upscale image online, increase image resolution, ai photo enhancer',
}

export default function AiImageUpscalerPage() {
  return (
    <ToolLayout activeCategorySlug="image-tools">
      <ToolHeader
        title="AI Image Upscaler"
        subtitle="Enhance and upscale images up to 4x with AI."
        description="Sharper details, higher resolution. 100% free. No signup required."
        rating={4.9}
        reviews="21.3K+ Reviews"
        category="Image Tools"
        categorySlug="image-tools"
        slug="ai-image-upscaler"
        iconBg="#f0fdf4"
        iconColor="#15803d"
      />
      <SimpleAdSlots position="top" />
      <ImageToolUploaderClient
        toolSlug="ai-image-upscaler"
        toolName="AI Image Upscaler"
        outputExt="png"
        actionLabel="Upscale Image"
        accentColor="#15803d"
      />
      <SimpleAdSlots position="between" />
      <HowItWorks
        title="How It Works"
        subtitle="3 simple steps"
        steps={[
          { number: '1', title: 'Upload', description: 'Upload your low-resolution image' },
          { number: '2', title: 'AI Enhances', description: 'AI upscales and sharpens your image' },
          { number: '3', title: 'Download', description: 'Download your high-res image' },
        ]}
      />
      <WhyChoose
        title="Why Use Our AI Image Upscaler?"
        features={[
          { title: 'Up to 4x Upscaling', description: 'Quadruple your image resolution with AI' },
          { title: 'AI-Powered Sharpening', description: 'Recover lost details and edges' },
          { title: 'No Pixelation', description: 'Smooth, natural-looking upscaled results' },
          { title: 'All Formats', description: 'JPG, PNG, WebP supported' },
        ]}
      />
      <SimpleAdSlots position="middle" />
      <RelatedTools
        title="More Image Tools"
        tools={[
          { name: 'Image Compressor', description: 'Reduce image file size', slug: 'image-compressor' },
          { name: 'Image Resizer', description: 'Resize to any dimension', slug: 'image-resizer' },
          { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
          { name: 'Image Cropper', description: 'Crop to any size', slug: 'image-cropper' },
          { name: 'JPG to PNG', description: 'Convert JPG to PNG', slug: 'jpg-to-png' },
          { name: 'WebP Converter', description: 'Convert to/from WebP', slug: 'webp-converter' },
        ]}
      />
      <SimpleAdSlots position="between" />
      <FAQ
        title="Frequently Asked Questions"
        subtitle="About AI Image Upscaler"
        faqs={[
          { question: 'How much can I upscale an image?', answer: 'Our AI can upscale images by 2x or 4x their original resolution.' },
          { question: 'Will the image look pixelated?', answer: 'No. Our AI adds realistic detail to produce smooth, natural-looking upscaled images.' },
          { question: 'What types of images work best?', answer: 'Portraits, product photos, and landscapes work best. Low-quality screenshots may have limited improvement.' },
          { question: 'What is the max input file size?', answer: 'You can upload images up to 20MB.' },
          { question: 'Are my images stored?', answer: 'No. Processing is 100% browser-based. Nothing is uploaded.' },
          { question: 'What output format will I get?', answer: 'Upscaled images are delivered as high-quality PNG files.' },
        ]}
      />
      <CTABanner />
    </ToolLayout>
  )
}
