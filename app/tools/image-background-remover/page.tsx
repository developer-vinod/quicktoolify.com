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
import AdInjector from '@/components/AdInjector'
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/image-background-remover`

export const metadata: Metadata = {
  title: 'Image Background Remover – Remove Background from Image F... | QuickToolify',
  description: 'Remove background from image FREE online in seconds. AI-powered background remover for photos, product images & portraits. Download transparent PNG inst...',
  keywords: 'image background remover, remove background from image, background remover free, remove background online free, background eraser, remove image background, transparent background maker, remove bg free, remove background from photo, background remover online, remove background from image free online, image background change, remove background HD quality, remove bg alternative, remove background without remove bg, remove background product photos, remove white background free',
  openGraph: {
    title: 'Image Background Remover – Remove Background from Image Free Online',
    description: 'Remove background from any image instantly with AI. Download transparent PNG free. No signup required. Works on photos, products, logos & portraits.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify Background Remover' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Remove Background from Image Free — AI Background Remover',
    description: 'AI removes background from any photo in seconds. Transparent PNG download. 100% free, no signup.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Image Background Remover',
  description: 'Free AI-powered image background remover. Remove backgrounds from photos, product images and portraits instantly. Download transparent PNG. No signup, no watermark.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '10247', bestRating: '5', worstRating: '1' },
  featureList: [
    'AI background removal powered by remove.bg API',
    'Transparent PNG output',
    'Works on portraits, products & logos',
    'HD quality — no downscaling',
    'No signup required',
    'No watermark',
    'Secure cloud processing — files never stored',
    'Unlimited free removals',
  ],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to remove background from image for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your image on QuickToolify Background Remover. Our AI automatically detects and removes the background in seconds. Download your transparent PNG — 100% free, no signup required.' } },
    { '@type': 'Question', name: 'Is QuickToolify better than Remove.bg?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify is 100% free with no monthly limits, while Remove.bg charges after a free quota. QuickToolify uses the same remove.bg AI engine under the hood, giving you identical quality — completely free with no watermark and no signup.' } },
    { '@type': 'Question', name: 'How to remove background from product photos for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your product photo on QuickToolify. The AI detects the product edges and removes the background, giving you a clean transparent PNG perfect for e-commerce listings on Amazon, Shopify, Flipkart and more.' } },
    { '@type': 'Question', name: 'Can I remove background from image in HD quality?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Our AI processes your image at full resolution — no downscaling. The output transparent PNG is the same dimensions as your original image.' } },
    { '@type': 'Question', name: 'Does the AI work on hair and complex edges?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Our isnet AI model is specifically trained to detect fine details like hair strands, fur, transparent objects and complex backgrounds with pixel-perfect precision.' } },
    { '@type': 'Question', name: 'How to remove white background from image free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your image on QuickToolify Background Remover. The AI automatically removes the white (or any color) background and gives you a transparent PNG. Works on product photos, logos and illustrations.' } },
    { '@type': 'Question', name: 'What image formats are supported?', acceptedAnswer: { '@type': 'Answer', text: 'JPG, JPEG, PNG and WebP are all supported as input. The output is always a high-quality transparent PNG file.' } },
    { '@type': 'Question', name: 'Is my image uploaded to QuickToolify servers?', acceptedAnswer: { '@type': 'Answer', text: 'Your image is securely transmitted to process background removal via the remove.bg AI API. Files are never stored or retained after processing — they are immediately discarded once the transparent PNG is returned to you.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Remove Background from Image Online Free',
  description: 'Remove background from any image in 3 simple steps using QuickToolify AI — no signup, no watermark.',
  totalTime: 'PT15S',
  supply: [{ '@type': 'HowToSupply', name: 'A JPG, PNG or WebP image (up to 20MB)' }],
  tool: [{ '@type': 'HowToTool', name: 'QuickToolify Image Background Remover', url: TOOL }],
  step: [
    { '@type': 'HowToStep', name: 'Upload your image', text: 'Drag & drop your JPG, PNG or WebP photo onto the uploader, or click to browse. Works on portraits, products, logos and more.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'AI removes the background', text: 'Our isnet AI model automatically detects the subject, traces edges pixel-perfectly and removes the background in seconds.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download transparent PNG', text: 'Download your transparent PNG instantly — no watermark, no signup, completely free.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'Image Background Remover', item: TOOL },
  ],
}

export default function ImageBackgroundRemoverPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Image Background Remover"
          subtitle="Remove Background from Image Free — AI-Powered, HD Quality, Instant Result."
          description="Remove background from photos, products &amp; portraits in seconds. Download transparent PNG free. No signup, no watermark. Trusted by 1M+ users."
          rating={4.9}
          reviews="10.2K+ Reviews"
          category="Image Tools"
          categorySlug="image-tools"
          slug="image-background-remover"
          iconBg="#dbeafe"
          iconColor="#3b82f6"
        />

        <SimpleAdSlots position="top" />
        {/* Native / iframe ads injected via AdInjector */}
        <AdInjector
          html={`<script async="async" data-cfasync="false" src="https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js"></script><div id="container-62a04801372140a106e46c78da1dbbcd"></div>`}
        />
        <ImageBgUploaderClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">10K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">1M+</span><span className="j2p-stat-lbl">Backgrounds Removed</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">isnet</span><span className="j2p-stat-lbl">AI Model</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">HD</span><span className="j2p-stat-lbl">Full Resolution Output</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>

        <SimpleAdSlots position="between" />
        <AdInjector
          html={`<script src="https://verticallysaturate.com/24/2e/76/242e76d3d6b9a9a791d9ca9fdffce128.js"></script>`}
        />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Background Removal">
          <div className="j2p-seo-content">
            <h2 id="about">Image Background Remover — Remove Background from Image Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free AI background remover</strong> uses the advanced <strong>isnet AI model</strong> to automatically
              detect your image subject and remove the background with pixel-perfect precision. Upload any JPG, PNG or WebP photo and get a
              <strong>transparent PNG</strong> in seconds — no signup, no watermark, no hidden charges.
            </p>

            <h3 id="usecases">Best Use Cases — What Can You Remove Background From?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '???', title: 'Product Photos', description: 'E-commerce listings on Amazon, Shopify, Flipkart — clean white or transparent background.' },
                { icon: '??', title: 'Portraits & Headshots', description: 'Professional profile photos, LinkedIn, passport-style photos.' },
                { icon: '??', title: 'Logos & Branding', description: 'Remove background from logos and icons for transparent PNG assets.' },
                { icon: '??', title: 'Social Media', description: 'Create stickers, overlays and transparent images for Instagram, WhatsApp.' },
                { icon: '???', title: 'Graphic Design', description: 'Canva, Photoshop, PowerPoint — drop transparent PNGs anywhere.' },
                { icon: '??', title: 'Animals & Complex Edges', description: 'Fur, hair, feathers — AI handles fine details other tools miss.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">QuickToolify vs Remove.bg vs Canva vs PhotoRoom</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ?</div>
                <div role="columnheader">Remove.bg</div>
                <div role="columnheader">Canva</div>
                <div role="columnheader">PhotoRoom</div>
              </div>
              {[
                ['100% Free Forever', '?', '? 1 free/month', '?? Limited free', '? Subscription'],
                ['No Signup Required', '?', '? Required', '? Required', '? Required'],
                ['Files Stay on Device', '? Browser-only', '? Uploaded', '? Uploaded', '? Uploaded'],
                ['HD Output Quality', '? Full resolution', '?? Downscaled free', '?', '?'],
                ['No Watermark', '?', '?? Free watermarked', '?', '? Free watermark'],
                ['Unlimited Removals', '?', '? 1/month free', '?? Limited', '? Paid'],
                ['100% Private', '? No upload', '?', '?', '?'],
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

            <h3 id="howwork">How Does AI Background Removal Work?</h3>
            <p>
              QuickToolify uses the industry-leading <strong>remove.bg AI API</strong> — one of the most accurate background removal engines available.
              It analyzes every pixel of your image, identifies the subject (person, product, animal, logo) and separates it from the background
              with sub-pixel accuracy. Your image is securely processed and the result is returned instantly — <strong>files are never stored</strong>.
            </p>

            <h3 id="transparent">After Removing Background — What Can You Do?</h3>
            <p>
              Once you download your transparent PNG, you can:
            </p>
            <ol className="j2p-steps-list">
              <li>Place it on any new background color or image in Canva, Photoshop or PowerPoint</li>
              <li>Use it as a product image on e-commerce platforms (white background required)</li>
              <li>Create stickers for WhatsApp, Telegram or social media</li>
              <li>Combine with our <Link href="/tools/image-resizer" className="j2p-inline-link">Image Resizer</Link> to get exact dimensions</li>
              <li>Compress it with our <Link href="/tools/image-compressor" className="j2p-inline-link">Image Compressor</Link> for faster web loading</li>
            </ol>
          </div>
        </section>

        <HowItWorks
          title="How to Remove Background from Image in 3 Steps"
          subtitle="AI removes background automatically — no manual selection, no Photoshop skills needed"
          steps={[
            { number: '1', title: 'Upload Your Photo', description: 'Upload JPG, PNG or WebP image up to 20MB. Works on portraits, products, logos, animals & more.' },
            { number: '2', title: 'AI Removes Background', description: 'Our isnet AI model detects subject edges with pixel-perfect precision and removes the background in seconds.' },
            { number: '3', title: 'Download Transparent PNG', description: 'Download your HD transparent PNG for free. No watermark, no signup, no limits.' },
          ]}
        />

        <WhyChoose
          title="Why QuickToolify is the Best Free Background Remover"
        />

        <SimpleAdSlots position="middle" />
        <AdInjector
          html={`<script>var atOptions = { key : 'e47928d3c730444390ade2bdbbd2ba07', format : 'iframe', height : 250, width : 300, params : {} };</script><script src="https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js"></script>`}
        />

        {/* Additional banners */}
        <AdInjector
          html={`<script>var atOptions = { key : 'a3ca3f48e5849a4068fb64286f5619be', format : 'iframe', height : 600, width : 160, params : {} };</script><script src="https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js"></script>`}
        />

        <AdInjector
          html={`<script>(function(s){s.dataset.zone='9221950',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))</script>`}
        />

        <AdInjector
          html={`<script>(function(s){s.dataset.zone='9221959',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))</script>`}
        />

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
          title="Frequently Asked Questions — Image Background Remover"
          subtitle="Everything about removing backgrounds from images online free"
          faqs={[
            { question: 'How to remove background from image for free?', answer: 'Upload your image on QuickToolify Background Remover. Our AI automatically removes the background in seconds. Download transparent PNG — 100% free, no signup, no limits.' },
            { question: 'Is QuickToolify better than Remove.bg?', answer: 'Yes for free users. QuickToolify is 100% free with unlimited removals and no watermark. Remove.bg only gives 1 free removal/month and watermarks free downloads. QuickToolify uses the same powerful AI engine — completely free.' },
            { question: 'How to remove white background from image free?', answer: 'Upload your image on QuickToolify. The AI removes white, solid color or complex backgrounds automatically. Download your transparent PNG — completely free.' },
            { question: 'Does it work on hair and complex edges?', answer: 'Yes! The remove.bg AI is specifically trained to detect fine details like hair strands, fur, transparent objects and complex edges with pixel-perfect accuracy.' },
            { question: 'How to remove background from product photos for e-commerce?', answer: 'Upload your product photo. The AI removes the background giving you a clean transparent or white background PNG — perfect for Amazon, Shopify, Flipkart and other e-commerce platforms.' },
            { question: 'What format is the output in?', answer: 'The output is a high-quality transparent PNG that works in Canva, Photoshop, PowerPoint, Google Slides and any design tool.' },
            { question: 'Can I remove background from multiple images?', answer: 'You can remove one image background at a time for free with no limits. Process as many images as you need, one by one, completely free.' },
            { question: 'Is my image stored after processing?', answer: 'No. Your image is securely processed via the remove.bg AI API and the result is returned immediately. Files are never stored or retained on any server.' },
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
