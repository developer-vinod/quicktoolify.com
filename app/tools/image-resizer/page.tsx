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
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/image-resizer`

export const metadata: Metadata = {
  title: 'Image Resizer — Resize Image Online Free | Change Image Size | QuickToolify',
  description: 'Resize images online FREE. Resize JPG, PNG, WebP to any pixel size. Resize image to 50KB, 100KB, 200KB. Social media presets — Instagram, Facebook, YouTube. Aspect ratio lock. No signup, no watermark.',
  keywords: 'image resizer, resize image online, change image size, resize image free, resize photo online, resize jpg online free, resize png online, image resizer online free, resize image to 50kb, resize image to 100kb, resize image in kb, resize image in mb, image resizer 200kb, image resizer in cm, resize image online, resize image dimensions, photo resizer, picture resizer online free, resize image for instagram, resize image for facebook, resize image for youtube',
  openGraph: {
    title: 'Image Resizer — Resize Images Online Free | Any Size, Any Format',
    description: 'Resize JPG, PNG, WebP to any dimension. Pixel-perfect, social media presets, aspect ratio lock. Target file size 50KB-1MB. No signup, no watermark.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify Image Resizer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Image Resizer — Resize Images Online Free | QuickToolify',
    description: 'Resize JPG, PNG, WebP to any size. 30+ social media presets. Aspect ratio lock. Target KB. No signup.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Image Resizer',
  description: 'Free online image resizer. Resize JPG, PNG, WebP to any pixel dimensions. 30+ social media presets, aspect ratio lock, target file size, quality control. No signup required.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '15748', bestRating: '5', worstRating: '1' },
  featureList: [
    'Resize JPG online free',
    'Resize PNG online free',
    'Resize WebP images free',
    'Resize by exact pixels, cm or inches',
    'Resize by percentage',
    '30+ social media presets (Instagram, Facebook, YouTube)',
    'Aspect ratio lock',
    'Target file size (50KB, 100KB, 200KB, 1MB)',
    'Quality control slider',
    'No watermark',
    'No signup required',
    'Browser-based — 100% private',
  ],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to resize an image online for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your image on QuickToolify Image Resizer, enter your desired width and height in pixels, then click Resize Image. Your resized image downloads instantly — 100% free, no signup, no watermark.' } },
    { '@type': 'Question', name: 'How to resize image to 50KB or 100KB?', acceptedAnswer: { '@type': 'Answer', text: 'Use the Target File Size option in Export Settings. Enter 50 or 100 in KB. Our algorithm automatically adjusts compression quality to hit your exact target file size while keeping maximum quality.' } },
    { '@type': 'Question', name: 'How to resize image for Instagram?', acceptedAnswer: { '@type': 'Answer', text: 'Use the Social Media Presets tab and select Instagram. Choose from Square Post (1080×1080), Portrait (1080×1350), Landscape (1080×608) or Story (1080×1920).' } },
    { '@type': 'Question', name: 'Can I resize image in cm or inches?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Switch the unit dropdown from px to cm or inch. Enter your desired dimensions in centimetres or inches for printing requirements.' } },
    { '@type': 'Question', name: 'Will resizing reduce image quality?', acceptedAnswer: { '@type': 'Answer', text: 'No. Our bicubic interpolation algorithm maintains sharpness when resizing. You also control the output quality percentage in Export Settings.' } },
    { '@type': 'Question', name: 'How to resize image for Facebook, YouTube or LinkedIn?', acceptedAnswer: { '@type': 'Answer', text: 'Use Social Media Presets. Facebook Cover (851×315), YouTube Thumbnail (1280×720), LinkedIn Cover (1584×396) and 30+ more presets are available.' } },
    { '@type': 'Question', name: 'Is my image uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All image processing happens entirely in your browser. Your image never leaves your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'What image formats can I resize?', acceptedAnswer: { '@type': 'Answer', text: 'JPG, JPEG, PNG and WebP are supported as input. You can save your resized image as JPG, PNG or WebP.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Resize Image Online Free',
  description: 'Resize your image to any dimension in 3 simple steps using QuickToolify Image Resizer — pixels, cm, inches, or social media presets.',
  totalTime: 'PT15S',
  supply: [{ '@type': 'HowToSupply', name: 'A JPG, PNG or WebP image (up to 20MB)' }],
  tool: [{ '@type': 'HowToTool', name: 'QuickToolify Image Resizer', url: TOOL }],
  step: [
    { '@type': 'HowToStep', name: 'Upload your image', text: 'Drag & drop your JPG, PNG or WebP image. Supports files up to 20MB.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Set dimensions', text: 'Enter width & height in pixels, cm or inches. Or use Social Media Presets for Instagram, Facebook, YouTube. Lock aspect ratio to avoid distortion.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download resized image', text: 'Click Resize Image and download your perfectly resized image instantly. No watermark, no signup.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'Image Resizer', item: TOOL },
  ],
}

export default function ImageResizerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Image Resizer"
          subtitle="Resize Images Online Free — JPG, PNG, WebP to Any Size Instantly."
          description="Resize in pixels, cm or inches. 30+ social media presets. Aspect ratio lock. Target file size 50KB-1MB. No signup, no watermark. 100% free."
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

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">15K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">30+</span><span className="j2p-stat-lbl">Social Media Presets</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">px/cm/in</span><span className="j2p-stat-lbl">Unit Options</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Target KB</span><span className="j2p-stat-lbl">Exact File Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Image Resizing">
          <div className="j2p-seo-content">
            <h2 id="about">Image Resizer — Resize Images Online Free for Any Purpose</h2>
            <p>
              QuickToolify&apos;s <strong>free image resizer</strong> lets you resize any JPG, PNG or WebP image to exact pixel dimensions,
              centimetres or inches — entirely in your browser. No software, no signup, no watermark. With <strong>30+ social media presets</strong>,
              aspect ratio lock and target file size control, it&apos;s the most powerful free image resizer available.
            </p>

            <h3 id="social">Social Media Image Size Guide — Resize for Every Platform</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📸', title: 'Instagram', desc: 'Post: 1080×1080 · Story: 1080×1920 · Portrait: 1080×1350 · Landscape: 1080×608' },
                { icon: '👥', title: 'Facebook', desc: 'Cover: 851×315 · Profile: 170×170 · Post: 1200×630 · Event: 1920×1080' },
                { icon: '▶️', title: 'YouTube', desc: 'Thumbnail: 1280×720 · Channel Art: 2560×1440 · Profile: 800×800' },
                { icon: '🐦', title: 'Twitter / X', desc: 'Profile: 400×400 · Header: 1500×500 · In-stream: 1600×900' },
                { icon: '💼', title: 'LinkedIn', desc: 'Profile: 400×400 · Cover: 1584×396 · Post: 1200×627' },
                { icon: '📌', title: 'Pinterest', desc: 'Pin: 1000×1500 · Profile: 165×165 · Board: 222×150' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="target">Resize Image to Specific File Size — 50KB, 100KB, 200KB, 1MB</h3>
            <p>
              Need to <strong>resize image to 50KB</strong> for a government form? Or <strong>100KB</strong> for a job portal?
              Use the Export Settings <strong>Target File Size</strong> feature — enter your KB or MB limit and our algorithm
              automatically adjusts quality to meet your exact target. Works on JPG and WebP output formats.
            </p>

            <h3 id="competitor">Best Free Image Resizer — How We Compare</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">ResizeImage.net</div>
                <div role="columnheader">ILoveIMG</div>
                <div role="columnheader">Canva</div>
              </div>
              {[
                ['100% Free Forever', '✅', '✅', '⚠️ Limited', '⚠️ Limited'],
                ['Target File Size (KB)', '✅ Yes', '❌ No', '❌ No', '❌ No'],
                ['Social Media Presets', '✅ 30+ presets', '⚠️ Basic', '✅', '✅'],
                ['px / cm / inch Units', '✅ All 3', '⚠️ px only', '⚠️ px only', '✅'],
                ['Files Stay on Device', '✅ Browser-only', '❌ Uploaded', '❌ Uploaded', '❌ Uploaded'],
                ['Aspect Ratio Lock', '✅', '✅', '✅', '✅'],
                ['Quality Slider', '✅ Full control', '❌', '❌', '⚠️ Limited'],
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

            <h3 id="units">Resize in Pixels, CM or Inches — For Print & Web</h3>
            <p>
              Toggle between <strong>pixels</strong> (for screens and web), <strong>centimetres</strong> (for print design at 300 DPI)
              and <strong>inches</strong> (for US-standard print sizes). Our tool converts units automatically — just switch and type.
              Combine with our <Link href="/tools/image-compressor" className="j2p-inline-link">Image Compressor</Link> to get the perfect
              dimensions AND file size.
            </p>
          </div>
        </section>

        <HowItWorks
          title="How to Resize Image Online in 3 Steps"
          subtitle="Fastest free image resizer — pixel-perfect results in seconds"
          steps={[
            { number: '1', title: 'Upload Image', description: 'Upload JPG, PNG or WebP image up to 20MB. Drag & drop or click to browse.' },
            { number: '2', title: 'Set Dimensions', description: 'Enter width & height in px/cm/inch, choose a social media preset, or set percentage scale.' },
            { number: '3', title: 'Download Free', description: 'Click Resize Image and download instantly. No watermark, no signup, no cost.' },
          ]}
        />

        <WhyChoose
          title="Why QuickToolify is the Best Free Image Resizer"
          features={[
            { title: '30+ Social Media Presets', description: 'Instagram, Facebook, YouTube, Twitter, LinkedIn, Pinterest, WhatsApp — all sizes ready in one click.' },
            { title: 'Pixels, CM & Inches', description: 'Switch between measurement units for web design (px), print (cm) or US print (inches).' },
            { title: 'Target File Size Control', description: 'Enter 50KB, 100KB or 200KB — our algorithm hits your exact size. Unique feature no other free tool offers.' },
            { title: 'Aspect Ratio Lock', description: 'Lock proportions to prevent distortion. Auto-adjusts height when you change width.' },
            { title: 'Bicubic Interpolation', description: 'Professional-grade resizing algorithm maintains sharpness and edge quality at any scale.' },
            { title: 'Browser-Based — Zero Upload', description: 'Your images never leave your device. No server upload, no privacy risk. GDPR compliant.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Image Tools"
          tools={[
            { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' },
            { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
            { name: 'Image Cropper', description: 'Crop image to any size or ratio', slug: 'image-cropper' },
            { name: 'JPG to PNG Converter', description: 'Convert JPG to transparent PNG', slug: 'jpg-to-png' },
            { name: 'PNG to JPG Converter', description: 'Convert PNG images to JPG', slug: 'png-to-jpg' },
            { name: 'WebP Converter', description: 'Convert WebP to JPG/PNG for free', slug: 'webp-converter' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions — Image Resizer"
          subtitle="Everything about resizing images online free"
          faqs={[
            { question: 'How to resize an image online for free?', answer: 'Upload your image, set desired width and height in pixels, then click Resize Image. Download instantly — 100% free, no signup, no watermark.' },
            { question: 'How to resize image to 50KB or 100KB?', answer: 'Use Target File Size in Export Settings. Enter 50 or 100 in KB. Our algorithm automatically adjusts compression to hit your exact target size.' },
            { question: 'How to resize image for Instagram?', answer: 'Use Social Media Presets tab → Instagram. Square Post (1080×1080), Portrait (1080×1350), Story (1080×1920) — all available in one click.' },
            { question: 'Can I resize image in cm or inches?', answer: 'Yes! Switch unit dropdown from px to cm or inch. Enter dimensions in centimetres or inches for print-ready output.' },
            { question: 'Will resizing reduce image quality?', answer: 'No. Our bicubic interpolation maintains sharpness. You also control quality percentage in Export Settings for full control.' },
            { question: 'How to resize for Facebook, YouTube, LinkedIn?', answer: 'Social Media Presets tab has 30+ presets: Facebook Cover (851×315), YouTube Thumbnail (1280×720), LinkedIn Cover (1584×396) and many more.' },
            { question: 'Is there a file size limit?', answer: 'You can upload images up to 20MB. No limit on how many images you can resize.' },
            { question: 'Are my images uploaded to a server?', answer: 'No. All resizing happens in your browser. Your image never leaves your device — 100% private, GDPR compliant.' },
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
