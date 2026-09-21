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
const TOOL = `${SITE}/tools/favicon-generator`

export const metadata: Metadata = {
  title: 'Favicon Generator — Create Favicon from Image Free | QuickToolify',
  description: 'Generate favicons from any image free online. Create ICO, PNG, Apple touch icon in all sizes (16x16, 32x32, 192x192). No signup, instant download.',
  keywords: 'favicon generator, create favicon free, favicon from image, favicon ico generator, favicon online free, website favicon generator, favicon maker, favicon 32x32, favicon 16x16',
  openGraph: {
    title: 'Favicon Generator — Create Favicon from Image Free | QuickToolify',
    description: 'Generate favicons in all sizes from any image. ICO, PNG, Apple touch icon. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Favicon Generator — Create Favicon Free | QuickToolify', description: 'Create favicons in all sizes from any image. Free, instant download.', images: ['https://www.quicktoolify.com/api/og?title=Favicon%20Generator&category=Image%20Tools&color=%233b82f6&emoji=%F0%9F%96%BC%EF%B8%8F'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Favicon Generator', url: TOOL,
  description: 'Free favicon generator. Create ICO and PNG favicons in all sizes (16x16, 32x32, 48x48, 64x64, 128x128, 192x192, 512x512) from any image.',
  applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7420', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to create a favicon for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload any image (PNG, JPG, or SVG) on QuickToolify Favicon Generator. Our tool automatically creates favicon files in all required sizes (16x16, 32x32, 48x48, etc.). Download and add to your website.' } },
    { '@type': 'Question', name: 'What size should a favicon be?', acceptedAnswer: { '@type': 'Answer', text: 'Modern favicons need multiple sizes: 16x16 and 32x32 for browser tabs, 48x48 for taskbar, 180x180 for Apple touch icon, 192x192 and 512x512 for PWA/Android.' } },
    { '@type': 'Question', name: 'What format should a favicon be?', acceptedAnswer: { '@type': 'Answer', text: 'Use ICO format for maximum browser compatibility (contains multiple sizes). Use PNG for modern browsers. You need both for full coverage.' } },
    { '@type': 'Question', name: 'How to add a favicon to my website?', acceptedAnswer: { '@type': 'Answer', text: 'Download your favicon files and place them in your website root. Add this to your HTML head: <link rel="icon" href="/favicon.ico"> and <link rel="apple-touch-icon" href="/apple-touch-icon.png">.' } },
    { '@type': 'Question', name: 'What image formats are supported for favicon creation?', acceptedAnswer: { '@type': 'Answer', text: 'PNG, JPG, JPEG, SVG and WebP are all supported as input. The tool generates ICO and PNG output in all required sizes.' } },
    { '@type': 'Question', name: 'Can I create a favicon from a logo?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Upload your logo image and our generator creates favicons in all sizes. For best results, use a square image with a simple, recognizable icon on a solid or transparent background.' } },
    { '@type': 'Question', name: 'What is a favicon and why do I need one?', acceptedAnswer: { '@type': 'Answer', text: 'A favicon is the small icon shown in browser tabs, bookmarks, and mobile home screens. It helps users recognize your site and builds brand trust.' } },
    { '@type': 'Question', name: 'Is the favicon generator really free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free. No signup, no watermarks, no limits. Download all favicon sizes for free.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Create a Favicon Free Online',
  totalTime: 'PT15S',
  step: [
    { '@type': 'HowToStep', name: 'Upload Image', text: 'Upload your logo or icon image (PNG, JPG or SVG). Square images work best.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Generate Favicons', text: 'All favicon sizes are generated automatically — 16x16 to 512x512, ICO and PNG.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download & Install', text: 'Download the favicon ZIP with all sizes and HTML code to add to your website.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'Favicon Generator', item: TOOL },
  ],
}

export default function FaviconGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Favicon Generator"
          subtitle="Create Favicon from Image Free — All Sizes, ICO & PNG, No Signup."
          description="Generate favicons in all sizes from any image. ICO, PNG, Apple touch icon & PWA icons. Free download, no watermark."
          rating={4.8} reviews="7.4K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="favicon-generator"
          iconBg="#dbeafe" iconColor="#3b82f6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="favicon-generator" toolName="Favicon Generator"
          outputExt="ico" acceptTypes="image/png,image/jpeg,image/svg+xml,image/webp" acceptLabel="Image"
          actionLabel="Generate Favicon" accentColor="#3b82f6" maxMB={5}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">7K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">8 Sizes</span><span className="j2p-stat-lbl">All Favicon Sizes</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">ICO + PNG</span><span className="j2p-stat-lbl">All Formats</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">HTML Code</span><span className="j2p-stat-lbl">Ready to Copy</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Favicon Generator — Create Favicon from Image Free Online</h2>
            <p>QuickToolify&apos;s <strong>free favicon generator</strong> creates all favicon sizes from any image — ICO, PNG, Apple touch icon (180x180), and PWA icons (192x192, 512x512). Includes ready-to-use HTML code. No signup, no watermark, instant download.</p>
            <h3>What Favicon Sizes Do You Need?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🌐', title: 'Browser Tab (16x16, 32x32)', description: 'Standard favicon sizes shown in browser tabs and address bar.' },
                { icon: '🍎', title: 'Apple Touch Icon (180x180)', description: 'Used when users bookmark your site on iPhone or iPad home screen.' },
                { icon: '📱', title: 'Android/PWA (192x192, 512x512)', description: 'Required for Progressive Web Apps and Android home screen shortcuts.' },
                { icon: '🖥️', title: 'Taskbar (48x48)', description: 'Used for Windows taskbar and desktop shortcuts.' },
                { icon: '🔖', title: 'Bookmarks (64x64)', description: 'Higher resolution for bookmark managers and browser shelves.' },
                { icon: '📋', title: 'Legacy ICO (multi-size)', description: 'favicon.ico containing multiple sizes for maximum browser compatibility.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs RealFaviconGenerator vs Favicon.io</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">RealFaviconGenerator</div>
                <div role="columnheader">Favicon.io</div>
                <div role="columnheader">ICO Convert</div>
              </div>
              {[
                ['100% Free', '✅', '✅', '✅', '✅'],
                ['No Signup Required', '✅', '✅', '✅', '✅'],
                ['All Sizes Generated', '✅ 8 sizes', '✅', '⚠️ Limited', '⚠️'],
                ['ICO + PNG + Apple', '✅', '✅', '⚠️', '⚠️'],
                ['HTML Code Included', '✅', '✅', '❌', '❌'],
                ['PWA Manifest Icons', '✅', '✅', '❌', '❌'],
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
        <HowItWorks title="How to Create a Favicon in 3 Steps" subtitle="Generate all favicon sizes instantly for free"
          steps={[
            { number: '1', title: 'Upload Your Logo', description: 'Upload a PNG, JPG or SVG image. Square images with simple designs work best.' },
            { number: '2', title: 'Auto Generate', description: 'All 8 favicon sizes generated instantly — ICO, PNG, Apple touch icon and PWA icons.' },
            { number: '3', title: 'Download & Use', description: 'Download ZIP with all sizes plus ready-to-copy HTML code. No signup needed.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Favicon Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Image & Developer Tools"
          tools={[
            { name: 'SVG to PNG Converter', description: 'Convert SVG to PNG free online', slug: 'svg-to-png' },
            { name: 'Image Resizer', description: 'Resize images to any dimension', slug: 'image-resizer' },
            { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' },
            { name: 'PNG to JPG Converter', description: 'Convert PNG to JPG free', slug: 'png-to-jpg' },
            { name: 'Image Color Extractor', description: 'Extract colors from any image', slug: 'image-color-extractor' },
            { name: 'Image Cropper', description: 'Crop images to any size', slug: 'image-cropper' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Favicon Generator" subtitle="Everything about creating favicons free online"
          faqs={[
            { question: 'How to create a favicon for free?', answer: 'Upload any image on QuickToolify Favicon Generator. All sizes are generated automatically. Download and add to your website. No signup needed.' },
            { question: 'What size should a favicon be?', answer: 'You need: 16x16 and 32x32 for browser tabs, 180x180 for Apple touch icon, 192x192 and 512x512 for PWA/Android, 48x64 for taskbar/bookmarks.' },
            { question: 'What format should a favicon be?', answer: 'favicon.ico (multi-size) for browser compatibility, PNG for modern browsers, and Apple touch icon PNG (180x180) for iOS.' },
            { question: 'How to add a favicon to a website?', answer: 'Place files in website root and add to HTML: <link rel="icon" href="/favicon.ico"> and <link rel="apple-touch-icon" href="/apple-touch-icon.png">.' },
            { question: 'What image should I use for a favicon?', answer: 'Use a square image with a simple, recognizable icon or logo initial. Avoid text or complex details — they won\'t be readable at 16x16px.' },
            { question: 'Can I create a favicon from a logo?', answer: 'Yes. Upload your logo image. For best results, use a square version of your logo with good contrast on the background.' },
            { question: 'What is an Apple touch icon?', answer: 'It\'s the icon used when users save your website to their iPhone or iPad home screen. It should be 180x180px in PNG format.' },
            { question: 'Is the favicon generator completely free?', answer: 'Yes, 100% free. No signup, no watermarks, no limits. Download all favicon sizes for free.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="Image tools, PDF tools, developer tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
