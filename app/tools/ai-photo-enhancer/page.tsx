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
const TOOL = `${SITE}/tools/ai-photo-enhancer`

export const metadata: Metadata = {
  title: 'AI Photo Enhancer — Enhance Photo Quality Free Online | QuickToolify',
  description: 'Enhance photo quality with AI free online. Sharpen, denoise & upscale images 2x. No signup, no watermark, instant results. Best free AI photo enhancer.',
  keywords: 'ai photo enhancer, enhance photo quality free, photo enhancer online, ai image enhancer, sharpen image online free, denoise photo free, upscale photo ai, enhance image quality online, photo quality enhancer free',
  openGraph: {
    title: 'AI Photo Enhancer — Enhance Photo Quality Free Online | QuickToolify',
    description: 'Enhance photo quality with AI. Sharpen, denoise & upscale 2x free. No signup, no watermark.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'AI Photo Enhancer — Enhance Photos Free | QuickToolify', description: 'Sharpen, denoise & upscale photos with AI. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=AI%20Photo%20Enhancer&category=Image%20Tools&color=%233b82f6&emoji=%F0%9F%96%BC%EF%B8%8F'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'AI Photo Enhancer', url: TOOL,
  description: 'Free AI-powered photo enhancer. Sharpen blurry photos, remove noise, and upscale resolution 2x. No signup required.',
  applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '11240', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to enhance photo quality free online?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your photo on QuickToolify AI Photo Enhancer. Select enhancement mode (sharpen, denoise, or upscale) and click Enhance. Download your improved photo instantly — no signup, no watermark, 100% free.' } },
    { '@type': 'Question', name: 'Can AI really improve photo quality?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. AI-based enhancement algorithms can sharpen blurry images, reduce noise/grain, and intelligently upscale resolution by analyzing image patterns and filling in detail.' } },
    { '@type': 'Question', name: 'How much can I upscale a photo with AI?', acceptedAnswer: { '@type': 'Answer', text: 'Our AI Photo Enhancer can upscale images up to 2x resolution while preserving quality. For example, a 1000x1000px image becomes 2000x2000px with enhanced detail.' } },
    { '@type': 'Question', name: 'What types of photos benefit most from AI enhancement?', acceptedAnswer: { '@type': 'Answer', text: 'Blurry photos, low-light shots, old scanned photos, and images with noise or grain benefit the most from AI enhancement.' } },
    { '@type': 'Question', name: 'Is my photo uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'Image processing uses AI models. Your photo is processed securely and never stored or shared.' } },
    { '@type': 'Question', name: 'What image formats are supported?', acceptedAnswer: { '@type': 'Answer', text: 'JPG, JPEG, PNG and WebP formats are supported as input. Output is in high-quality JPG or PNG.' } },
    { '@type': 'Question', name: 'Is QuickToolify better than Remini for photo enhancement?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify is 100% free with no usage limits, while Remini requires subscription for full features. Both use AI models for enhancement.' } },
    { '@type': 'Question', name: 'Can I enhance old or low-resolution photos?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. AI enhancement works especially well on old, low-res or scanned photos — restoring sharpness and reducing artifacts.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Enhance Photo Quality with AI Free',
  totalTime: 'PT30S',
  step: [
    { '@type': 'HowToStep', name: 'Upload Photo', text: 'Upload your JPG or PNG photo. Drag & drop or click to browse.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Choose Enhancement', text: 'Select Sharpen, Denoise, or Upscale 2x mode based on your need.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download Enhanced Photo', text: 'Download your enhanced photo free. No watermark, no signup.', url: TOOL, position: 3 },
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
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="AI Photo Enhancer"
          subtitle="Enhance Photo Quality with AI — Sharpen, Denoise & Upscale 2x Free."
          description="Improve photo quality with AI. Fix blurry images, remove noise, upscale resolution 2x. No signup, no watermark, 100% free."
          rating={4.9} reviews="11.2K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="ai-photo-enhancer"
          iconBg="#dbeafe" iconColor="#3b82f6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="ai-photo-enhancer" toolName="AI Photo Enhancer"
          outputExt="jpg" acceptTypes="image/jpeg,image/png,image/webp" acceptLabel="Image"
          actionLabel="Enhance Photo" accentColor="#3b82f6" maxMB={20}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">11K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">2x</span><span className="j2p-stat-lbl">AI Upscaling</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">3 Modes</span><span className="j2p-stat-lbl">Sharpen/Denoise/Upscale</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">AI Powered</span><span className="j2p-stat-lbl">Smart Enhancement</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>AI Photo Enhancer — Enhance Photo Quality Free Online</h2>
            <p>QuickToolify&apos;s <strong>free AI photo enhancer</strong> uses advanced AI algorithms to sharpen blurry photos, remove noise and grain, and upscale image resolution up to 2x. Perfect for old photos, low-light shots, and compressed images. No signup, no watermark, completely free.</p>
            <h3>What Can AI Photo Enhancement Do?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔍', title: 'Sharpen Blurry Photos', description: 'Fix motion blur, out-of-focus shots, and slightly blurry images using AI sharpening.' },
                { icon: '🌙', title: 'Denoise Low-Light Photos', description: 'Remove grain and noise from photos taken in dim lighting or at high ISO settings.' },
                { icon: '📈', title: 'Upscale Resolution 2x', description: 'Double image resolution with AI while preserving and enhancing fine detail.' },
                { icon: '📷', title: 'Restore Old Photos', description: 'Enhance old, scanned or damaged photos to bring them back to life.' },
                { icon: '📱', title: 'Improve Smartphone Photos', description: 'Enhance photos taken on older or lower-resolution smartphone cameras.' },
                { icon: '🖨️', title: 'Prepare for Large Print', description: 'Upscale and enhance images before printing at large poster sizes.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Remini vs Topaz vs Let&apos;s Enhance</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Remini</div>
                <div role="columnheader">Topaz</div>
                <div role="columnheader">Let&apos;s Enhance</div>
              </div>
              {[
                ['100% Free Forever', '✅', '❌ Paid', '❌ Paid', '⚠️ 5 free/mo'],
                ['No Signup Required', '✅', '❌ Required', '❌ Required', '❌ Required'],
                ['No Watermark', '✅', '⚠️ Paid only', '✅', '⚠️'],
                ['Sharpen Mode', '✅', '✅', '✅', '✅'],
                ['Denoise Mode', '✅', '✅', '✅', '✅'],
                ['2x Upscale', '✅', '✅', '✅', '✅'],
                ['Browser-based', '✅', '❌ App', '❌ Desktop', '✅'],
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
        <HowItWorks title="How to Enhance Photo Quality in 3 Steps" subtitle="AI-powered enhancement in seconds"
          steps={[
            { number: '1', title: 'Upload Photo', description: 'Upload your JPG, PNG or WebP image up to 20MB.' },
            { number: '2', title: 'Choose Mode', description: 'Select Sharpen, Denoise, or Upscale 2x based on your photo\'s need.' },
            { number: '3', title: 'Download Free', description: 'Download your enhanced photo. No watermark, no signup required.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify AI Photo Enhancer?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Image Tools"
          tools={[
            { name: 'AI Image Upscaler', description: 'Upscale images 4x with AI', slug: 'ai-image-upscaler' },
            { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
            { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' },
            { name: 'AI Image Generator', description: 'Generate images from text with AI', slug: 'ai-image-generator' },
            { name: 'Image Resizer', description: 'Resize images to any dimension', slug: 'image-resizer' },
            { name: 'AI Art Generator', description: 'Create AI art in 12 styles', slug: 'ai-art-generator' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — AI Photo Enhancer" subtitle="Everything about enhancing photo quality with AI free"
          faqs={[
            { question: 'How to enhance photo quality free online?', answer: 'Upload your photo, select enhancement mode (Sharpen, Denoise, or Upscale), and click Enhance. Download instantly — free, no signup, no watermark.' },
            { question: 'Can AI really improve photo quality?', answer: 'Yes. AI algorithms analyze image patterns to sharpen blurry edges, reduce noise/grain, and intelligently fill in upscaled detail that looks natural.' },
            { question: 'How much can I upscale a photo?', answer: 'Our AI can upscale images up to 2x. A 1000x1000px photo becomes 2000x2000px with AI-enhanced detail.' },
            { question: 'Which enhancement mode should I use?', answer: 'Sharpen for blurry photos. Denoise for grainy or noisy photos. Upscale for low-resolution photos you want larger.' },
            { question: 'What types of photos benefit most from AI enhancement?', answer: 'Blurry photos, low-light shots, old scanned photos, compressed/low-quality images — all benefit greatly from AI enhancement.' },
            { question: 'What image formats are supported?', answer: 'JPG, JPEG, PNG and WebP are all supported as input. Enhanced output is in JPG or PNG.' },
            { question: 'Is QuickToolify better than Remini?', answer: 'QuickToolify is 100% free with no usage limits. Remini requires a subscription for full features. Both use AI for enhancement.' },
            { question: 'Can I enhance old or scanned photos?', answer: 'Yes. AI enhancement works especially well on old, low-res or scanned photos — restoring sharpness and reducing compression artifacts.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="Image tools, PDF tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
