import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageBgUploaderClient from './ImageBgUploaderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'

export const metadata: Metadata = {
  title: 'Image Background Remover - Remove Background from Image Free | QuickToolify',
  description: 'Remove background from any image instantly with AI. 100% free, no signup required. Supports PNG, JPG & WebP.',
}

export default function ImageBackgroundRemoverPage() {
  return (
    <ToolLayout activeCategorySlug="image-tools">
      <ToolHeader
        title="Image Background Remover"
        subtitle="Remove backgrounds from any image instantly with AI-powered precision."
        description="100% free, no signup required. Supports PNG, JPG & WebP."
        rating={4.9}
        reviews="10.2K+ Reviews"
        category="Image Tools"
        categorySlug="image-tools"
        slug="image-background-remover"
        iconBg="#dbeafe"
        iconColor="#3b82f6"
      />

      <SimpleAdSlots position="top" />

      {/* Client uploader — handles file selection + redirect to processing */}
      <ImageBgUploaderClient />

      {/* Ad above How It Works */}
      <SimpleAdSlots position="between" />

      <HowItWorks
        title="How It Works"
        subtitle="3 simple steps"
        steps={[
          { number: '1', title: 'Upload', description: 'Upload your image file' },
          { number: '2', title: 'Remove BG', description: 'AI removes the background' },
          { number: '3', title: 'Download', description: 'Download transparent PNG' },
        ]}
      />

      <WhyChoose
        title="Why Choose Our Image Background Remover?"
        features={[
          { title: 'AI-Powered Accuracy', description: 'Smart AI detects edges with pixel-perfect precision' },
          { title: 'Instant Results', description: 'Background removed in seconds, not minutes' },
          { title: 'Transparent PNG Output', description: 'Download clean PNG with transparent background' },
          { title: 'No Limits', description: 'Remove backgrounds from as many images as you want' },
        ]}
      />

      <SimpleAdSlots position="middle" />

      <RelatedTools
        title="More Image Tools You'll Love"
        tools={[
          { name: 'Image Compressor', description: 'Compress images without losing quality', slug: 'image-compressor' },
          { name: 'Image Resizer', description: 'Resize images to any dimension', slug: 'image-resizer' },
          { name: 'JPG to PNG Converter', description: 'Convert JPG images to PNG format', slug: 'jpg-to-png' },
          { name: 'PNG to JPG Converter', description: 'Convert PNG images to JPG format', slug: 'png-to-jpg' },
          { name: 'Image Cropper', description: 'Crop images to any size or ratio', slug: 'image-cropper' },
          { name: 'Add Watermark', description: 'Add text or image watermark to photos', slug: 'add-watermark' },
        ]}
      />

      {/* Ad above FAQ */}
      <SimpleAdSlots position="between" />

      <FAQ
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about Image Background Remover"
        faqs={[
          { question: 'Is this Image Background Remover really free?', answer: 'Yes, completely free with no hidden charges or limits.' },
          { question: 'What image formats are supported?', answer: 'We support PNG, JPG, JPEG, and WebP formats.' },
          { question: 'Is my image data secure?', answer: 'Your images are processed entirely in your browser — they never leave your device.' },
          { question: 'Do I need to create an account?', answer: 'No account required. Just upload your image and remove the background.' },
          { question: 'What format will the output be in?', answer: 'The result is downloaded as a transparent PNG file.' },
          { question: 'Can I remove backgrounds from product photos?', answer: 'Yes! Our AI works great on product photos, portraits, logos, and more.' },
        ]}
      />

      <CTABanner />
    </ToolLayout>
  )
}
