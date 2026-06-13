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
  title: 'HEIC to JPG Converter - Convert iPhone Photos Free Online | QuickToolify',
  description: 'Convert HEIC to JPG online for free. Convert iPhone photos to JPG instantly. No software needed. No signup required.',
  keywords: 'heic to jpg, heic converter, iphone photo converter, convert heic to jpeg, heif to jpg',
}

export default function HeicToJpgPage() {
  return (
    <ToolLayout activeCategorySlug="image-tools">
      <ToolHeader
        title="HEIC to JPG Converter"
        subtitle="Convert iPhone HEIC photos to JPG instantly."
        description="No software needed. Works on any device. 100% free. No signup."
        rating={4.9}
        reviews="28.5K+ Reviews"
        category="Image Tools"
        categorySlug="image-tools"
        slug="heic-to-jpg"
        iconBg="#fce7f3"
        iconColor="#db2777"
      />
      <SimpleAdSlots position="top" />
      <ImageToolUploaderClient
        toolSlug="heic-to-jpg"
        toolName="HEIC to JPG Converter"
        outputExt="jpg"
        acceptTypes="image/heic,image/heif,.heic,.heif"
        acceptLabel="HEIC, HEIF"
        actionLabel="Convert to JPG"
        accentColor="#db2777"
      />
      <SimpleAdSlots position="between" />
      <HowItWorks
        title="How It Works"
        subtitle="3 simple steps"
        steps={[
          { number: '1', title: 'Upload HEIC', description: 'Upload your iPhone HEIC photo' },
          { number: '2', title: 'Convert', description: 'Converted to JPG format instantly' },
          { number: '3', title: 'Download JPG', description: 'Download and share anywhere' },
        ]}
      />
      <WhyChoose
        title="Why Convert HEIC to JPG?"
        features={[
          { title: 'Universal Compatibility', description: 'JPG works on all devices, apps & platforms' },
          { title: 'No iPhone Required', description: 'Convert on any device — PC, Android, Mac' },
          { title: 'Full Quality', description: 'High quality JPG output preserved' },
          { title: 'Instant Conversion', description: 'No upload needed, done in seconds' },
        ]}
      />
      <SimpleAdSlots position="middle" />
      <RelatedTools
        title="More Image Tools"
        tools={[
          { name: 'Image Compressor', description: 'Reduce image file size', slug: 'image-compressor' },
          { name: 'PNG to JPG', description: 'Convert PNG to JPG format', slug: 'png-to-jpg' },
          { name: 'JPG to PNG', description: 'Convert JPG to PNG format', slug: 'jpg-to-png' },
          { name: 'WebP Converter', description: 'Convert to/from WebP', slug: 'webp-converter' },
          { name: 'Image Resizer', description: 'Resize to any dimension', slug: 'image-resizer' },
          { name: 'Image Background Remover', description: 'Remove backgrounds', slug: 'image-background-remover' },
        ]}
      />
      <SimpleAdSlots position="between" />
      <FAQ
        title="Frequently Asked Questions"
        subtitle="About HEIC to JPG Converter"
        faqs={[
          { question: 'What is HEIC format?', answer: "HEIC (High Efficiency Image Container) is Apple's default photo format used on iPhones since iOS 11." },
          { question: 'Why convert HEIC to JPG?', answer: 'JPG is universally supported. HEIC files may not open on Windows, Android, or older apps.' },
          { question: 'Will quality be lost?', answer: 'Minimal. JPG output is high quality. For best results, avoid over-compressing.' },
          { question: 'Do I need to install anything?', answer: 'No. Our converter works entirely in your browser — nothing to install.' },
          { question: 'Are my photos stored?', answer: 'No. Conversion is browser-based. Your photos never leave your device.' },
          { question: 'Can I convert HEIF files too?', answer: 'Yes! HEIF and HEIC are the same standard and both are supported.' },
        ]}
      />
      <CTABanner />
    </ToolLayout>
  )
}
