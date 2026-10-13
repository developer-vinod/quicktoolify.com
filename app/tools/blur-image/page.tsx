import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import BlurImageClient from './blur-imageClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/blur-image`

export const metadata: Metadata = {
  title: 'Blur Image Online Free â€” Pixelate & Hide Sensitive Areas | QuickToolify',
  description: 'âœ… Blur or pixelate images online free to hide sensitive information, faces, and private data. Adjust blur intensity, select blur areas. No signup, no watermark, 100% private â€” browser-based.',
  keywords: [
    'blur image online',
    'blur image free',
    'pixelate image online',
    'blur face in photo free',
    'hide sensitive info photo',
    'blur part of image',
    'image blur tool free',
    'gaussian blur online',
    'blur background image',
    'blur photo online no signup',
    'privacy blur image',
    'censor photo online free',
  ].join(', '),
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Blur Image Online Free â€” Pixelate & Hide Sensitive Areas | QuickToolify',
    description: 'âœ… Blur or pixelate any image area for privacy. Adjust blur intensity. No signup, no watermark, 100% browser-based.',
    type: 'website',
    url: TOOL,
    siteName: 'QuickToolify',
    locale: 'en_US',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Blur%20Image%20Online%20Free&category=Image%20Tools&color=%233b82f6&emoji=%F0%9F%96%BC%EF%B8%8F', width: 1200, height: 630, alt: 'Blur Image Online Free â€” Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blur Image Online Free â€” Pixelate & Hide Sensitive Areas | QuickToolify',
    description: 'âœ… Blur or pixelate images to protect privacy. Adjust intensity. No signup, 100% free.',
    images: ['https://www.quicktoolify.com/api/og?title=Blur%20Image%20Online%20Free&category=Image%20Tools&color=%233b82f6&emoji=%F0%9F%96%BC%EF%B8%8F'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Blur Image Online',
  description: 'Free online tool to blur or pixelate images for privacy. Hide faces, sensitive text, or confidential information. Adjustable blur intensity. Browser-based, no upload to server.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '5320', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqItems = [
  { question: 'How do I blur part of an image for free?', answer: 'Upload your image on QuickToolify, select the area you want to blur, adjust the blur intensity, and download the result â€” 100% free, no signup.' },
  { question: 'Can I blur a face in a photo?', answer: 'Yes. Use the selection tool to draw over a face area, set blur intensity, and apply. The face is blurred while the rest of the image stays clear.' },
  { question: 'What blur effects are available?', answer: 'Gaussian blur and pixelate (mosaic) effects are available. Gaussian blur creates a smooth, soft blur. Pixelate creates a blocky mosaic effect, often used for censoring.' },
  { question: 'Is my image uploaded to a server?', answer: 'No. All blurring runs entirely in your browser using JavaScript Canvas API. Your image never leaves your device â€” 100% private and GDPR compliant.' },
  { question: 'What image formats can I blur?', answer: 'JPG, JPEG, PNG, and WebP images are all supported. Output is downloaded as PNG to preserve any transparency.' },
  { question: 'Can I blur multiple areas in one image?', answer: 'Yes. You can select and blur multiple regions within the same image before downloading the final result.' },
  { question: 'Is there a file size limit?', answer: 'Images up to 20MB are supported. All processing runs in the browser so performance depends on your device.' },
  { question: 'Can I blur a whole image background?', answer: 'Yes. You can draw a selection over large areas or the entire image and apply blur to create artistic bokeh-style effects or fully censor an image.' },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Blur an Image Online Free',
  totalTime: 'PT20S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Upload Image', text: 'Upload your JPG, PNG or WebP image by dragging & dropping or clicking to browse.', url: TOOL },
    { '@type': 'HowToStep', position: 2, name: 'Select Blur Area', text: 'Draw a selection rectangle over the area you want to blur â€” face, text, or any sensitive region.', url: TOOL },
    { '@type': 'HowToStep', position: 3, name: 'Apply & Download', text: 'Adjust blur intensity and click Apply. Download your blurred image free â€” no watermark, no signup.', url: TOOL },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'Blur Image', item: TOOL },
  ],
}

export default function BlurImagePage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Blur Image â€” Pixelate & Hide Sensitive Areas Online Free"
          subtitle="Blur faces, text, or any image area for privacy. Adjustable blur intensity."
          description="Free online image blur tool. Gaussian blur or pixelate effect. 100% browser-based â€” your image never uploads. No signup, no watermark."
          rating={4.8}
          reviews="5.3K+ Reviews"
          category="Image Tools"
          categorySlug="image-tools"
          slug="blur-image"
          iconBg="#dbeafe"
          iconColor="#3b82f6"
        />
        <SimpleAdSlots position="top" />
        <BlurImageClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Adjustable</span><span className="j2p-stat-lbl">Blur</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Privacy</span><span className="j2p-stat-lbl">Protect</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Multiple</span><span className="j2p-stat-lbl">Areas</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About blur-image">
          <div className="j2p-seo-content">
            <h2 id="about">Blur Image â€” Blur or Pixelate Images Free Online</h2>
            <p>Blur or pixelate specific areas of any image for privacy. Adjust blur intensity. Perfect for redacting sensitive information.</p>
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

                <section className="j2p-seo-section" aria-label="About Blur Image Tool">
          <div className="j2p-seo-content">
            <h2>Blur Image Online Free â€” Pixelate & Censor Any Area</h2>
            <p>
              QuickToolify&apos;s <strong>free image blur tool</strong> lets you blur, pixelate, or censor any part of an image for privacy protection.
              Whether you need to <strong>blur a face in a photo</strong>, hide sensitive text, or censor confidential information,
              this tool handles it in seconds â€” entirely in your browser, with no server upload required.
            </p>

            <h3>When Do You Need to Blur an Image?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'ðŸ‘¤', title: 'Blur Faces for Privacy', description: 'Protect identity in photos for social media posts, news articles, or public sharing.' },
                { icon: 'ðŸ“‹', title: 'Hide Sensitive Text', description: 'Blur license plates, phone numbers, email addresses, or personal info in screenshots.' },
                { icon: 'ðŸ”', title: 'Censor Confidential Data', description: 'Blur account numbers, passwords, or financial information before sharing screenshots.' },
                { icon: 'ðŸ“¸', title: 'Social Media Compliance', description: 'Some platforms require blurred backgrounds or faces in certain content categories.' },
                { icon: 'ðŸŽ¨', title: 'Artistic Background Blur', description: 'Create a bokeh-style depth-of-field effect to focus attention on the subject.' },
                { icon: 'ðŸ“°', title: 'Journalism & Reporting', description: 'Standard practice to blur sources, minors, and sensitive locations in press photography.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>

            <h3>Blur Image vs Pixelate â€” Which Should You Use?</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">Gaussian Blur</div>
                <div role="columnheader">Pixelate (Mosaic)</div>
              </div>
              {[
                ['Visual Effect', 'Smooth, soft blur', 'Blocky, mosaic squares'],
                ['Privacy Level', 'High â€” unreadable at high intensity', 'Very high â€” standard censor effect'],
                ['Best For', 'Faces, backgrounds, artistic effect', 'Text, license plates, confidential data'],
                ['Reversible?', 'No â€” original data destroyed', 'No â€” original data destroyed'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature">{row[0]}</div>
                  <div role="cell" className="j2p-us-col j2p-ct-us">{row[1]}</div>
                  <div role="cell">{row[2]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks
          title="How to Blur an Image in 3 Steps"
          subtitle="Censor or blur any image area in seconds â€” 100% free"
          steps={[
            { number: '1', title: 'Upload Image', description: 'Upload your JPG, PNG or WebP image (up to 20MB). Drag & drop or click to browse.' },
            { number: '2', title: 'Select & Blur Area', description: 'Draw a selection over the area to blur. Choose Gaussian blur or pixelate and adjust intensity.' },
            { number: '3', title: 'Download Free', description: 'Apply the blur and download your image instantly. No watermark, no signup required.' },
          ]}
        />

        <WhyChoose
          title="Why Use QuickToolify to Blur Images?"
          features={[
            { title: '100% Browser-Based â€” No Upload', description: 'Your image never leaves your device. All blur processing uses JavaScript Canvas API â€” completely private.' },
            { title: 'Gaussian Blur & Pixelate Modes', description: 'Choose between smooth Gaussian blur for faces and backgrounds, or blocky pixelate for censoring text and plates.' },
            { title: 'No Signup Required', description: 'Open the tool and start blurring immediately. No account, no email, no registration needed.' },
            { title: 'Select Any Region to Blur', description: 'Draw precise selection boxes over specific areas. Multiple regions can be blurred in one session.' },
            { title: 'No Watermark on Output', description: 'Download your blurred image with no QuickToolify branding or hidden logos.' },
            { title: '100% Free Forever', description: 'No daily limits, no premium tier. Blur unlimited images of any size, completely free.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Image Tools"
          tools={[
            { name: 'Image Compressor', description: 'Compress JPG, PNG, WebP up to 90%', slug: 'image-compressor' },
            { name: 'Image Cropper', description: 'Crop image to any size or ratio', slug: 'image-cropper' },
            { name: 'Image Background Remover', description: 'Remove background with AI', slug: 'image-background-remover' },
            { name: 'Image Resizer', description: 'Resize image to exact dimensions', slug: 'image-resizer' },
            { name: 'Image Straightener', description: 'Straighten tilted or skewed photos', slug: 'image-straightener' },
            { name: 'AI Image Upscaler', description: 'Upscale image resolution up to 4x', slug: 'ai-image-upscaler' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions â€” Blur Image"
          subtitle="Everything about blurring and pixelating images online free"
          faqs={faqItems}
        />

        {/* Multiplex + In-Article bottom ads */}


        <SimpleAdSlots position="bottom" />


        <CTABanner
          title="Explore 240+ Free AI-Powered Tools"
          subtitle="Image tools, PDF tools, SEO tools and more. No account needed."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
