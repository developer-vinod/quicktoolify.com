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
  title: 'WebP Converter - Convert WebP to JPG & JPG to WebP Free | QuickToolify',
  description: 'Convert WebP to JPG, PNG and vice versa online for free. Fast WebP image converter. No signup required.',
  keywords: 'webp converter, webp to jpg, jpg to webp, webp to png, convert webp online',
}

export default function WebpConverterPage() {
  return (
    <ToolLayout activeCategorySlug="image-tools">
      <ToolHeader
        title="WebP Converter"
        subtitle="Convert WebP to JPG, PNG or convert images to WebP."
        description="Smaller files, better web performance. Free. No signup."
        rating={4.8}
        reviews="17.8K+ Reviews"
        category="Image Tools"
        categorySlug="image-tools"
        slug="webp-converter"
        iconBg="#e0f2fe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <ImageToolUploaderClient
        toolSlug="webp-converter"
        toolName="WebP Converter"
        outputExt="jpg"
        acceptTypes="image/webp,image/jpeg,image/jpg,image/png"
        acceptLabel="WebP, JPG, PNG"
        actionLabel="Convert Image"
        accentColor="#0284c7"
      />
      <SimpleAdSlots position="between" />
      <HowItWorks
        title="How It Works"
        subtitle="3 simple steps"
        steps={[
          { number: '1', title: 'Upload', description: 'Upload WebP, JPG or PNG image' },
          { number: '2', title: 'Convert', description: 'Choose output format and convert' },
          { number: '3', title: 'Download', description: 'Download your converted image' },
        ]}
      />
      <WhyChoose
        title="Why Use WebP Format?"
        features={[
          { title: '26% Smaller than PNG', description: 'WebP beats PNG in compression while keeping quality' },
          { title: '25-34% Smaller than JPG', description: 'Better quality at lower file sizes than JPG' },
          { title: 'Transparency Support', description: 'WebP supports alpha transparency like PNG' },
          { title: 'SEO Boost', description: 'Faster loading images improve Google rankings' },
        ]}
      />
      <SimpleAdSlots position="middle" />
      <RelatedTools
        title="More Image Tools"
        tools={[
          { name: 'Image Compressor', description: 'Reduce image file size', slug: 'image-compressor' },
          { name: 'JPG to PNG', description: 'Convert JPG to PNG format', slug: 'jpg-to-png' },
          { name: 'PNG to JPG', description: 'Convert PNG to JPG format', slug: 'png-to-jpg' },
          { name: 'Image Resizer', description: 'Resize to any dimension', slug: 'image-resizer' },
          { name: 'Image Background Remover', description: 'Remove backgrounds', slug: 'image-background-remover' },
          { name: 'HEIC to JPG', description: 'Convert iPhone HEIC photos', slug: 'heic-to-jpg' },
        ]}
      />
      <SimpleAdSlots position="between" />
      <FAQ
        title="Frequently Asked Questions"
        subtitle="About WebP Converter"
        faqs={[
          { question: 'What is WebP format?', answer: 'WebP is a modern image format by Google that provides superior compression — both lossless and lossy.' },
          { question: 'Why convert to WebP?', answer: 'WebP files are significantly smaller than JPG and PNG, making websites load faster and improving SEO.' },
          { question: 'Why convert FROM WebP?', answer: "Some older apps, email clients, and platforms don't support WebP. Converting to JPG ensures compatibility." },
          { question: 'What formats can I convert?', answer: 'WebP to JPG, WebP to PNG, JPG to WebP, PNG to WebP — all supported.' },
          { question: 'Are my images stored?', answer: 'No. All processing is browser-based. Nothing is uploaded to our servers.' },
          { question: 'Is this free?', answer: 'Yes, 100% free with no limits or signup required.' },
        ]}
      />
      <CTABanner />
    </ToolLayout>
  )
}
