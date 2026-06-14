import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageCropperClient from './ImageCropperClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/image-cropper`

export const metadata: Metadata = {
  title: 'Image Cropper — Crop Image Online Free with Live Preview | QuickToolify',
  description: 'Crop images online FREE with live preview. Drag to crop any area, use aspect ratio presets (1:1, 16:9), social media sizes (Instagram, YouTube, passport). No signup, no watermark, 100% free. JPG, PNG, WebP supported.',
  keywords: 'crop image online, image cropper, photo cropper, crop photo free, online image crop tool, crop image to specific size, crop image for instagram, crop image free, image crop tool online, crop photo online free, crop image without watermark, crop jpg online free, crop png online, crop image for passport, free image cropper with preview, crop image to exact pixels, image cropper no upload, crop image in browser',
  openGraph: {
    title: 'Image Cropper — Crop Image Online Free | QuickToolify',
    description: 'Crop images to any size or aspect ratio online. Instagram, passport, custom crop — free, no signup, no watermark.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify Image Cropper' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Image Cropper — Crop Image Online Free | QuickToolify',
    description: 'Crop images to any size free. Instagram, passport, custom ratios. No signup, no watermark.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Image Cropper',
  description: 'Free online image cropper. Crop JPG, PNG, WebP images to any size, dimension or aspect ratio. Browser-based — no upload, no signup, no watermark.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '13924', bestRating: '5', worstRating: '1' },
  featureList: [
    'Crop to exact pixel dimensions',
    'Aspect ratio presets (1:1, 16:9, 4:3, 3:2)',
    'Crop for Instagram, Facebook, passport',
    'Full resolution output — zero quality loss',
    'JPG, PNG, WebP supported',
    'Browser-based — 100% private',
    'No signup required',
    'No watermark',
    'Unlimited free crops',
  ],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to crop an image online for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your image on QuickToolify Image Cropper, drag to select the crop area or choose an aspect ratio preset, then click Crop Image. Download your cropped image free — no signup, no watermark.' } },
    { '@type': 'Question', name: 'Can I crop image to a specific pixel size?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Enter exact pixel dimensions for your crop area. Our tool crops your image to precisely the dimensions you specify.' } },
    { '@type': 'Question', name: 'How to crop image for Instagram?', acceptedAnswer: { '@type': 'Answer', text: 'Use the 1:1 square aspect ratio preset. Upload your image and select 1:1. The crop area automatically snaps to square — perfect for Instagram posts (1080×1080).' } },
    { '@type': 'Question', name: 'Will cropping reduce image quality?', acceptedAnswer: { '@type': 'Answer', text: 'No. The cropped area is exported at full original resolution. No compression is applied during cropping, so quality is preserved perfectly.' } },
    { '@type': 'Question', name: 'What aspect ratios are available?', acceptedAnswer: { '@type': 'Answer', text: 'Free crop (any shape), 1:1 (square/Instagram), 16:9 (widescreen/YouTube), 4:3, 3:2, and more preset ratios are available.' } },
    { '@type': 'Question', name: 'What image formats can I crop?', acceptedAnswer: { '@type': 'Answer', text: 'JPG, PNG, and WebP images are all supported. Output is a high-quality JPG file.' } },
    { '@type': 'Question', name: 'Is my image uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All cropping happens locally in your browser. Your image never leaves your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'How to crop image for passport photo?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your photo and use custom crop with the specific passport dimensions required (e.g., 413×531 pixels for 35×45mm at 300 DPI).' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Crop Image Online Free',
  description: 'Crop your image to any size, aspect ratio or pixel dimension in 3 simple steps using QuickToolify Image Cropper — no signup, no watermark.',
  totalTime: 'PT15S',
  supply: [{ '@type': 'HowToSupply', name: 'A JPG, PNG or WebP image file (up to 20MB)' }],
  tool: [{ '@type': 'HowToTool', name: 'QuickToolify Image Cropper', url: TOOL }],
  step: [
    { '@type': 'HowToStep', name: 'Upload your image', text: 'Drag & drop your JPG, PNG or WebP image onto the uploader, or click to browse.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Select crop area', text: 'Drag to select your desired crop area, or choose an aspect ratio preset like 1:1 for Instagram or 16:9 for YouTube thumbnails.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download cropped image', text: 'Click Crop Image and download your cropped photo instantly. No watermark, no signup, completely free.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'Image Cropper', item: TOOL },
  ],
}

export default function ImageCropperPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Image Cropper"
          subtitle="Crop Images Online Free — Any Size, Shape or Aspect Ratio."
          description="Crop photos for Instagram, passport, YouTube. Custom dimensions. No signup, no watermark, 100% free."
          rating={4.8}
          reviews="13.9K+ Reviews"
          category="Image Tools"
          categorySlug="image-tools"
          slug="image-cropper"
          iconBg="#cffafe"
          iconColor="#0891b2"
        />

        <SimpleAdSlots position="top" />
        <ImageCropperClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">13K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">1:1 / 16:9 / 4:3</span><span className="j2p-stat-lbl">Aspect Ratio Presets</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Custom px</span><span className="j2p-stat-lbl">Exact Dimensions</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">0%</span><span className="j2p-stat-lbl">Quality Loss</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About Image Cropping">
          <div className="j2p-seo-content">
            <h2 id="about">Image Cropper — Crop Images Online Free to Any Size</h2>
            <p>
              QuickToolify&apos;s <strong>free online image cropper</strong> lets you crop any JPG, PNG or WebP image to exact pixel
              dimensions, custom aspect ratios or preset sizes — entirely in your browser. No software, no signup, no watermark.
            </p>

            <h3 id="usecases">Crop Images for Every Purpose</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📸', title: 'Instagram Square', desc: '1:1 square crop (1080×1080) for Instagram posts — perfect fit every time.' },
                { icon: '🎬', title: 'YouTube Thumbnail', desc: '16:9 widescreen crop for YouTube thumbnails (1280×720).' },
                { icon: '🪪', title: 'Passport / ID Photo', desc: 'Crop to exact passport dimensions (35×45mm or custom px).' },
                { icon: '💼', title: 'LinkedIn Profile', desc: 'Square crop (400×400) for LinkedIn and other professional profiles.' },
                { icon: '🖼️', title: 'Remove Unwanted Areas', desc: 'Remove distracting backgrounds, borders or people from photos.' },
                { icon: '🛍️', title: 'Product Photos', desc: 'Crop product images to square for e-commerce listings (Amazon, Shopify).' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">Best Free Image Cropper — How We Compare</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">ILoveIMG</div>
                <div role="columnheader">Canva</div>
                <div role="columnheader">Adobe Express</div>
              </div>
              {[
                ['100% Free Forever',      '✅',               '⚠️ Limited',        '⚠️ Limited free',   '⚠️ Limited free'],
                ['No Signup Required',     '✅',               '✅',                 '❌ Required',        '❌ Required'],
                ['Files Stay on Device',   '✅ Browser-only',  '❌ Uploaded',        '❌ Uploaded',        '❌ Uploaded'],
                ['Custom Pixel Dimensions','✅',               '✅',                 '✅',                 '✅'],
                ['No Watermark',           '✅',               '✅',                 '⚠️ Free has limits', '⚠️ Free has limits'],
                ['Unlimited Crops',        '✅',               '⚠️ Limited',        '⚠️ Limited',        '⚠️ Limited'],
                ['100% Private',           '✅ No upload',     '❌',                 '❌',                 '❌'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature">{row[0]}</div>
                  <div role="cell" className="j2p-us-col j2p-ct-us" dangerouslySetInnerHTML={{ __html: row[1] }} />
                  <div role="cell" dangerouslySetInnerHTML={{ __html: row[2] }} />
                  <div role="cell" dangerouslySetInnerHTML={{ __html: row[3] }} />
                  <div role="cell" dangerouslySetInnerHTML={{ __html: row[4] }} />
                </div>
              ))}
            </div>

            <h3 id="after-crop">After Cropping — What Next?</h3>
            <p>Once you&apos;ve cropped your image, further enhance it with our other free tools:</p>
            <ol className="j2p-steps-list">
              <li>Use <Link href="/tools/image-compressor" className="j2p-inline-link">Image Compressor</Link> to reduce file size for faster web loading</li>
              <li>Use <Link href="/tools/image-resizer" className="j2p-inline-link">Image Resizer</Link> to resize to exact pixel dimensions after cropping</li>
              <li>Use <Link href="/tools/image-background-remover" className="j2p-inline-link">Background Remover</Link> to remove background from your cropped subject</li>
              <li>Use <Link href="/tools/jpg-to-png" className="j2p-inline-link">JPG to PNG</Link> to convert to lossless PNG format</li>
            </ol>
          </div>
        </section>

        <HowItWorks
          title="How to Crop Image Online in 3 Steps"
          subtitle="Fastest free image cropper — precise results in seconds"
          steps={[
            { number: '1', title: 'Upload Image', description: 'Upload your JPG, PNG or WebP image. Drag & drop or click to browse. Up to 20MB.' },
            { number: '2', title: 'Select Crop Area', description: 'Drag to select area, choose preset ratio (1:1, 16:9, 4:3) or enter exact pixel dimensions.' },
            { number: '3', title: 'Download Free', description: 'Download your cropped image instantly. No watermark, no signup, completely free.' },
          ]}
        />

        <WhyChoose
          title="Why Use QuickToolify Image Cropper?"
          features={[
            { title: 'Exact Pixel Dimensions', description: 'Enter exact width & height in pixels. Crop to precisely 400×400, 1080×1080 or any custom size.' },
            { title: 'Aspect Ratio Presets', description: '1:1 (Instagram), 16:9 (YouTube/widescreen), 4:3, 3:2 — all common ratios available in one click.' },
            { title: 'Zero Quality Loss', description: 'Cropping does not compress or re-encode. Output is at full original resolution — pixel-perfect.' },
            { title: 'JPG, PNG & WebP Support', description: 'All major image formats supported — upload any and download your cropped result.' },
            { title: 'Browser-Based — Zero Upload', description: 'Your images never leave your device. All processing is local — GDPR compliant, 100% private.' },
            { title: 'Completely Free — No Limits', description: 'No monthly limits, no signup, no watermark. Crop unlimited images for free, forever.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Image Tools"
          tools={[
            { name: 'Image Resizer', description: 'Resize to exact pixel dimensions', slug: 'image-resizer' },
            { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' },
            { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
            { name: 'JPG to PNG Converter', description: 'Convert JPG to lossless PNG', slug: 'jpg-to-png' },
            { name: 'Image to PDF', description: 'Convert images to PDF document', slug: 'image-to-pdf' },
            { name: 'WebP Converter', description: 'Convert to/from WebP format', slug: 'webp-converter' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions — Image Cropper"
          subtitle="Everything about cropping images online free"
          faqs={[
            { question: 'How to crop an image online for free?', answer: 'Upload your image on QuickToolify Image Cropper, select the crop area or aspect ratio, then click Crop Image. Download free — no signup, no watermark.' },
            { question: 'Can I crop image to a specific pixel size?', answer: 'Yes! Enter exact width and height in pixels. Our tool crops to precisely the dimensions you specify.' },
            { question: 'How to crop image for Instagram?', answer: 'Use the 1:1 square aspect ratio preset. The crop area automatically snaps to square — perfect for Instagram posts.' },
            { question: 'Will cropping reduce image quality?', answer: 'No. The cropped area is exported at full original resolution. No compression applied during cropping.' },
            { question: 'What aspect ratios are available?', answer: 'Free crop (any shape), 1:1 (square/Instagram), 16:9 (widescreen/YouTube), 4:3, 3:2 and more presets available.' },
            { question: 'How to crop image for passport photo?', answer: 'Upload your photo and enter the specific passport dimensions (e.g., 413×531 pixels for 35×45mm at 300 DPI). Our tool crops to exactly those dimensions.' },
            { question: 'What image formats can I crop?', answer: 'JPG, PNG and WebP are all supported as input. Output is a high-quality JPG file.' },
            { question: 'Is my image uploaded to a server?', answer: 'No. All cropping happens locally in your browser. Your image never leaves your device — 100% private, GDPR compliant.' },
          ]}
        />

        <CTABanner
          title="Explore 211+ Free AI-Powered Tools"
          subtitle="Image tools, PDF tools, SEO tools and more. No account needed."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
