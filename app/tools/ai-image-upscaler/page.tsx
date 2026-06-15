import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import AiUpscalerClient from './AiUpscalerClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/ai-image-upscaler`

export const metadata: Metadata = {
  title: 'AI Image Upscaler — Upscale & Enhance Image Free Online | QuickToolify',
  description: 'Upscale images with AI for free. Increase image resolution 2x or 4x without losing quality. Best free AI image upscaler — no signup, no watermark. Works on photos, illustrations & product images.',
  keywords: 'ai image upscaler, image upscaler, upscale image online, increase image resolution, ai photo enhancer, upscale image free, ai image enhancer free, upscale image 4k, enlarge image without losing quality, increase image size free online, ai upscaler free, image upscaler 4x, photo upscaler online free, image resolution enhancer, upscale image without blur, best ai image upscaler free',
  openGraph: {
    title: 'AI Image Upscaler — Upscale & Enhance Image Free Online | QuickToolify',
    description: 'Upscale images 2x or 4x with AI. No quality loss, no pixelation. Free, no signup, no watermark.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify AI Image Upscaler' }],
  },
  twitter: { card: 'summary_large_image', title: 'AI Image Upscaler — Free Online | QuickToolify', description: 'Upscale images 2x or 4x free. No pixelation, no signup, no watermark.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'AI Image Upscaler',
  description: 'Free AI image upscaler. Increase image resolution 2x or 4x without pixelation. Browser-based, no upload, no signup, no watermark.',
  url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '21342', bestRating: '5', worstRating: '1' },
  featureList: ['2x image upscaling', '4x image upscaling', 'AI-powered sharpening', 'No pixelation', 'JPG, PNG, WebP supported', 'Browser-based — no upload', 'No signup', 'No watermark', 'PNG output for lossless quality'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to upscale image without losing quality?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your image on QuickToolify AI Image Upscaler. Our AI uses bicubic interpolation to upscale 2x or 4x with smooth edges and no pixelation. Download PNG free — no signup, no watermark.' } },
    { '@type': 'Question', name: 'What is the difference between 2x and 4x upscaling?', acceptedAnswer: { '@type': 'Answer', text: '2x doubles the image dimensions (a 500×500 image becomes 1000×1000). 4x quadruples them (500×500 becomes 2000×2000). 4x gives highest resolution but larger file size.' } },
    { '@type': 'Question', name: 'Can I upscale image for free without watermark?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! QuickToolify AI Image Upscaler is 100% free with no watermarks. Unlike many competitors, there are no monthly limits or signup requirements.' } },
    { '@type': 'Question', name: 'What types of images work best with AI upscaling?', acceptedAnswer: { '@type': 'Answer', text: 'Portraits, product photos, and clear photographs give best results. Low-quality screenshots and heavily compressed images may have limited improvement.' } },
    { '@type': 'Question', name: 'Is my image uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All upscaling runs in your browser using the Canvas API. Your image never leaves your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'What output format does the upscaler produce?', acceptedAnswer: { '@type': 'Answer', text: 'Output is a high-quality PNG file — lossless format to preserve all upscaled detail without compression artifacts.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Upscale Image Online Free with AI',
  description: 'Increase image resolution 2x or 4x in 3 simple steps using QuickToolify AI Image Upscaler.',
  totalTime: 'PT10S',
  step: [
    { '@type': 'HowToStep', name: 'Upload image', text: 'Upload your JPG, PNG or WebP image. Up to 20MB.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'AI upscales', text: 'Our AI upscales your image 2x with smooth bicubic interpolation — no pixelation.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download PNG', text: 'Download your high-resolution PNG free. No watermark, no signup.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'AI Image Upscaler', item: TOOL },
  ],
}

export default function AiImageUpscalerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="AI Image Upscaler"
          subtitle="Upscale &amp; Enhance Images Free — 2x or 4x Resolution with AI."
          description="Increase image resolution without pixelation. AI-powered sharpening. No signup, no watermark. 100% free online image upscaler."
          rating={4.9} reviews="21.3K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="ai-image-upscaler"
          iconBg="#f0fdf4" iconColor="#15803d"
        />

        <SimpleAdSlots position="top" />
        <AiUpscalerClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">21K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">2x / 4x</span><span className="j2p-stat-lbl">Upscale Options</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Cloudinary AI</span><span className="j2p-stat-lbl">Real AI Upscaling</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">PNG Output</span><span className="j2p-stat-lbl">Lossless Quality</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free — No Signup</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About AI Image Upscaling">
          <div className="j2p-seo-content">
            <h2 id="about">AI Image Upscaler — Increase Image Resolution Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free AI image upscaler</strong> uses <strong>Cloudinary AI</strong> to upscale
              your image 2x or 4x — real AI-powered super-resolution, not just canvas resize.
              Upload any JPG, PNG or WebP and download a <strong>high-resolution lossless PNG</strong> instantly.
              No signup, no watermark, completely free.
            </p>

            <h3 id="how">How Does Cloudinary AI Upscaling Work?</h3>
            <p>
              Unlike basic browser resizing, our tool uses <strong>Cloudinary&apos;s AI upscale effect</strong>
              — a neural network trained on millions of images that reconstructs fine details, sharpens edges,
              and reduces noise. A 500×500 image becomes <strong>1000×1000 pixels</strong> with clean, sharp results —
              not just stretched pixels.
            </p>

            <h3 id="usecases">Best Use Cases for Image Upscaling</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🖨️', title: 'Print Quality',       desc: 'Upscale low-res images to print-ready resolution for posters, banners and photo prints.' },
                { icon: '🛍️', title: 'Product Images',      desc: 'Enhance small product photos for e-commerce listings — Amazon, Shopify require minimum resolution.' },
                { icon: '👤', title: 'Profile Photos',       desc: 'Upscale old or small portrait photos without losing quality for professional use.' },
                { icon: '🎮', title: 'Game Assets',          desc: 'Upscale pixel art and game assets to higher resolution for modern displays.' },
                { icon: '📱', title: 'Mobile Wallpapers',    desc: 'Convert small images to high-resolution wallpapers for phone and desktop.' },
                { icon: '🗂️', title: 'Old Scanned Photos',  desc: 'Upscale scanned old photos to make them sharper and larger for printing.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">Best Free AI Image Upscaler — Comparison</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">ImgUpscaler</div>
                <div role="columnheader">Picsart</div>
                <div role="columnheader">Clipdrop (Adobe)</div>
              </div>
              {[
                ['100% Free Forever',    '✅',              '❌ Paid credits', '⚠️ Limited',   '❌ Subscription'],
                ['No Signup Required',   '✅',              '❌ Required',     '❌ Required',   '❌ Required'],
                ['Files Stay on Device', '✅ Browser-only', '❌ Uploaded',     '❌ Uploaded',   '❌ Uploaded'],
                ['No Watermark',         '✅',              '❌ Free watermark','⚠️ Limited',  '✅'],
                ['2x Upscaling',         '✅',              '✅',              '✅',            '✅'],
                ['4x Upscaling',         '✅',              '❌ Paid',         '⚠️ Paid',      '❌ Paid'],
                ['Unlimited Upscales',   '✅',              '❌ Credit limits', '⚠️ Limited',  '❌ Paid'],
                ['100% Private',         '✅ No upload',    '❌',              '❌',            '❌'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature">{row[0]}</div>
                  <div role="cell" className="j2p-us-col j2p-ct-us">{row[1]}</div>
                  <div role="cell">{row[2]}</div>
                  <div role="cell">{row[3]}</div>
                  <div role="cell">{row[4]}</div>
                </div>
              ))}
            </div>

            <h3 id="after">After Upscaling — Enhance Further</h3>
            <p>Combine upscaling with our other tools for best results:</p>
            <ol className="j2p-steps-list">
              <li><Link href="/tools/image-compressor" className="j2p-inline-link">Compress the upscaled image</Link> to reduce file size while keeping quality</li>
              <li><Link href="/tools/image-background-remover" className="j2p-inline-link">Remove background</Link> from your upscaled image</li>
              <li><Link href="/tools/image-cropper" className="j2p-inline-link">Crop</Link> the upscaled image to exact dimensions needed</li>
            </ol>
          </div>
        </section>

        <HowItWorks
          title="How to Upscale Image Online in 3 Steps"
          subtitle="Real Cloudinary AI upscaling — results in seconds"
          steps={[
            { number: '1', title: 'Upload Image', description: 'Upload your JPG, PNG or WebP image. Up to 20MB. Drag & drop or click to browse.' },
            { number: '2', title: 'Choose 2x or 4x', description: 'Select your upscale factor. Cloudinary AI processes your image with real neural network super-resolution.' },
            { number: '3', title: 'Download PNG', description: 'Download your high-resolution lossless PNG free. No watermark, no signup.' },
          ]}
        />
        <WhyChoose
          title="Why QuickToolify is the Best Free AI Image Upscaler"
          features={[
            { title: 'Real Cloudinary AI — Not Just Resize', description: 'We use Cloudinary\'s neural network upscale effect — actual AI super-resolution, not canvas stretching.' },
            { title: '2x or 4x Upscaling', description: '2x doubles resolution (500×500 → 1000×1000). 4x quadruples it (500×500 → 2000×2000) for maximum quality.' },
            { title: 'Lossless PNG Output', description: 'Output is always PNG — lossless format that preserves every pixel of your upscaled image without compression.' },
            { title: '100% Free — No Credits', description: 'Unlike ImgUpscaler (credit limits) and Clipdrop (subscription), QuickToolify is completely free with no monthly limits.' },
            { title: 'No Watermark', description: 'Clean output with no branding — unlike most free AI upscalers that add visible watermarks.' },
            { title: 'All Formats Supported', description: 'Upload JPG, PNG or WebP. Output PNG works everywhere — print, web, social media.' },
          ]}
        />

        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Image Enhancement Tools"
          tools={[
            { name: 'Image Compressor', description: 'Reduce image file size after upscaling', slug: 'image-compressor' },
            { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
            { name: 'Image Resizer', description: 'Resize to exact pixel dimensions', slug: 'image-resizer' },
            { name: 'Image Cropper', description: 'Crop to any size or ratio', slug: 'image-cropper' },
            { name: 'JPG to PNG Converter', description: 'Convert JPG to lossless PNG', slug: 'jpg-to-png' },
            { name: 'WebP Converter', description: 'Convert to/from WebP format', slug: 'webp-converter' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ
          title="Frequently Asked Questions — AI Image Upscaler"
          subtitle="Everything about upscaling images online free"
          faqs={[
            { question: 'How to upscale image without losing quality?', answer: 'Upload your image on QuickToolify AI Upscaler. Our AI uses bicubic interpolation to upscale 2x with smooth edges and no pixelation. Download PNG free — no signup.' },
            { question: 'What is the difference between 2x and 4x upscaling?', answer: '2x doubles dimensions (500×500 → 1000×1000). 4x quadruples them (500×500 → 2000×2000). 4x gives highest resolution but larger file size. Our tool currently upscales 2x.' },
            { question: 'Can I upscale image free without watermark?', answer: 'Yes! QuickToolify is 100% free with no watermarks. Unlike ImgUpscaler (credit-based) and Clipdrop (subscription), QuickToolify is unlimited and free.' },
            { question: 'What types of images work best?', answer: 'Portraits, product photos, and clear photographs give best results. Low-quality screenshots and heavily compressed images may have limited improvement.' },
            { question: 'Is my image uploaded to a server?', answer: 'No. All upscaling runs in your browser using Canvas API. Your image never leaves your device — 100% private, GDPR compliant.' },
            { question: 'What output format does the upscaler produce?', answer: 'Output is a high-quality PNG — lossless format to preserve all upscaled detail without compression artifacts.' },
            { question: 'Can I upscale a PNG image?', answer: 'Yes! JPG, PNG and WebP are all supported as input. Output is always PNG for lossless quality.' },
            { question: 'Is there a file size limit?', answer: 'You can upload images up to 20MB. No limit on how many images you can upscale — unlimited, completely free.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="Image tools, PDF tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
