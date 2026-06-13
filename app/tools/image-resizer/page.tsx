import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageResizerClient from './ImageResizerClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'

const SITE = 'https://quicktoolify-com.vercel.app'
const TOOL = `${SITE}/tools/image-resizer`

export const metadata: Metadata = {
  title: 'Image Resizer - Resize Image Online Free | Change Image Size | QuickToolify',
  description: 'Resize images online for FREE. Resize JPG, PNG, WebP & GIF to any pixel size in seconds. Change image dimensions instantly — no signup, no watermark, no quality loss. Resize image to 50KB, 100KB, 200KB or any custom size.',
  keywords: 'image resizer, resize image online, change image size, resize image free, resize photo online, resize jpg online free, resize png online, image resizer online free, resize image to 50kb, resize image to 100kb, resize image in kb, resize image in mb, image resizer 200kb, image resizer in cm, image resize online, resize image dimensions, photo resizer, picture resizer online free',
  openGraph: {
    title: 'Image Resizer - Resize Images Online Free | QuickToolify',
    description: 'Resize JPG, PNG, WebP images to any size instantly. Set exact pixel dimensions, use social media presets or resize by percentage. 100% free, no signup.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify Image Resizer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Image Resizer - Resize Images Online Free',
    description: 'Resize JPG, PNG, WebP to any size instantly. Social media presets, aspect ratio lock, quality control. 100% free.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Image Resizer',
  description: 'Free online image resizer. Resize JPG, PNG, WebP images to any pixel dimensions. Social media presets, aspect ratio lock, quality control.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '15700', bestRating: '5' },
  featureList: ['Resize JPG online free', 'Resize PNG online free', 'Social media presets', 'Aspect ratio lock', 'Percentage resize', 'No watermark', 'No signup required'],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to resize an image online for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your image on QuickToolify Image Resizer, enter your desired width and height in pixels, then click Resize Image. Your resized image downloads instantly — 100% free, no signup.' } },
    { '@type': 'Question', name: 'Can I resize image to 50KB or 100KB?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Use the "Target File Size" option in Export Settings to compress your resized image to a specific file size like 50KB, 100KB, or 200KB.' } },
    { '@type': 'Question', name: 'What image formats can I resize?', acceptedAnswer: { '@type': 'Answer', text: 'You can resize JPG, JPEG, PNG, WebP formats. Output can be saved as JPG, PNG, or WebP.' } },
    { '@type': 'Question', name: 'Will resizing reduce image quality?', acceptedAnswer: { '@type': 'Answer', text: 'No. Our high-quality interpolation algorithm maintains sharpness. You also control quality percentage in export settings.' } },
    { '@type': 'Question', name: 'Can I resize image for Instagram, Facebook or YouTube?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Use our Social Media Presets tab to instantly select the perfect size for Instagram (1080×1080), Facebook Cover (851×315), YouTube Thumbnail (1280×720) and more.' } },
    { '@type': 'Question', name: 'Is my image uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All image processing happens entirely in your browser. Your image never leaves your device.' } },
  ],
}

export default function ImageResizerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Image Resizer"
          subtitle="Resize Images Online Free — JPG, PNG, WebP to Any Size Instantly."
          description="Change image dimensions in pixels, cm or inches. Social media presets, aspect ratio lock & quality control. No signup, no watermark."
          rating={4.9}
          reviews="15.7K+ Reviews"
          category="Image Tools"
          categorySlug="image-tools"
          slug="image-resizer"
          iconBg="#dbeafe"
          iconColor="#2563eb"
        />

        <SimpleAdSlots position="top" />
        <ImageResizerClient />
        <SimpleAdSlots position="between" />

        {/* SEO content block — keyword rich, targets long-tail searches */}
        <section className="tool-seo-section">
          <h2>Resize Image Online — Free Image Resizer for JPG, PNG & WebP</h2>
          <p>
            QuickToolify&apos;s <strong>free image resizer</strong> lets you <strong>resize images online</strong> in seconds without any quality loss.
            Whether you want to <strong>resize JPG online free</strong>, <strong>resize PNG images</strong>, or convert WebP files to a custom size —
            our tool handles it all instantly in your browser. No software to install, no signup, no watermark.
          </p>
          <h3>Resize Image to Specific File Size (KB or MB)</h3>
          <p>
            Need to <strong>resize image to 50KB</strong>, <strong>100KB</strong>, or <strong>200KB</strong>?
            Use our Target File Size feature in Export Settings. Enter your desired file size in KB or MB and we&apos;ll automatically
            adjust quality to meet your target. Perfect for uploading to websites, forms, and email attachments.
          </p>
          <h3>Resize Image in Pixels, CM or Inches</h3>
          <p>
            Switch between <strong>pixels</strong>, <strong>centimetres (cm)</strong> and <strong>inches</strong> for printing or display requirements.
            Lock the aspect ratio to avoid distortion, or freely set any width and height you need.
          </p>
          <h3>Social Media Image Resizer — Instagram, Facebook, YouTube & More</h3>
          <p>
            Choose from 30+ <strong>social media image presets</strong>: <strong>Instagram post (1080×1080)</strong>,
            <strong>Instagram Story (1080×1920)</strong>, <strong>Facebook Cover (851×315)</strong>,
            <strong>YouTube Thumbnail (1280×720)</strong>, <strong>Twitter Header (1500×500)</strong>,
            <strong>LinkedIn Cover (1584×396)</strong> and many more.
          </p>
        </section>

        <HowItWorks
          title="How to Resize Image Online in 3 Steps"
          subtitle="Fastest free image resizer — results in seconds"
          steps={[
            { number: '1', title: 'Upload Image', description: 'Upload JPG, PNG or WebP image (up to 20MB). Drag & drop or click to browse.' },
            { number: '2', title: 'Set Dimensions', description: 'Enter width & height in pixels, cm or inch. Use presets for social media sizes.' },
            { number: '3', title: 'Download Free', description: 'Click Resize and download your perfectly resized image instantly.' },
          ]}
        />

        <WhyChoose
          title="Why Use QuickToolify Image Resizer?"
          features={[
            { title: 'Resize to Exact Pixels', description: 'Enter any width & height — resize image to 1920×1080, 800×600, or any custom size.' },
            { title: 'Resize to KB/MB Target', description: 'Compress while resizing — get 50KB, 100KB, 200KB or 1MB output automatically.' },
            { title: 'Aspect Ratio Lock', description: 'Lock proportions to prevent stretching. Automatically adjusts height when you change width.' },
            { title: 'Social Media Presets', description: '30+ presets for Instagram, Facebook, YouTube, Twitter, LinkedIn, Pinterest and WhatsApp.' },
            { title: 'No Quality Loss', description: 'High-quality bicubic interpolation ensures crisp, sharp output at any size.' },
            { title: '100% Private & Free', description: 'Runs entirely in your browser. No uploads, no watermarks, no signup, no cost — ever.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Image Tools"
          tools={[
            { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' },
            { name: 'Image Background Remover', description: 'Remove backgrounds with AI for free', slug: 'image-background-remover' },
            { name: 'Image Cropper', description: 'Crop image to any size or ratio', slug: 'image-cropper' },
            { name: 'JPG to PNG Converter', description: 'Convert JPG to transparent PNG', slug: 'jpg-to-png' },
            { name: 'PNG to JPG Converter', description: 'Convert PNG images to JPG', slug: 'png-to-jpg' },
            { name: 'WebP Converter', description: 'Convert WebP to JPG/PNG for free', slug: 'webp-converter' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions — Image Resizer"
          subtitle="Everything you need to know about resizing images online free"
          faqs={[
            { question: 'How to resize an image online for free?', answer: 'Upload your image, set your desired width and height in pixels, then click Resize Image. Download your resized image instantly — 100% free, no signup, no watermark.' },
            { question: 'Can I resize image to 50KB, 100KB or 200KB?', answer: 'Yes! Use the Target File Size option in Export Settings. Enter 50, 100, or 200 in KB and we will automatically adjust quality to meet your target file size.' },
            { question: 'How do I resize image in cm or inches?', answer: 'Switch the unit from px to cm or inch using the dropdown next to the height field. Enter your dimensions in cm or inches and we convert automatically.' },
            { question: 'Can I resize image for Instagram, Facebook or YouTube?', answer: 'Yes! Use Social Media Presets tab and select your platform. Instagram Post (1080×1080), Facebook Cover (851×315), YouTube Thumbnail (1280×720) and 30+ more presets are available.' },
            { question: 'Will resizing reduce my image quality?', answer: 'No. Our algorithm uses high-quality bicubic interpolation to maintain sharpness. You also control the quality percentage in Export Settings.' },
            { question: 'Is there a file size limit to resize images?', answer: 'You can upload images up to 20MB in size. There is no limit on how many images you can resize.' },
            { question: 'Are my images uploaded or stored?', answer: 'No. All image resizing happens entirely in your browser using JavaScript. Your image never leaves your device and is never uploaded to any server.' },
            { question: 'What image formats can I resize?', answer: 'JPG, JPEG, PNG and WebP are supported as input. You can save your resized image as JPG, PNG or WebP.' },
          ]}
        />

        <CTABanner
          title="Explore 211+ Free AI Tools — All 100% Free"
          subtitle="QuickToolify has image tools, PDF tools, SEO tools, developer tools and more. No account, no hidden charges — just instant results."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
