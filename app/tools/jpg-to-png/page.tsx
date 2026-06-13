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

const SITE = 'https://quicktoolify-com.vercel.app'
const TOOL = `${SITE}/tools/jpg-to-png`

export const metadata: Metadata = {
  title: 'JPG to PNG Converter - Convert JPG to PNG Free Online | QuickToolify',
  description: 'Convert JPG to PNG online FREE in seconds. High quality lossless conversion. JPG to PNG transparent free. Convert JPEG to PNG — no signup, no watermark. JPG to PNG 50KB, 1MB, high quality.',
  keywords: 'jpg to png, convert jpg to png, jpg to png converter, jpeg to png, jpg to png free, jpg to png online, jpg to png transparent, jpg to png transparent free, jpg to png high quality, jpg to png 50kb, jpg to png 1mb, jpg to png with size, convert jpeg to png free, jpg png converter online free, change jpg to png',
  openGraph: {
    title: 'JPG to PNG Converter — Convert JPG to PNG Free Online',
    description: 'Convert JPG to PNG instantly online. Lossless quality, transparency support. No signup, no watermark, 100% free.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify JPG to PNG Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JPG to PNG Converter — Free Online',
    description: 'Convert JPG to PNG free online. Lossless quality, transparent background support. No signup.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'JPG to PNG Converter',
  description: 'Free online JPG to PNG converter. Convert JPEG images to lossless PNG format with transparency support instantly.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '22100', bestRating: '5' },
  featureList: ['JPG to PNG conversion', 'Lossless quality', 'Transparency support', 'No signup required', 'Free forever', 'Browser-based'],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert JPG to PNG for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your JPG image on QuickToolify JPG to PNG Converter. The tool instantly converts it to lossless PNG format. Download your PNG file free — no signup, no watermark.' } },
    { '@type': 'Question', name: 'How to convert JPG to PNG transparent?', acceptedAnswer: { '@type': 'Answer', text: 'Convert your JPG to PNG using our free tool. PNG format supports transparency. Use our Image Background Remover after converting to add a transparent background.' } },
    { '@type': 'Question', name: 'Will converting JPG to PNG reduce quality?', acceptedAnswer: { '@type': 'Answer', text: 'No. PNG is a lossless format. Converting JPG to PNG does not reduce quality — it preserves all visual information from the original JPG.' } },
    { '@type': 'Question', name: 'What is the difference between JPG and PNG?', acceptedAnswer: { '@type': 'Answer', text: 'JPG uses lossy compression — smaller file size but some quality loss. PNG uses lossless compression — larger file size but perfect quality and supports transparency.' } },
    { '@type': 'Question', name: 'Can I convert JPEG to PNG?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! JPEG and JPG are the same format. Our tool accepts both .jpg and .jpeg files and converts them to PNG instantly.' } },
  ],
}

export default function JpgToPngPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="JPG to PNG Converter"
          subtitle="Convert JPG to PNG Online Free — Lossless Quality, Transparent Background Support."
          description="Convert JPEG to PNG instantly. High quality, no watermark, no signup. 100% free JPG to PNG converter."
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

        <section className="tool-seo-section">
          <h2>JPG to PNG Converter — Convert JPEG to PNG Free Online</h2>
          <p>
            QuickToolify&apos;s <strong>free JPG to PNG converter</strong> converts your JPEG images to lossless PNG format instantly.
            Upload any JPG or JPEG file and download your <strong>high-quality PNG</strong> in seconds —
            no signup, no watermark, completely free.
          </p>
          <h3>JPG to PNG Transparent — Add Transparent Background</h3>
          <p>
            Need a <strong>JPG to PNG transparent</strong> conversion? Convert your JPG to PNG first using our tool,
            then use our <strong>Image Background Remover</strong> to make the background transparent.
            PNG format fully supports alpha transparency, making it ideal for logos, icons and design assets.
          </p>
          <h3>Why Convert JPG to PNG? Quality Difference Explained</h3>
          <p>
            JPG uses lossy compression — great for photos but causes quality loss each time you save.
            <strong>PNG is lossless</strong> — zero quality loss, perfect for graphics, logos, screenshots and design elements.
            Converting JPG to PNG preserves all visual data with no further degradation.
          </p>
          <h3>JPG to PNG High Quality — No Compression Loss</h3>
          <p>
            Our converter produces <strong>JPG to PNG high quality</strong> output at full resolution.
            Your converted PNG will be visually identical to the original JPG — just in a lossless format
            that won&apos;t degrade on further edits.
          </p>
        </section>

        <HowItWorks
          title="How to Convert JPG to PNG in 3 Steps"
          subtitle="Fastest free JPG to PNG converter online"
          steps={[
            { number: '1', title: 'Upload JPG', description: 'Upload your JPG or JPEG image file. Drag & drop or click to browse.' },
            { number: '2', title: 'Auto Convert', description: 'Our tool instantly converts your JPG to lossless PNG format.' },
            { number: '3', title: 'Download PNG', description: 'Download your high-quality PNG file free. No watermark, no signup.' },
          ]}
        />

        <WhyChoose
          title="Why Use QuickToolify JPG to PNG Converter?"
          features={[
            { title: 'Lossless PNG Quality', description: 'PNG is lossless — your converted image has zero quality degradation from the original JPG.' },
            { title: 'Transparency Support', description: 'PNG supports alpha transparency — perfect for logos, icons and layered designs.' },
            { title: 'Instant Conversion', description: 'JPG to PNG conversion happens in under 2 seconds in your browser.' },
            { title: 'No Watermark', description: 'Clean output with absolutely no watermarks or branding added.' },
            { title: '100% Free — No Limits', description: 'Convert unlimited JPG files to PNG for free. No monthly limits, no signup.' },
            { title: 'Private & Secure', description: 'All conversion happens locally in your browser. Your files never leave your device.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Image Conversion Tools"
          tools={[
            { name: 'PNG to JPG Converter', description: 'Convert PNG to JPG format free', slug: 'png-to-jpg' },
            { name: 'Image Background Remover', description: 'Remove background — make transparent PNG', slug: 'image-background-remover' },
            { name: 'Image Compressor', description: 'Compress PNG/JPG without quality loss', slug: 'image-compressor' },
            { name: 'WebP Converter', description: 'Convert WebP to JPG/PNG free', slug: 'webp-converter' },
            { name: 'Image Resizer', description: 'Resize images to any dimension', slug: 'image-resizer' },
            { name: 'HEIC to JPG', description: 'Convert iPhone photos to JPG', slug: 'heic-to-jpg' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions — JPG to PNG Converter"
          subtitle="Everything about converting JPG to PNG online free"
          faqs={[
            { question: 'How to convert JPG to PNG for free?', answer: 'Upload your JPG on QuickToolify JPG to PNG Converter. The tool instantly converts it to PNG. Download free — no signup, no watermark, no limits.' },
            { question: 'How to convert JPG to PNG transparent?', answer: 'Convert JPG to PNG using our tool, then use our Image Background Remover to make the background transparent. PNG supports full alpha transparency.' },
            { question: 'Will converting JPG to PNG reduce quality?', answer: 'No. PNG is lossless. Your converted PNG will be visually identical to the original JPG with no quality loss.' },
            { question: 'What is the difference between JPG and PNG?', answer: 'JPG is lossy (smaller file, some quality loss). PNG is lossless (larger file, perfect quality, supports transparency). Use PNG for graphics, logos and design.' },
            { question: 'Can I convert JPEG to PNG?', answer: 'Yes! JPEG and JPG are identical formats. Both .jpg and .jpeg files are accepted and converted to PNG instantly.' },
            { question: 'Why is my JPG to PNG file larger?', answer: 'PNG is lossless so it stores more data than compressed JPG. A PNG file is typically 3-5x larger than a JPG of the same image — this is normal and means better quality.' },
            { question: 'Can I convert JPG to PNG with transparent background?', answer: 'JPG does not contain transparency data. After converting to PNG, use our Image Background Remover tool to create a transparent background PNG.' },
            { question: 'Is there a file size limit?', answer: 'You can upload JPG files up to 20MB. There is no limit on how many files you can convert.' },
          ]}
        />

        <CTABanner
          title="Explore 211+ Free AI Tools — All 100% Free"
          subtitle="Image tools, PDF tools, SEO tools and more. No account, no hidden charges — just instant results."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
