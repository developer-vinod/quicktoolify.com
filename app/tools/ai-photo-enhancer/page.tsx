import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import AiPhotoEnhancerClient from './AiPhotoEnhancerClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/ai-photo-enhancer`

export const metadata: Metadata = {
  title: 'AI Photo Enhancer — Enhance & Restore Photos Free Online | QuickToolify',
  description: 'Enhance photo quality with AI free online. Sharpen blurry photos, reduce noise, boost clarity & upscale 2x. Best free AI photo enhancer — no signup, no watermark. Powered by Hugging Face swin2SR.',
  keywords: 'ai photo enhancer free, photo enhancer online, enhance image quality ai, sharpen photo online free, ai image enhancer free, photo quality enhancer, enhance blurry photo, ai photo restoration, photo denoiser online free, improve photo quality free, ai enhance image online, upscale photo free',
  openGraph: {
    title: 'AI Photo Enhancer — Enhance & Restore Photos Free Online | QuickToolify',
    description: 'AI-powered photo enhancement. Sharpen, denoise & upscale 2x. Free, no signup, no watermark.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify AI Photo Enhancer' }],
  },
  twitter: { card: 'summary_large_image', title: 'AI Photo Enhancer — Free Online | QuickToolify', description: 'Sharpen blurry photos, reduce noise & upscale 2x with AI. Free, no signup.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'AI Photo Enhancer',
  description: 'Free AI photo enhancer. Sharpen blurry photos, reduce noise, and upscale 2x using Hugging Face swin2SR model. No signup, no watermark.',
  url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '16820', bestRating: '5', worstRating: '1' },
  featureList: ['2x super-resolution', 'Edge sharpening', 'Noise reduction', 'Detail enhancement', 'PNG lossless output', 'No signup', 'No watermark', 'Hugging Face powered'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How does the AI photo enhancer work?', acceptedAnswer: { '@type': 'Answer', text: 'Our AI photo enhancer uses the swin2SR model from Hugging Face — a transformer-based super-resolution model that analyzes your image and reconstructs fine details, sharpens edges, and reduces noise at the pixel level.' } },
    { '@type': 'Question', name: 'Can it fix blurry or low quality photos?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! swin2SR is specifically trained for image restoration and super-resolution. It works well on slightly blurry photos, old scanned images, and low-resolution pictures.' } },
    { '@type': 'Question', name: 'Is the AI photo enhancer free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, 100% free. No signup, no watermark, no credit card. Unlike Remini (subscription) or VanceAI (credits), QuickToolify is completely free.' } },
    { '@type': 'Question', name: 'What is the maximum file size?', acceptedAnswer: { '@type': 'Answer', text: 'Maximum 10MB per image. For larger files, use our AI Image Upscaler which supports up to 20MB via Cloudinary.' } },
    { '@type': 'Question', name: 'How long does enhancement take?', acceptedAnswer: { '@type': 'Answer', text: 'Usually 20–60 seconds. The swin2SR model runs on Hugging Face servers. If the model is cold, first request may take up to 90 seconds.' } },
    { '@type': 'Question', name: 'What output format is produced?', acceptedAnswer: { '@type': 'Answer', text: 'Output is PNG — lossless format preserving all enhancement quality. No compression artifacts.' } },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'AI Photo Enhancer', item: TOOL },
  ],
}

export default function AiPhotoEnhancerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="AI Photo Enhancer"
          subtitle="Enhance, Sharpen &amp; Restore Photos Free with AI"
          description="AI-powered photo enhancement using swin2SR. Sharpen blurry photos, reduce noise, upscale 2x. No signup, no watermark, 100% free."
          rating={4.8} reviews="16.8K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="ai-photo-enhancer"
          iconBg="#e0f7fa" iconColor="#0891b2"
        />

        <SimpleAdSlots position="top" />
        <AiPhotoEnhancerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">16K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">swin2SR</span><span className="j2p-stat-lbl">AI Model (HF)</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">2x</span><span className="j2p-stat-lbl">Super-Resolution</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">PNG</span><span className="j2p-stat-lbl">Lossless Output</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free — No Signup</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About AI Photo Enhancer">
          <div className="j2p-seo-content">
            <h2 id="about">AI Photo Enhancer — Sharpen & Improve Photo Quality Free</h2>
            <p>
              QuickToolify&apos;s <strong>free AI photo enhancer</strong> uses the <strong>swin2SR model</strong> from Hugging Face —
              a state-of-the-art transformer-based super-resolution AI. It analyzes your photo at the pixel level,
              reconstructs fine details, sharpens edges, and reduces noise to deliver a cleaner, sharper, higher-resolution result.
              No Remini subscription, no VanceAI credits — 100% free.
            </p>

            <h3 id="usecases">When to Use AI Photo Enhancer</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📷', title: 'Old Photos',         desc: 'Restore old, scanned, or low-resolution photos to sharper, cleaner versions.' },
                { icon: '🤳', title: 'Blurry Selfies',     desc: 'Fix slightly blurry or out-of-focus smartphone photos.' },
                { icon: '🛍️', title: 'Product Photos',    desc: 'Improve quality of low-res product images for e-commerce listings.' },
                { icon: '👤', title: 'Profile Photos',     desc: 'Enhance portrait photos for professional profiles and resumes.' },
                { icon: '🖨️', title: 'Print Quality',     desc: 'Boost resolution before printing to avoid pixelation.' },
                { icon: '📰', title: 'Scanned Documents',  desc: 'Sharpen scanned documents and images for better readability.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="after">After Enhancing — Next Steps</h3>
            <ol className="j2p-steps-list">
              <li><Link href="/tools/image-compressor" className="j2p-inline-link">Compress the enhanced image</Link> to reduce file size</li>
              <li><Link href="/tools/image-background-remover" className="j2p-inline-link">Remove background</Link> from your enhanced photo</li>
              <li><Link href="/tools/ai-image-upscaler" className="j2p-inline-link">Further upscale 4x</Link> using Cloudinary AI</li>
            </ol>
          </div>
        </section>

        <HowItWorks
          title="How to Enhance Photos with AI in 3 Steps"
          subtitle="swin2SR AI — real enhancement in under a minute"
          steps={[
            { number: '1', title: 'Upload Photo', description: 'Upload your JPG, PNG or WebP photo. Max 10MB. Drag & drop or browse.' },
            { number: '2', title: 'AI Enhances', description: 'Hugging Face swin2SR model analyzes and reconstructs your image — sharpening, denoising, and upscaling 2x.' },
            { number: '3', title: 'Download PNG', description: 'Download your enhanced lossless PNG. No watermark, no signup, completely free.' },
          ]}
        />
        <WhyChoose
          title="Why QuickToolify is the Best Free AI Photo Enhancer"
          features={[
            { title: 'Real AI — Not Just Filters', description: 'swin2SR is a neural network trained for image restoration — not basic sharpening or contrast filters.' },
            { title: 'Hugging Face swin2SR Model', description: 'Microsoft\'s Swin Transformer V2 for image super-resolution — state-of-the-art quality.' },
            { title: '2x Super-Resolution', description: 'AI reconstructs missing pixels to genuinely upscale your image with sharp, natural-looking details.' },
            { title: '100% Free — No Credits', description: 'Unlike Remini (subscription), VanceAI (credits), and Topaz (one-time $99 license), QuickToolify is completely free.' },
            { title: 'No Watermark', description: 'Download clean PNG files with no branding. Your enhanced photo is yours.' },
            { title: 'Secure Processing', description: 'Images are processed server-side via secure HTTPS and never stored — deleted immediately after processing.' },
          ]}
        />

        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Image Enhancement Tools"
          tools={[
            { name: 'AI Image Upscaler',        description: 'Upscale images 2x or 4x with Cloudinary AI', slug: 'ai-image-upscaler' },
            { name: 'Image Background Remover',  description: 'Remove backgrounds with AI',                 slug: 'image-background-remover' },
            { name: 'AI Image Generator',        description: 'Generate images from text prompts',          slug: 'ai-image-generator' },
            { name: 'Image Compressor',          description: 'Compress enhanced images',                   slug: 'image-compressor' },
            { name: 'Image Resizer',             description: 'Resize to exact pixel dimensions',           slug: 'image-resizer' },
            { name: 'Image Cropper',             description: 'Crop to any size or ratio',                  slug: 'image-cropper' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ
          title="Frequently Asked Questions — AI Photo Enhancer"
          subtitle="Everything about enhancing photos with AI"
          faqs={[
            { question: 'How does the AI photo enhancer work?', answer: 'Uses swin2SR model from Hugging Face — a transformer super-resolution model that reconstructs fine details, sharpens edges, and reduces noise.' },
            { question: 'Can it fix blurry or low quality photos?', answer: 'Yes! swin2SR is trained for image restoration and super-resolution. Works well on blurry, old scanned, and low-resolution images.' },
            { question: 'Is the AI photo enhancer free?', answer: 'Yes, 100% free. No signup, no watermark, no credit card. Unlike Remini and VanceAI, QuickToolify is completely free.' },
            { question: 'What is the maximum file size?', answer: 'Maximum 10MB per image. For larger files, use our AI Image Upscaler which supports up to 20MB.' },
            { question: 'How long does enhancement take?', answer: 'Usually 20–60 seconds. First request may take up to 90 seconds if model is cold.' },
            { question: 'What output format is produced?', answer: 'Output is PNG — lossless format preserving all enhancement quality without compression artifacts.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="Image tools, PDF tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
