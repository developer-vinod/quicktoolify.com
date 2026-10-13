import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageBatchConverterClient from '@/components/ImageBatchConverterClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/image-batch-converter`

export const metadata: Metadata = {
  title: 'Image Batch Converter â€” Convert Multiple Images Free Online | QuickToolify',
  description: 'Free Image Batch Converter â€” Convert multiple images at once to JPG, PNG, WebP, AVIF. Process up to 20 images simultaneously. No signup, no watermark, 100% free forever.',
  keywords: 'image batch converter, bulk image converter, convert multiple images online, batch image format converter, bulk jpg to png converter, batch webp converter',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Image Batch Converter â€” Convert Multiple Images Free Online',
    description: 'Convert multiple images to JPG, PNG, WebP at once. Up to 20 images. No signup, no watermark, 100% free.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png', width: 1200, height: 630, alt: 'Image Batch Converter â€” QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Image Batch Converter Free | QuickToolify', description: 'Convert multiple images to JPG/PNG/WebP at once. No signup, no watermark.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Image Batch Converter', url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '10400', bestRating: '5', worstRating: '1' }, description: 'Free online image batch converter. Convert multiple images to JPG, PNG, WebP simultaneously. Up to 20 images. Browser-based, no upload.' }

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How do I convert multiple images at once?', acceptedAnswer: { '@type': 'Answer', text: 'Upload multiple images (up to 20), select your target format (JPG, PNG, WebP) and click Convert All. All images convert simultaneously and can be downloaded in a ZIP.' } },
    { '@type': 'Question', name: 'What input formats are supported?', acceptedAnswer: { '@type': 'Answer', text: 'Input formats: JPG, PNG, WebP, HEIC, BMP, GIF, TIFF. Output formats: JPG, PNG, WebP. Convert any combination in batch.' } },
    { '@type': 'Question', name: 'How many images can I convert at once?', acceptedAnswer: { '@type': 'Answer', text: 'Up to 20 images per batch. For larger batches, process in multiple rounds â€” no daily limits.' } },
    { '@type': 'Question', name: 'Is there quality loss in batch conversion?', acceptedAnswer: { '@type': 'Answer', text: 'For JPG output, you can set quality (1â€“100%). PNG and WebP conversions are lossless by default. Quality is maintained across the full batch.' } },
    { '@type': 'Question', name: 'Can I download all converted images at once?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” download all converted images as a single ZIP archive with one click.' } },
    { '@type': 'Question', name: 'Is this batch image converter free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” 100% free forever. No account, no watermark, no daily limits. Convert unlimited batches.' } },
  ],
}

const howToSchema = { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Convert Multiple Images at Once Free', totalTime: 'PT30S', step: [{ '@type': 'HowToStep', position: 1, name: 'Upload Multiple Images', text: 'Select up to 20 images at once. Drag & drop or click to browse.' }, { '@type': 'HowToStep', position: 2, name: 'Choose Output Format', text: 'Select your target format: JPG, PNG or WebP. Set quality if needed.' }, { '@type': 'HowToStep', position: 3, name: 'Convert & Download ZIP', text: 'Click Convert All. Download all converted images in a single ZIP archive.' }] }

const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` }, { '@type': 'ListItem', position: 3, name: 'Image Batch Converter', item: TOOL }] }

export default function ImageBatchConverterPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Image Batch Converter"
          subtitle="Convert Multiple Images to JPG, PNG, WebP Free Online"
          description="Convert up to 20 images at once. Select target format, convert all simultaneously and download as ZIP. No signup, no watermark, unlimited batches, 100% free."
          rating={4.8} reviews="10.4K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="image-batch-converter"
          iconBg="#dcfce7" iconColor="#16a34a"
        />
        <SimpleAdSlots position="top" />
        <ImageBatchConverterClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About image-batch-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Image Batch Converter â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'âš¡', title: 'Instant Results', description: 'Get results in seconds â€” no waiting, no processing queue, no delays.' },
                { icon: 'ðŸ”’', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: 'ðŸš«', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: 'ðŸ’¯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: 'ðŸ“±', title: 'All Devices', description: 'Works on desktop, tablet and mobile â€” iPhone, Android, any browser.' },
                { icon: 'ðŸŒ', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

                <HowItWorks
          title="How to Batch Convert Images in 3 Steps"
          subtitle="Convert up to 20 images simultaneously"
          steps={[
            { number: '1', title: 'Upload Multiple Images', description: 'Select up to 20 images at once â€” drag & drop or click browse. JPG, PNG, WebP, HEIC and more.' },
            { number: '2', title: 'Choose Output Format', description: 'Pick your target format: JPG, PNG or WebP. Set quality level for JPG output.' },
            { number: '3', title: 'Convert & Download ZIP', description: 'Click Convert All. Download all converted images in a single ZIP archive instantly.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Batch Image Converter?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Image Tools"
          tools={[
            { name: 'Image Compressor', description: 'Compress JPG, PNG, WebP up to 90%', slug: 'image-compressor' },
            { name: 'WebP Converter', description: 'Convert WebP to JPG/PNG and back', slug: 'webp-converter' },
            { name: 'JPG to PNG', description: 'Convert JPG to transparent PNG', slug: 'jpg-to-png' },
            { name: 'PNG to JPG', description: 'Convert PNG to smaller JPG', slug: 'png-to-jpg' },
            { name: 'HEIC to JPG', description: 'Convert iPhone HEIC photos to JPG', slug: 'heic-to-jpg' },
            { name: 'SVG to PNG', description: 'Convert SVG to PNG in browser', slug: 'svg-to-png' },
          ]}
        />
        <FAQ
          title="Image Batch Converter â€” Frequently Asked Questions"
          faqs={[
            { question: 'How do I convert multiple images at once?', answer: 'Upload up to 20 images, select output format, click Convert All. Download all as ZIP.' },
            { question: 'What input formats are supported?', answer: 'JPG, PNG, WebP, HEIC, BMP, GIF, TIFF as input. Output: JPG, PNG, WebP.' },
            { question: 'How many images per batch?', answer: 'Up to 20 per batch. No daily limits â€” process multiple batches.' },
            { question: 'Is there quality loss?', answer: 'For JPG, set quality (1â€“100%). PNG and WebP are lossless by default.' },
            { question: 'Can I download all at once?', answer: 'Yes â€” single ZIP download for all converted images.' },
            { question: 'Is it free?', answer: '100% free. No account, no watermark, no daily limits.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Image tools, PDF tools, developer tools and more â€” 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
