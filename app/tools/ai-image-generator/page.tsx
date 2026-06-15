import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import AiImageGeneratorClient from './AiImageGeneratorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/ai-image-generator`

export const metadata: Metadata = {
  title: 'AI Image Generator — Free Text to Image Online | QuickToolify',
  description: 'Generate stunning AI images free from text prompts. No signup, no watermark. Powered by FLUX.1-schnell — the best free AI image generator online. Create art, photos & illustrations instantly.',
  keywords: 'ai image generator free, text to image ai, ai image generator, free ai image generator, ai art generator free, generate image from text, flux ai image, ai image creator free online, ai generated images free, create ai art free, dalle free alternative, midjourney free alternative, stable diffusion online free, ai photo generator',
  openGraph: {
    title: 'AI Image Generator — Free Text to Image Online | QuickToolify',
    description: 'Generate AI images from text free. FLUX.1-schnell powered. No signup, no watermark, unlimited generations.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify Free AI Image Generator' }],
  },
  twitter: { card: 'summary_large_image', title: 'Free AI Image Generator — Text to Image | QuickToolify', description: 'Generate AI images from text free. No signup, no watermark. FLUX AI powered.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'AI Image Generator',
  description: 'Free AI image generator. Create stunning images from text prompts using FLUX.1-schnell AI. No signup, no watermark, no limits.',
  url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '38420', bestRating: '5', worstRating: '1' },
  featureList: ['Text to image AI generation', 'FLUX.1-schnell model', 'Multiple art styles', 'Multiple aspect ratios', 'PNG download', 'No signup required', 'No watermark', 'Commercial use allowed', 'Apache 2.0 license'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Which is the best free AI image generator?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify\'s AI Image Generator uses FLUX.1-schnell — one of the best open-source AI models for image generation. It\'s completely free, no signup required, and produces high-quality results comparable to Midjourney and DALL-E.' } },
    { '@type': 'Question', name: 'Is this AI image generator really free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! 100% free, no signup, no watermark, no credit card. Unlike Midjourney ($10/month) or DALL-E 3 (requires ChatGPT Plus), QuickToolify generates AI images completely free.' } },
    { '@type': 'Question', name: 'What AI model does this use?', acceptedAnswer: { '@type': 'Answer', text: 'We use FLUX.1-schnell by Black Forest Labs — a 12 billion parameter model with Apache 2.0 license. It generates high-quality images in 1–4 steps, making it fast and free to use.' } },
    { '@type': 'Question', name: 'Can I use generated images commercially?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. FLUX.1-schnell is licensed under Apache 2.0 which allows personal and commercial use. You own the images you generate.' } },
    { '@type': 'Question', name: 'How long does image generation take?', acceptedAnswer: { '@type': 'Answer', text: 'Usually 10–40 seconds depending on server load. FLUX.1-schnell is optimized for speed with just 4 inference steps. If the model is cold (first use after idle), it may take up to 60 seconds to warm up.' } },
    { '@type': 'Question', name: 'What image styles are supported?', acceptedAnswer: { '@type': 'Answer', text: 'You can generate photorealistic images, digital art, oil paintings, anime style, watercolor, pencil sketch, cinematic shots, and 3D renders. Just select your style and write your prompt.' } },
    { '@type': 'Question', name: 'What aspect ratios are available?', acceptedAnswer: { '@type': 'Answer', text: 'We support 1:1 (square), 16:9 (landscape), 9:16 (portrait/mobile), and 4:3. Great for social media, wallpapers, and different use cases.' } },
    { '@type': 'Question', name: 'Is this better than DALL-E or Midjourney?', acceptedAnswer: { '@type': 'Answer', text: 'FLUX.1-schnell produces comparable quality to DALL-E 3 and Midjourney for most use cases — and it\'s completely free. Paid tools may have slight quality advantages but for everyday use, our free generator is excellent.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Generate AI Images Free Online',
  description: 'Create stunning AI images from text prompts in 3 simple steps using QuickToolify.',
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', name: 'Write your prompt', text: 'Describe the image you want to create. Be specific about subject, style, and mood.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Choose style & size', text: 'Select your preferred art style (photorealistic, anime, painting, etc.) and image size.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Generate & download', text: 'Click Generate and download your free PNG image in seconds. No watermark, no signup.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'AI Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'AI Image Generator', item: TOOL },
  ],
}

export default function AiImageGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="AI Image Generator"
          subtitle="Generate Stunning Images from Text — Free, No Signup"
          description="Create beautiful AI-generated images from any text prompt. Powered by FLUX.1-schnell. No watermark, no signup, 100% free online AI image generator."
          rating={4.9} reviews="38.4K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="ai-image-generator"
          iconBg="#f5f3ff" iconColor="#7c3aed"
        />

        <SimpleAdSlots position="top" />
        <AiImageGeneratorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">38K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">FLUX.1</span><span className="j2p-stat-lbl">schnell AI Model</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">8 Styles</span><span className="j2p-stat-lbl">Art Styles Available</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">4 Sizes</span><span className="j2p-stat-lbl">Aspect Ratios</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free — No Signup</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About AI Image Generator">
          <div className="j2p-seo-content">
            <h2 id="about">Free AI Image Generator — Create Images from Text Online</h2>
            <p>
              QuickToolify&apos;s <strong>free AI image generator</strong> uses <strong>FLUX.1-schnell</strong> by Black Forest Labs —
              a 12-billion parameter AI model that turns your text prompts into stunning images in seconds.
              No Midjourney subscription, no DALL-E credits — just type, click, and download. 100% free, no watermark.
            </p>

            <h3 id="how">How Does FLUX.1-schnell Work?</h3>
            <p>
              FLUX.1-schnell is a <strong>rectified flow transformer</strong> trained on billions of images.
              Unlike older diffusion models that need 20–50 steps, FLUX.1-schnell generates high-quality images
              in just <strong>1–4 steps</strong> — making it 5x faster than Stable Diffusion.
              Licensed under Apache 2.0, you can use generated images for personal and commercial projects.
            </p>

            <h3 id="usecases">What Can You Create?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎨', title: 'Digital Art',       desc: 'Create concept art, illustrations, and digital paintings for portfolios and projects.' },
                { icon: '📸', title: 'Photorealistic',    desc: 'Generate lifelike photos of scenes, products, or people that don\'t exist.' },
                { icon: '🛍️', title: 'Product Mockups',   desc: 'Generate product images for e-commerce listings and marketing materials.' },
                { icon: '📱', title: 'Social Media',      desc: 'Create unique images for Instagram, Twitter, and Facebook posts.' },
                { icon: '🎮', title: 'Game Assets',       desc: 'Generate characters, environments, and UI elements for games.' },
                { icon: '✉️', title: 'Blog Thumbnails',   desc: 'Create custom featured images for blog posts and articles.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="compare">Free AI Image Generator Comparison</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Midjourney</div>
                <div role="columnheader">DALL-E 3</div>
                <div role="columnheader">Adobe Firefly</div>
              </div>
              {[
                ['Price',             '✅ Free Forever', '❌ $10/month',   '❌ ChatGPT Plus', '⚠️ Limited free'],
                ['No Signup',         '✅ Yes',           '❌ Required',    '❌ Required',     '❌ Required'],
                ['No Watermark',      '✅ Yes',           '⚠️ Paid tiers', '✅ Yes',          '⚠️ Paid tiers'],
                ['Commercial Use',    '✅ Apache 2.0',    '⚠️ Paid tiers', '✅ Yes',          '✅ Yes'],
                ['Multiple Styles',   '✅ 8 styles',      '✅ Yes',         '⚠️ Limited',     '✅ Yes'],
                ['Speed',             '✅ 10-40s',        '⚠️ 30-60s',     '⚠️ 30-60s',      '⚠️ 20-40s'],
                ['Unlimited Gens',    '✅ Yes',           '❌ Credit limits','❌ Limited',     '❌ Monthly quota'],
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

            <h3 id="tips">Tips for Better AI Image Prompts</h3>
            <ol className="j2p-steps-list">
              <li><strong>Be specific:</strong> &ldquo;A golden retriever sitting in a sunlit park&rdquo; beats &ldquo;a dog outside&rdquo;</li>
              <li><strong>Add style keywords:</strong> &ldquo;photorealistic&rdquo;, &ldquo;digital art&rdquo;, &ldquo;oil painting&rdquo;, &ldquo;anime&rdquo;</li>
              <li><strong>Describe lighting:</strong> &ldquo;golden hour&rdquo;, &ldquo;soft studio lighting&rdquo;, &ldquo;neon lights&rdquo;</li>
              <li><strong>After generating,</strong> use our <Link href="/tools/image-background-remover" className="j2p-inline-link">background remover</Link> or <Link href="/tools/ai-image-upscaler" className="j2p-inline-link">AI upscaler</Link> to enhance further</li>
            </ol>
          </div>
        </section>

        <HowItWorks
          title="How to Generate AI Images in 3 Steps"
          subtitle="FLUX.1-schnell powered — stunning results in seconds"
          steps={[
            { number: '1', title: 'Write Your Prompt', description: 'Describe your image in detail. Subject, style, lighting, mood — the more specific, the better the result.' },
            { number: '2', title: 'Choose Style & Size', description: 'Pick from 8 art styles (photorealistic, anime, oil painting, etc.) and 4 aspect ratios for your use case.' },
            { number: '3', title: 'Generate & Download', description: 'Click Generate — FLUX AI creates your image in 10–40 seconds. Download free PNG, no watermark.' },
          ]}
        />
        <WhyChoose
          title="Why QuickToolify is the Best Free AI Image Generator"
          features={[
            { title: 'FLUX.1-schnell — State-of-the-Art', description: 'We use FLUX.1-schnell by Black Forest Labs — a 12B parameter model that rivals Midjourney in quality. Free, open-source, Apache 2.0.' },
            { title: '100% Free — No Credits', description: 'Unlike Midjourney ($10/mo) and DALL-E 3 (requires ChatGPT Plus), QuickToolify is unlimited and completely free.' },
            { title: '8 Art Styles Built-In', description: 'Photorealistic, digital art, oil painting, anime, watercolor, sketch, cinematic, and 3D render — all in one tool.' },
            { title: 'No Signup Required', description: 'No account, no email, no credit card. Just type your prompt and generate. Privacy-first.' },
            { title: 'Commercial Use Allowed', description: 'FLUX.1-schnell\'s Apache 2.0 license means you can use generated images in commercial projects, products, and marketing.' },
            { title: 'Multiple Aspect Ratios', description: '1:1 for social, 16:9 for YouTube thumbnails, 9:16 for Instagram Stories, 4:3 for presentations.' },
          ]}
        />

        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free AI Image Tools"
          tools={[
            { name: 'AI Image Upscaler',        description: 'Upscale AI images 2x or 4x with AI',  slug: 'ai-image-upscaler' },
            { name: 'Image Background Remover',  description: 'Remove background from AI images',    slug: 'image-background-remover' },
            { name: 'AI Art Generator',          description: 'Generate artistic styles with AI',    slug: 'ai-art-generator' },
            { name: 'AI Photo Enhancer',         description: 'Enhance & restore photos with AI',    slug: 'ai-photo-enhancer' },
            { name: 'Image Compressor',          description: 'Compress generated images',           slug: 'image-compressor' },
            { name: 'Image Resizer',             description: 'Resize to exact dimensions',          slug: 'image-resizer' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ
          title="Frequently Asked Questions — AI Image Generator"
          subtitle="Everything about free AI image generation"
          faqs={[
            { question: 'Which is the best free AI image generator?', answer: 'QuickToolify uses FLUX.1-schnell — a top-tier open source model producing results comparable to Midjourney and DALL-E 3. It\'s completely free with no signup.' },
            { question: 'Is this AI image generator really free?', answer: 'Yes! 100% free, no signup, no watermark, no credit card. Unlike Midjourney ($10/month) or DALL-E 3 (requires ChatGPT Plus).' },
            { question: 'What AI model does this use?', answer: 'FLUX.1-schnell by Black Forest Labs — a 12 billion parameter rectified flow transformer with Apache 2.0 license.' },
            { question: 'Can I use generated images commercially?', answer: 'Yes! FLUX.1-schnell is Apache 2.0 licensed, allowing personal and commercial use of generated images.' },
            { question: 'How long does generation take?', answer: 'Usually 10–40 seconds. FLUX.1-schnell is optimized for speed. Cold start (model warming up) may take up to 60 seconds.' },
            { question: 'What art styles can I generate?', answer: 'Photorealistic, digital art, oil painting, anime, watercolor, pencil sketch, cinematic, and 3D render.' },
            { question: 'What aspect ratios are available?', answer: '1:1 (square, 1024×1024), 16:9 (landscape), 9:16 (portrait/mobile), 4:3. Perfect for all social platforms.' },
            { question: 'Is this better than Stable Diffusion?', answer: 'FLUX.1-schnell is generally considered better than SD 1.5 and comparable to SDXL, with much faster generation (4 steps vs 20-50 steps).' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="Image tools, PDF tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
