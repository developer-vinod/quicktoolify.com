import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ToolUploader from '@/components/ToolUploader'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'

export const metadata: Metadata = {
  title: 'PDF to Word Converter - Convert PDF Files to Editable Word Documents | QuickToolify',
  description: 'Convert your PDF files to editable Word documents in seconds. 100% free, secure & easy to use. No sign up required.',
}

export default function PDFToWordConverterPage() {
  return (
    <ToolLayout activeCategorySlug="pdf-tools">
      <ToolHeader
        title="PDF to Word Converter"
        subtitle="Convert your PDF files to editable Word documents in seconds."
        description="100% free, secure & easy to use."
        rating={4.9}
        reviews="12.5K+ Reviews"
        category="PDF Tools"
        categorySlug="pdf-tools"
        slug="pdf-to-word-converter"
        iconBg="#fee2e2"
        iconColor="#ef4444"
      />

      <SimpleAdSlots position="top" />

      <ToolUploader
        title="Upload Your PDF File"
        subtitle="Drag & drop your PDF file here or click to browse"
        maxFileSize="50MB"
        accept=".pdf"
        acceptLabel="PDF"
        buttonLabel="Choose PDF File"
      />

      {/* Ad above How It Works */}
      <SimpleAdSlots position="between" />

      <HowItWorks
        title="How It Works"
        subtitle="3 simple steps"
        steps={[
          { number: '1', title: 'Upload', description: 'Upload your PDF file' },
          { number: '2', title: 'Convert', description: 'We convert to Word' },
          { number: '3', title: 'Download', description: 'Download your file' },
        ]}
      />

      <WhyChoose
        title="Why Choose Our PDF to Word Converter?"
        features={[
          { title: 'AI-Powered Accuracy', description: 'Preserve formatting, tables & images' },
          { title: 'Fast & Reliable', description: 'Convert large files in seconds' },
          { title: 'Cross-Platform', description: 'Works on all devices & browsers' },
          { title: 'No Limits', description: 'Convert as many files as you want' },
        ]}
      />

      <SimpleAdSlots position="middle" />

      <RelatedTools
        title="More PDF Tools You'll Love"
        tools={[
          { name: 'Word to PDF', description: 'Convert Word files to PDF', slug: 'word-to-pdf' },
          { name: 'Compress PDF', description: 'Reduce PDF file size without quality loss', slug: 'compress-pdf' },
          { name: 'Merge PDF', description: 'Combine multiple PDF files into one', slug: 'merge-pdf' },
          { name: 'JPG to PDF', description: 'Convert images to PDF', slug: 'jpg-to-pdf' },
          { name: 'Unlock PDF', description: 'Remove password from PDF', slug: 'unlock-pdf' },
          { name: 'Split PDF', description: 'Split PDF into multiple pages', slug: 'split-pdf' },
        ]}
      />

      {/* Ad above FAQ */}
      <SimpleAdSlots position="between" />

      <FAQ
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about PDF to Word Converter"
        faqs={[
          {
            question: 'Is this PDF to Word Converter really free?',
            answer: 'Yes, completely free with no hidden charges or limits.',
          },
          {
            question: 'What is the maximum file size I can upload?',
            answer: 'You can upload PDF files up to 50MB in size.',
          },
          {
            question: 'Will my formatting, images, and tables be preserved?',
            answer: 'Our AI preserves most formatting, images, and layout elements.',
          },
          {
            question: 'Can I convert multiple PDF files at once?',
            answer: 'Currently we support one file at a time. Batch conversion is coming soon.',
          },
          {
            question: 'Is my data and file secure?',
            answer: 'Files are encrypted and auto-deleted after 1 hour.',
          },
          {
            question: 'Do I need to create an account?',
            answer: 'No account required. Just upload and convert.',
          },
        ]}
      />

      <CTABanner
        title="Explore 211+ Free AI Tools"
        subtitle="Every tool on QuickToolify is 100% free, forever. No account, no hidden charges — just instant results."
        ctaText="Explore All Free Tools"
        ctaHref="/"
      />
    </ToolLayout>
  )
}
