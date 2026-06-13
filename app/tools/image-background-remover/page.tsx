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

const SITE = 'https://quicktoolify-com.vercel.app'
const TOOL = `${SITE}/tools/image-background-remover`

export const metadata: Metadata = {
  title: 'Image Background Remover - Remove Background from Image Free Online | QuickToolify',
  description: 'Remove background from image FREE online in seconds. AI-powered background remover for photos, product images & portraits. Download transparent PNG instantly. No signup, no watermark, 100% free.',
  keywords: 'image background remover, remove background from image, background remover free, remove background online free, background eraser, remove image background, transparent background maker, remove bg free, remove background from photo, background remover online, remove background from image free online, image background change, remove background HD quality, remove background multiple images online free',
  openGraph: {
    title: 'Image Background Remover — Remove Background from Image Free Online',
    description: 'Remove background from any image instantly with AI. Download transparent PNG free. No signup required. Works on photos, products, logos & portraits.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify Background Remover' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Remove Background from Image Free — AI Background Remover',
    description: 'AI removes background from any photo in seconds. Transparent PNG download. 100% free, no signup.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Image Background Remover',
  description: 'Free AI-powered image background remover. Remove backgrounds from photos, product images and portraits instantly. Download transparent PNG.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '10200', bestRating: '5' },
  featureList: ['AI background removal', 'Transparent PNG output', 'No signup required', 'Free forever', 'Works on portraits, products & logos', 'Browser-based processing'],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to remove background from image for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your image on QuickToolify, our AI automatically detects and removes the background in seconds. Download your transparent PNG — 100% free, no signup required.' } },
    { '@type': 'Question', name: 'Can I remove background from multiple images online free?', acceptedAnswer: { '@type': 'Answer', text: 'You can remove background from one image at a time for free. Batch processing is coming soon. Each removal is completely free with no limits.' } },
    { '@type': 'Question', name: 'How to remove background from image in HD quality?', acceptedAnswer: { '@type': 'Answer', text: 'Our AI model processes your full-resolution image and outputs a high-quality transparent PNG at the same resolution as your original.' } },
    { '@type': 'Question', name: 'Does this background remover work on product photos?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Our AI works excellently on product photos, portraits, logos, illustrations and more. It detects edges with pixel-perfect precision.' } },
    { '@type': 'Question', name: 'Is my image data secure?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. All processing runs entirely in your browser. Your images never leave your device and are never uploaded to any server.' } },
  ],
}

export default function ImageBackgroundRemoverPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Image Background Remover"
          subtitle="Remove Background from Image Free — AI-Powered, Instant & Accurate."
          description="Remove background from photos, products & portraits in seconds. Download transparent PNG free. No signup, no watermark."
          rating={4.9}
          reviews="10.2K+ Reviews"
          category="Image Tools"
          categorySlug="image-tools"
          slug="image-background-remover"
          iconBg="#dbeafe"
          iconColor="#3b82f6"
        />

        <SimpleAdSlots position="top" />
        <ImageBgUploaderClient />
        <SimpleAdSlots position="between" />

        {/* SEO content block */}
        <section className="tool-seo-section">
          <h2>Remove Background from Image Online Free — AI Background Remover</h2>
          <p>
            QuickToolify&apos;s <strong>free background remover</strong> uses advanced AI to <strong>remove background from image</strong> automatically in seconds.
            Upload any JPG, PNG or WebP photo and our AI instantly detects the subject, removes the background and delivers a
            <strong>transparent PNG</strong> you can download for free — no signup, no watermark, no hidden charges.
          </p>
          <h3>Remove Background from Photos, Products & Portraits</h3>
          <p>
            Whether you need to <strong>remove background from product photos</strong> for e-commerce, create transparent logos, edit portraits,
            or make profile photos — our AI handles all image types with pixel-perfect edge detection.
            Get a clean, professional cutout every time.
          </p>
          <h3>Change Image Background Online Free</h3>
          <p>
            After removing the background, you can <strong>change image background</strong> to any color or new photo using image editors.
            Our tool outputs a transparent PNG that works with Photoshop, Canva, Microsoft Word, PowerPoint and any design tool.
          </p>
          <h3>Remove Background in HD Quality</h3>
          <p>
            Our AI model processes your image at <strong>full resolution</strong> — no downscaling.
            Get <strong>HD quality background removal</strong> with clean edges, fine hair details and complex object outlines preserved perfectly.
          </p>
        </section>

        <HowItWorks
          title="How to Remove Background from Image in 3 Steps"
          subtitle="AI removes background automatically — no manual selection needed"
          steps={[
            { number: '1', title: 'Upload Photo', description: 'Upload JPG, PNG or WebP image. Works on portraits, products, logos & more.' },
            { number: '2', title: 'AI Removes BG', description: 'Our AI model automatically detects subject edges and removes the background instantly.' },
            { number: '3', title: 'Download PNG', description: 'Download your transparent PNG for free. No watermark, no signup.' },
          ]}
        />

        <WhyChoose
          title="Why Use QuickToolify Background Remover?"
          features={[
            { title: 'AI-Powered Precision', description: 'Smart AI detects fine details — hair, fur, complex edges — with pixel-perfect accuracy.' },
            { title: 'Works on Any Image', description: 'Portraits, product photos, logos, illustrations, animals — our AI handles all image types.' },
            { title: 'HD Transparent PNG Output', description: 'Full-resolution transparent PNG output. Same quality as your original image.' },
            { title: 'Remove Background Free', description: 'Completely free, no limits on how many backgrounds you remove.' },
            { title: 'No Signup Required', description: 'No account, no email, no credit card. Just upload and download.' },
            { title: '100% Private — Browser-Based', description: 'Your images never leave your device. All processing runs locally in your browser.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Image Editing Tools"
          tools={[
            { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' },
            { name: 'Image Resizer', description: 'Resize images to any dimension free', slug: 'image-resizer' },
            { name: 'Image Cropper', description: 'Crop image to any size or ratio', slug: 'image-cropper' },
            { name: 'AI Image Upscaler', description: 'Enhance & upscale images with AI', slug: 'ai-image-upscaler' },
            { name: 'JPG to PNG Converter', description: 'Convert JPG to transparent PNG', slug: 'jpg-to-png' },
            { name: 'PNG to JPG Converter', description: 'Convert PNG images to JPG', slug: 'png-to-jpg' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions — Background Remover"
          subtitle="Everything about removing backgrounds from images online free"
          faqs={[
            { question: 'How to remove background from image for free?', answer: 'Simply upload your image on QuickToolify Background Remover. Our AI automatically removes the background in seconds. Download your transparent PNG — 100% free, no signup.' },
            { question: 'Can I remove background from multiple images online free?', answer: 'You can remove one image background at a time for free with no limits. Process as many images as you need, one by one.' },
            { question: 'How to remove background in HD quality?', answer: 'Our AI processes your image at full resolution. The output transparent PNG is the same size and quality as your original image — no downscaling.' },
            { question: 'Does it work on hair and complex edges?', answer: 'Yes! Our isnet AI model is specifically trained to detect fine details like hair strands, fur, transparent objects and complex backgrounds.' },
            { question: 'Can I remove background from product photos?', answer: 'Absolutely. Our background remover works excellently on product photos, making it perfect for e-commerce listings on Amazon, Flipkart, Shopify and more.' },
            { question: 'What format is the output in?', answer: 'The result is downloaded as a high-quality transparent PNG file that works in any design tool including Canva, Photoshop and PowerPoint.' },
            { question: 'How to change image background after removing?', answer: 'Download the transparent PNG from QuickToolify, then open it in Canva or Photoshop to add any new background color or image.' },
            { question: 'Is my image stored on your servers?', answer: 'No. All processing runs in your browser using WebAssembly. Your images never leave your device.' },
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
