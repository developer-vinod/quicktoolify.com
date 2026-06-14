import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageCompressorClient from './ImageCompressorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/image-compressor`

export const metadata: Metadata = {
  title: 'Image Compressor — Compress Images Online Free Without Quality Loss | QuickToolify',
  description: 'Compress images online FREE without losing quality. Reduce JPG, PNG, WebP file size up to 90% in seconds. Compress image to 50KB, 100KB, 200KB, 1MB. No signup, no watermark. Best TinyPNG alternative — 100% free.',
  keywords: 'image compressor, compress image online, reduce image size, compress jpg online free, compress png online, image compressor free, compress image without losing quality, reduce image file size, image compressor online, compress image to 50kb, compress image to 100kb, compress image to 200kb, compress image to 1mb, compress image size, image size reducer, photo compressor, compress jpeg online free, tinypng alternative, image optimizer online free, compress image for web, reduce image size online free, compress image for whatsapp',
  openGraph: {
    title: 'Image Compressor — Compress Images Online Free Without Quality Loss',
    description: 'Reduce JPG, PNG, WebP image file size up to 90% instantly. Compress to 50KB, 100KB, 200KB. No signup, no watermark. Best TinyPNG alternative.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify Image Compressor' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Image Compressor — Compress Images Online Free | QuickToolify',
    description: 'Reduce JPG, PNG, WebP size up to 90% instantly. No quality loss. No signup, no watermark. 100% free.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Image Compressor',
  description: 'Free online image compressor. Compress JPG, PNG, WebP images up to 90% without quality loss. Target file size (50KB, 100KB, 200KB, 1MB). No signup required.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '18342', bestRating: '5', worstRating: '1' },
  featureList: [
    'Compress JPG online free up to 90%',
    'Compress PNG online free',
    'Compress WebP images free',
    'Target file size compression (50KB, 100KB, 200KB, 1MB)',
    'Custom quality slider (10%-100%)',
    'No watermark',
    'No signup required',
    'Browser-based — 100% private',
    'Unlimited free compressions',
  ],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to compress image online for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your image on QuickToolify Image Compressor. Set compression level or quality percentage and click Compress. Download the smaller image — 100% free, no signup, no watermark.' } },
    { '@type': 'Question', name: 'How to compress image to 50KB or 100KB?', acceptedAnswer: { '@type': 'Answer', text: 'Use the Target File Size option. Enter 50 or 100 in KB and our binary-search algorithm automatically adjusts compression quality to hit your exact target file size.' } },
    { '@type': 'Question', name: 'Can I compress image without losing quality?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Our smart compression algorithm reduces file size by 40-90% while maintaining visual quality nearly identical to the original. Most users cannot tell the difference.' } },
    { '@type': 'Question', name: 'How to compress image for WhatsApp?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your image and set Target File Size to 1MB or less. WhatsApp has a 16MB limit for images. Our compressor will reduce your image well below that limit while keeping good quality.' } },
    { '@type': 'Question', name: 'Is QuickToolify better than TinyPNG?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify has no monthly limits (TinyPNG limits free users to 20 files/month), processes entirely in your browser (TinyPNG uploads your files), and gives you precise quality control with target file size feature.' } },
    { '@type': 'Question', name: 'What image formats can I compress?', acceptedAnswer: { '@type': 'Answer', text: 'JPG, JPEG, PNG and WebP formats are all supported for compression.' } },
    { '@type': 'Question', name: 'Is my image uploaded to your server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All compression runs in your browser using JavaScript. Your image never leaves your device — 100% private and GDPR compliant.' } },
    { '@type': 'Question', name: 'How much can I reduce image file size?', acceptedAnswer: { '@type': 'Answer', text: 'Typically 40-90% reduction. A 2MB JPG can become 200-500KB while looking nearly identical. Results vary by image content and chosen quality level.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Compress Image Online Free',
  description: 'Compress your JPG, PNG or WebP image in 3 simple steps using QuickToolify Image Compressor — up to 90% smaller, no quality loss.',
  totalTime: 'PT10S',
  supply: [{ '@type': 'HowToSupply', name: 'A JPG, PNG or WebP image (up to 20MB)' }],
  tool: [{ '@type': 'HowToTool', name: 'QuickToolify Image Compressor', url: TOOL }],
  step: [
    { '@type': 'HowToStep', name: 'Upload your image', text: 'Drag & drop your JPG, PNG or WebP image onto the uploader. Supports files up to 20MB.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Set compression settings', text: 'Choose a compression level (Low/Medium/High/Max) or use the quality slider. Optionally set a target file size like 50KB, 100KB or 1MB.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download compressed image', text: 'Click Compress Image and download your smaller file instantly. No watermark, no signup, completely free.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'Image Compressor', item: TOOL },
  ],
}

export default function ImageCompressorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Image Compressor"
          subtitle="Compress Images Online Free — Reduce JPG, PNG & WebP Size up to 90%."
          description="Compress image without losing quality. Target file size 50KB, 100KB, 200KB or 1MB. No signup, no watermark. Best TinyPNG alternative — 100% free."
          rating={4.9}
          reviews="18.3K+ Reviews"
          category="Image Tools"
          categorySlug="image-tools"
          slug="image-compressor"
          iconBg="#dcfce7"
          iconColor="#16a34a"
        />

        <SimpleAdSlots position="top" />
        <ImageCompressorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">18K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Up to 90%</span><span className="j2p-stat-lbl">Size Reduction</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">JPG/PNG/WebP</span><span className="j2p-stat-lbl">Formats Supported</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Target KB</span><span className="j2p-stat-lbl">Precise Size Control</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Image Compression">
          <div className="j2p-seo-content">
            <h2 id="about">Image Compressor — Compress Images Online Free Without Quality Loss</h2>
            <p>
              QuickToolify&apos;s <strong>free image compressor</strong> reduces the file size of your JPG, PNG, and WebP images by up to 90%
              without visible quality loss. All processing happens in your browser — <strong>no server upload</strong>, no software to install,
              no signup, no watermark, completely free.
            </p>

            <h3 id="target">Compress Image to Specific KB — 50KB, 100KB, 200KB, 1MB</h3>
            <p>
              Need to <strong>compress image to 50KB</strong> for a form submission? Or <strong>compress to 100KB</strong> for a website upload?
              Use the <strong>Target File Size</strong> feature — enter your desired size in KB or MB and our binary-search algorithm
              automatically finds the optimal quality level to hit your exact target. This is unique to QuickToolify — TinyPNG does not offer this feature.
            </p>

            <h3 id="usecases">When Should You Compress Images?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🌐', title: 'Website Speed', desc: 'Smaller images = faster page load = better Google rankings and lower bounce rate.' },
                { icon: '📧', title: 'Email Attachments', desc: 'Most email clients limit attachments to 25MB. Compress images to send more.' },
                { icon: '📱', title: 'WhatsApp / Social', desc: 'Compress to under 1MB for faster WhatsApp, Instagram and Twitter uploads.' },
                { icon: '🛍️', title: 'E-commerce', desc: 'Faster product image loading means better conversion rates on your store.' },
                { icon: '📋', title: 'Online Forms', desc: 'Many government and job portals require images under 50KB or 100KB.' },
                { icon: '💾', title: 'Storage Savings', desc: 'Compress bulk photos to save disk space on phone or computer.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">QuickToolify vs TinyPNG vs Squoosh vs Compressor.io</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">TinyPNG</div>
                <div role="columnheader">Squoosh</div>
                <div role="columnheader">Compressor.io</div>
              </div>
              {[
                ['100% Free Forever', '✅', '⚠️ 20 files/month', '✅', '⚠️ 10 files/day'],
                ['Target File Size (KB)', '✅ Yes', '❌ No', '❌ No', '❌ No'],
                ['Files Stay on Device', '✅ Browser-only', '❌ Uploaded', '✅', '❌ Uploaded'],
                ['No Signup Required', '✅', '✅', '✅', '✅'],
                ['Multiple Output Formats', '✅ JPG/PNG/WebP', '⚠️ Limited', '✅', '⚠️ Limited'],
                ['Compression Speed', '⚡ Instant', '~3-5 sec', '~2 sec', '~5-10 sec'],
                ['Quality Slider Control', '✅ Full control', '❌ Auto only', '✅', '❌'],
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

            <h3 id="formats">Compress JPG, PNG & WebP — All Formats Supported</h3>
            <p>
              <strong>Compress JPG online</strong> — our algorithm removes hidden EXIF metadata and re-encodes at optimal quality.
              A 5MB DSLR photo can become under 500KB with no visible difference.
              <strong>Compress PNG online</strong> — reduce PNG size while preserving transparency.
              <strong>Compress WebP</strong> — the modern web format made even smaller for blazing fast page loads.
            </p>
          </div>
        </section>

        <HowItWorks
          title="How to Compress Image Online in 3 Steps"
          subtitle="Fastest free image compressor — results in under 2 seconds"
          steps={[
            { number: '1', title: 'Upload Image', description: 'Upload JPG, PNG or WebP image up to 20MB. Drag & drop or click to browse.' },
            { number: '2', title: 'Set Compression', description: 'Choose Low/Medium/High/Max compression or set an exact target file size in KB/MB.' },
            { number: '3', title: 'Download Free', description: 'Download your compressed image instantly. No watermark, no signup required.' },
          ]}
        />

        <WhyChoose
          title="Why QuickToolify is the Best Free Image Compressor"
          features={[
            { title: 'Target File Size — Unique Feature', description: 'Enter exactly 50KB, 100KB or 200KB and our binary-search algorithm hits your target precisely. TinyPNG does not have this.' },
            { title: 'Up to 90% Smaller — No Quality Loss', description: 'Smart compression removes invisible data. A 2MB image can become 200KB while looking identical.' },
            { title: 'No Monthly Limits', description: 'TinyPNG limits free users to 20 files/month. QuickToolify is truly unlimited — compress as many as you want.' },
            { title: 'JPG, PNG, WebP Support', description: 'All major image formats supported for compression with multiple output format options.' },
            { title: 'Browser-Based — Zero Upload', description: 'Unlike TinyPNG and Compressor.io, your files never get uploaded. Processing is 100% local.' },
            { title: 'Full Quality Control', description: 'Quality slider from 10% to 100%, compression level presets and target KB/MB — full control over your output.' },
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
            { question: 'How to compress image online for free?', answer: 'Upload your image on QuickToolify Image Compressor. Set quality level and click Compress. Download instantly — 100% free, no signup, no watermark, no limits.' },
            { question: 'How to compress image to 50KB or 100KB?', answer: 'Use the Target File Size feature. Enter 50 or 100 in KB and our algorithm automatically adjusts compression quality to hit your exact target size.' },
            { question: 'Is QuickToolify better than TinyPNG?', answer: 'Yes. QuickToolify has no monthly limits (TinyPNG limits free users to 20 files/month), processes in your browser (TinyPNG uploads your files), and has a unique target file size feature TinyPNG lacks.' },
            { question: 'Can I compress image without losing quality?', answer: 'Yes. Our smart compression removes invisible image data while preserving visual quality. Most images look identical at 60-80% smaller file size.' },
            { question: 'How to compress image for WhatsApp?', answer: 'Set Target File Size to 1MB. WhatsApp supports images up to 16MB but compresses them anyway. Compressing to 1MB beforehand gives you better quality control.' },
            { question: 'How to compress image for online forms (50KB limit)?', answer: 'Use Target File Size and enter 50 in KB. Our algorithm will compress to just under 50KB while keeping maximum possible quality.' },
            { question: 'What image formats can I compress?', answer: 'JPG, JPEG, PNG and WebP are all supported as input. Output can be JPG, PNG or WebP.' },
            { question: 'Is my image uploaded to your server?', answer: 'No. All compression runs in your browser using JavaScript. Your image never leaves your device — 100% private, GDPR compliant.' },
          ]}
        />

        <CTABanner
          title="Explore 211+ Free AI-Powered Tools"
          subtitle="Image tools, PDF tools, SEO tools, developer tools and more. No account, no hidden charges — just instant results."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
