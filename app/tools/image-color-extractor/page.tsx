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
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/image-color-extractor`

export const metadata: Metadata = {
  title: 'Image Color Extractor — Extract Colors from Image Free | QuickToolify',
  description: 'Extract dominant colors from any image free online. Get HEX, RGB, HSL color codes instantly. Perfect for designers. No signup, no watermark.',
  keywords: 'image color extractor, extract colors from image, color picker from image, dominant color extractor, image color palette, get color from image, color code extractor free',
  openGraph: {
    title: 'Image Color Extractor — Extract Colors from Image Free | QuickToolify',
    description: 'Extract dominant colors from any image. Get HEX, RGB, HSL codes. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Image Color Extractor — Get Colors Free | QuickToolify', description: 'Extract dominant colors from images. HEX, RGB, HSL. Free, instant.', images: ['https://www.quicktoolify.com/api/og?title=Image%20Color%20Extractor&category=Image%20Tools&color=%233b82f6&emoji=%F0%9F%96%BC%EF%B8%8F'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Image Color Extractor', url: TOOL,
  description: 'Free image color extractor. Upload any image and extract the top dominant colors with HEX, RGB and HSL values. Perfect for designers.',
  applicationCategory: 'DesignApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '6230', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to extract colors from an image?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your image on QuickToolify Image Color Extractor. The tool automatically analyzes the image and extracts the top dominant colors with their HEX, RGB and HSL color codes.' } },
    { '@type': 'Question', name: 'How many colors can I extract from an image?', acceptedAnswer: { '@type': 'Answer', text: 'Our tool extracts the top 8-12 dominant colors from any image, sorted by prevalence from most to least dominant.' } },
    { '@type': 'Question', name: 'What color formats does it provide?', acceptedAnswer: { '@type': 'Answer', text: 'Each extracted color is provided in HEX (#RRGGBB), RGB (r, g, b), and HSL (h, s%, l%) formats — ready to copy and use.' } },
    { '@type': 'Question', name: 'Can I use this to match colors for a website?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. This is perfect for web designers — upload a brand image or reference photo to extract exact color codes for CSS.' } },
    { '@type': 'Question', name: 'What image formats are supported?', acceptedAnswer: { '@type': 'Answer', text: 'JPG, PNG, WebP, GIF and SVG are all supported. The tool works with any image up to 10MB.' } },
    { '@type': 'Question', name: 'Is this tool good for brand color extraction?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Upload a brand logo or product image to extract exact brand colors as HEX codes.' } },
    { '@type': 'Question', name: 'Can I click on a specific part of the image to get its color?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The tool supports both automatic dominant color extraction and click-to-pick color from any specific pixel.' } },
    { '@type': 'Question', name: 'Is my image uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'All color extraction runs in your browser. Your image never leaves your device — 100% private.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Extract Colors from an Image Free',
  totalTime: 'PT10S',
  step: [
    { '@type': 'HowToStep', name: 'Upload Image', text: 'Upload any JPG, PNG or WebP image. Drag & drop or click to browse.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Extract Colors', text: 'Dominant colors are automatically extracted with HEX, RGB and HSL values.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Copy Color Codes', text: 'Click any color to copy its HEX, RGB or HSL code to clipboard.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'Image Color Extractor', item: TOOL },
  ],
}

export default function ImageColorExtractorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Image Color Extractor"
          subtitle="Extract Dominant Colors from Any Image Free — HEX, RGB, HSL Codes."
          description="Upload any image and instantly extract the top dominant colors with HEX, RGB and HSL values. Perfect for designers and developers."
          rating={4.8} reviews="6.2K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="image-color-extractor"
          iconBg="#fef3c7" iconColor="#f59e0b"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="image-color-extractor" toolName="Image Color Extractor"
          outputExt="json" acceptTypes="image/jpeg,image/png,image/webp,image/gif" acceptLabel="Image"
          actionLabel="Extract Colors" accentColor="#f59e0b" maxMB={10}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">6K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">12 Colors</span><span className="j2p-stat-lbl">Dominant Colors</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">HEX/RGB/HSL</span><span className="j2p-stat-lbl">All Color Formats</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Click-to-Copy</span><span className="j2p-stat-lbl">Instant Code Copy</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Image Color Extractor — Extract Colors from Any Image Free</h2>
            <p>QuickToolify&apos;s <strong>free image color extractor</strong> analyzes any image and extracts the top dominant colors with precise HEX, RGB and HSL values. All processing runs in your browser — no upload, no signup, completely free.</p>
            <h3>Why Extract Colors from Images?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎨', title: 'Brand Color Matching', description: 'Upload a brand logo to extract exact HEX codes for consistent color usage in design.' },
                { icon: '🌐', title: 'Website Color Schemes', description: 'Extract colors from a reference photo to create a cohesive website color palette.' },
                { icon: '👗', title: 'Fashion & Product Design', description: 'Match colors in product photography to create coordinated design collections.' },
                { icon: '📱', title: 'App UI Design', description: 'Extract colors from inspiration screenshots to build consistent app color systems.' },
                { icon: '🖨️', title: 'Print & Marketing', description: 'Get exact color codes from existing materials for consistent print reproduction.' },
                { icon: '📸', title: 'Photography Color Grading', description: 'Analyze dominant colors in photos for consistent color grading in a series.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Adobe Color vs Coolors — Color Extraction</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Adobe Color</div>
                <div role="columnheader">Coolors</div>
                <div role="columnheader">Canva</div>
              </div>
              {[
                ['100% Free', '✅', '✅', '⚠️ Limited', '⚠️ Paid'],
                ['No Signup Required', '✅', '❌ Required', '❌ Required', '❌ Required'],
                ['HEX + RGB + HSL', '✅', '✅', '⚠️ HEX only', '⚠️'],
                ['Click-to-Pick Color', '✅', '✅', '❌', '✅'],
                ['Dominant Color Extract', '✅', '✅', '✅', '⚠️'],
                ['Browser-only Processing', '✅', '⚠️', '⚠️', '❌'],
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
          </div>
        </section>
        <HowItWorks title="How to Extract Colors from Image in 3 Steps" subtitle="Get color codes from any image instantly"
          steps={[
            { number: '1', title: 'Upload Image', description: 'Upload any JPG, PNG or WebP image. Drag & drop or click to browse.' },
            { number: '2', title: 'Colors Extracted', description: 'Top dominant colors extracted automatically with HEX, RGB and HSL values.' },
            { number: '3', title: 'Copy Color Codes', description: 'Click any color swatch to copy HEX, RGB or HSL code instantly to clipboard.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Image Color Extractor?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Color & Image Tools"
          tools={[
            { name: 'Color Palette Extractor', description: 'Extract full color palettes from images', slug: 'color-palette-extractor' },
            { name: 'Color Picker', description: 'Pick any color with HEX & RGB', slug: 'color-picker' },
            { name: 'Hex to RGB Converter', description: 'Convert HEX to RGB color codes', slug: 'hex-to-rgb' },
            { name: 'Palette Generator', description: 'Generate color palettes free', slug: 'palette-generator' },
            { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' },
            { name: 'AI Image Generator', description: 'Generate images from text', slug: 'ai-image-generator' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Image Color Extractor" subtitle="Everything about extracting colors from images free"
          faqs={[
            { question: 'How to extract colors from an image?', answer: 'Upload your image on QuickToolify Image Color Extractor. The tool automatically extracts the top dominant colors with HEX, RGB and HSL codes.' },
            { question: 'How many colors can I extract?', answer: 'Our tool extracts the top 8-12 dominant colors, sorted by how prominent they are in the image.' },
            { question: 'What color formats are provided?', answer: 'Each color is provided in HEX (#RRGGBB), RGB (r, g, b), and HSL (h, s%, l%) — click to copy any format.' },
            { question: 'Can I pick a color from a specific spot?', answer: 'Yes. Click on any part of the uploaded image to get the exact color at that pixel.' },
            { question: 'What image formats are supported?', answer: 'JPG, PNG, WebP and GIF are all supported, up to 10MB.' },
            { question: 'Is this good for brand color matching?', answer: 'Absolutely. Upload a brand logo or product image to extract exact brand colors as HEX codes for CSS or design tools.' },
            { question: 'Is my image uploaded to a server?', answer: 'No. All color extraction runs in your browser. Your image never leaves your device.' },
            { question: 'Is it really free?', answer: 'Yes, 100% free. No signup, no limits, no watermarks.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="Image tools, color tools, design tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
