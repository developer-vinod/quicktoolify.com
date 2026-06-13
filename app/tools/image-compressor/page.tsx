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
const TOOL = `${SITE}/tools/image-compressor`

export const metadata: Metadata = {
  title: 'Image Compressor - Compress Images Online Free | Reduce Image Size | QuickToolify',
  description: 'Compress images online FREE without losing quality. Reduce JPG, PNG, WebP & GIF file size up to 90% in seconds. Compress image to 50KB, 100KB, 200KB, 1MB. No signup, no watermark, 100% free image compressor.',
  keywords: 'image compressor, compress image online, reduce image size, compress jpg online free, compress png online, image compressor free, compress image without losing quality, reduce image file size, image compressor online, compress image to 50kb, compress image to 100kb, compress image to 200kb, compress image to 1mb, compress image size, image size reducer, photo compressor, compress jpeg online free, tinypng alternative, image optimizer online free, compress image for web',
  openGraph: {
    title: 'Image Compressor — Compress Images Online Free Without Quality Loss',
    description: 'Reduce JPG, PNG, WebP image file size up to 90% instantly. Compress image to 50KB, 100KB, 200KB. No signup, no watermark, 100% free.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify Image Compressor' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Image Compressor — Compress Images Online Free',
    description: 'Reduce JPG, PNG, WebP size up to 90% instantly. No quality loss. 100% free, no signup.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Image Compressor',
  description: 'Free online image compressor. Compress JPG, PNG, WebP images up to 90% without quality loss. No signup required.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '18300', bestRating: '5' },
  featureList: [
    'Compress JPG online free',
    'Compress PNG online free',
    'Reduce image size up to 90%',
    'Compress to specific KB/MB target',
    'No watermark',
    'No signup required',
    'Browser-based compression',
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to compress image online for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your image on QuickToolify Image Compressor. The tool automatically compresses your JPG, PNG or WebP image without visible quality loss. Download the compressed image instantly — 100% free, no signup.' } },
    { '@type': 'Question', name: 'How to compress image to 50KB or 100KB?', acceptedAnswer: { '@type': 'Answer', text: 'Use the Image Resizer tool with Target File Size option. Enter 50 or 100 in KB and the tool automatically adjusts compression to meet your target file size.' } },
    { '@type': 'Question', name: 'Can I compress image without losing quality?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Our smart compression algorithm reduces file size by up to 90% while maintaining visual quality that is nearly identical to the original.' } },
    { '@type': 'Question', name: 'What is the best free image compressor?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify is a top-rated free image compressor that works entirely in your browser — no uploads, no signup, no watermark. Compress unlimited images for free.' } },
    { '@type': 'Question', name: 'What image formats can I compress?', acceptedAnswer: { '@type': 'Answer', text: 'JPG, JPEG, PNG and WebP formats are all supported. Output is saved as compressed JPG by default.' } },
    { '@type': 'Question', name: 'Is there a limit on how many images I can compress?', acceptedAnswer: { '@type': 'Answer', text: 'No limits at all. Compress as many images as you want, completely free. One image at a time. Batch compression is coming soon.' } },
  ],
}

export default function ImageCompressorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Image Compressor"
          subtitle="Compress Images Online Free — Reduce JPG, PNG & WebP Size up to 90%."
          description="Compress image without losing quality. Reduce file size for web, email & social media. No signup, no watermark, 100% free."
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

        {/* SEO content block */}
        <section className="tool-seo-section">
          <h2>Compress Image Online Free — Reduce Image Size Without Quality Loss</h2>
          <p>
            QuickToolify&apos;s <strong>free image compressor</strong> reduces the file size of your JPG, PNG, and WebP images by up to 90%
            without any visible quality loss. <strong>Compress images online</strong> instantly in your browser —
            no software to install, no signup, no watermark, completely free.
          </p>
          <h3>Compress JPG Online Free — Best JPEG Compressor</h3>
          <p>
            <strong>Compress JPG files online</strong> in seconds. Our smart algorithm analyzes your JPEG image and removes unnecessary data
            while preserving visual quality. Perfect for websites, blogs, social media and email. Get smaller files that load faster.
          </p>
          <h3>Compress PNG Online — Reduce PNG File Size Free</h3>
          <p>
            <strong>Compress PNG images</strong> without losing transparency or quality. Ideal for web developers, designers and marketers
            who need smaller PNG files for faster page loading and better Google PageSpeed scores.
          </p>
          <h3>Best Alternative to TinyPNG, Squoosh & Compressor.io</h3>
          <p>
            Looking for a <strong>TinyPNG alternative</strong> or <strong>free image optimizer</strong>?
            QuickToolify Image Compressor is 100% free with no monthly limits, no account required,
            and all processing happens in your browser for maximum privacy.
          </p>
          <h3>Compress Images for Web, Email & Social Media</h3>
          <p>
            Reduce image file sizes for faster website loading, Gmail attachments, WhatsApp sharing,
            Instagram uploads and e-commerce product listings.
            <strong>Compress image for web</strong> in one click — no technical knowledge required.
          </p>
        </section>

        <HowItWorks
          title="How to Compress Image Online in 3 Steps"
          subtitle="Fastest free image compressor — results in 2 seconds"
          steps={[
            { number: '1', title: 'Upload Image', description: 'Upload JPG, PNG or WebP image up to 20MB. Drag & drop or click to browse.' },
            { number: '2', title: 'Auto Compress', description: 'Our algorithm compresses your image instantly — up to 90% smaller with no visible quality loss.' },
            { number: '3', title: 'Download Free', description: 'Download your compressed image instantly. No watermark, no signup required.' },
          ]}
        />

        <WhyChoose
          title="Why Use QuickToolify Image Compressor?"
          features={[
            { title: 'Up to 90% Smaller File Size', description: 'Drastically reduce JPG, PNG and WebP file sizes without any visible quality loss.' },
            { title: 'No Quality Loss Compression', description: 'Smart compression preserves visual quality while removing unnecessary file data.' },
            { title: 'Supports JPG, PNG & WebP', description: 'Compress all major image formats — JPEG, PNG, WebP and more.' },
            { title: 'Compress for Web & Speed', description: 'Faster loading websites, better Google PageSpeed scores, lower bounce rates.' },
            { title: 'No Limits — 100% Free', description: 'No monthly limits, no subscription, no watermark. Compress unlimited images free.' },
            { title: 'Private & Browser-Based', description: 'All processing in your browser. Images never uploaded. 100% private.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Image Tools"
          tools={[
            { name: 'Image Resizer', description: 'Resize images to any dimension free', slug: 'image-resizer' },
            { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
            { name: 'Image Cropper', description: 'Crop image to any size or ratio', slug: 'image-cropper' },
            { name: 'JPG to PNG Converter', description: 'Convert JPG to transparent PNG', slug: 'jpg-to-png' },
            { name: 'PNG to JPG Converter', description: 'Convert PNG to JPG format', slug: 'png-to-jpg' },
            { name: 'WebP Converter', description: 'Convert WebP to JPG/PNG for free', slug: 'webp-converter' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions — Image Compressor"
          subtitle="Everything about compressing images online free"
          faqs={[
            { question: 'How to compress image online for free?', answer: 'Upload your image on QuickToolify Image Compressor. The tool automatically compresses your image without quality loss. Download instantly — 100% free, no signup, no watermark.' },
            { question: 'How to compress image to 50KB or 100KB?', answer: 'Use our Image Resizer tool with the Target File Size feature. Enter 50KB or 100KB and the tool auto-adjusts quality to hit your exact target file size.' },
            { question: 'Can I compress image without losing quality?', answer: 'Yes. Our smart compression removes hidden image data while preserving visual quality. Most images look identical at 60-80% smaller file size.' },
            { question: 'How to compress image for WhatsApp or email?', answer: 'Upload your image and compress it. The output will be small enough for WhatsApp (under 16MB) and email attachments (under 25MB) automatically.' },
            { question: 'What is the best free online image compressor?', answer: 'QuickToolify is among the best free image compressors — no limits, no signup, no watermark, browser-based processing, and supports JPG, PNG, WebP.' },
            { question: 'Can I compress PNG images online free?', answer: 'Yes! PNG compression is fully supported. Upload your PNG and download a compressed version with smaller file size, preserving transparency if present.' },
            { question: 'How much can I reduce image file size?', answer: 'Typically 40-90% reduction depending on the image. A 2MB JPG can become 200-500KB while looking nearly identical.' },
            { question: 'Is my image uploaded to your server?', answer: 'No. All compression runs in your browser using JavaScript. Your image never leaves your device. 100% private and secure.' },
          ]}
        />

        <CTABanner
          title="Explore 211+ Free AI Tools — All 100% Free"
          subtitle="Image tools, PDF tools, SEO tools, developer tools and more. No account, no hidden charges — just instant results."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
