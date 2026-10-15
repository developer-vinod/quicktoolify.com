import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import RelatedBlogPosts from '@/components/RelatedBlogPosts'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
import AIImageGeneratorClient from './AIImageGeneratorClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/ai-image-generator`

export const metadata: Metadata = {
  title: 'AI Image Generator — Generate Images from Text Free | QuickToolify',
  description: 'Generate stunning AI images from text prompts free online. Powered by FLUX.1 AI — no signup, no watermark, 100% free. Best free AI image generator.',
  keywords: 'ai image generator free, generate image from text, text to image ai free, ai art generator online, free ai image generator no signup, flux ai image generator, ai image creator free, generate ai images online',
  openGraph: {
    title: 'AI Image Generator — Generate Images from Text Free | QuickToolify',
    description: 'Generate stunning AI images from text prompts free. Powered by FLUX.1 — no signup, no watermark.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'AI Image Generator — Text to Image Free | QuickToolify', description: 'Generate AI images from text free. No signup, no watermark.', images: ['https://www.quicktoolify.com/api/og?title=AI%20Image%20Generator&category=Image%20Tools&color=%233b82f6&emoji=%F0%9F%96%BC%EF%B8%8F'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'AI Image Generator', url: TOOL,
  description: 'Free AI image generator powered by FLUX.1. Generate stunning images from text prompts online. No signup, no watermark.',
  applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '18750', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to generate AI images for free?', acceptedAnswer: { '@type': 'Answer', text: 'Type a text description (prompt) in the input box on QuickToolify AI Image Generator and click Generate. Our FLUX.1 AI creates a unique image from your description in seconds — completely free, no signup.' } },
    { '@type': 'Question', name: 'What AI model powers the image generator?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify AI Image Generator is powered by FLUX.1-schnell — one of the most advanced and fastest open-source image generation models available.' } },
    { '@type': 'Question', name: 'Are generated images free to use commercially?', acceptedAnswer: { '@type': 'Answer', text: 'Images generated on QuickToolify can be used for personal and commercial projects. No watermark is added to your generated images.' } },
    { '@type': 'Question', name: 'What makes a good AI image prompt?', acceptedAnswer: { '@type': 'Answer', text: 'Good prompts are descriptive and specific. Include subject, style, lighting, colors and mood. Example: "A futuristic city at night with neon lights, cyberpunk style, detailed, cinematic lighting."' } },
    { '@type': 'Question', name: 'Is there a limit on how many images I can generate?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify offers generous free image generation. Unlike paid tools like Midjourney ($10/month) or DALL-E 3 (credit-based), our tool is free to use.' } },
    { '@type': 'Question', name: 'What image sizes can I generate?', acceptedAnswer: { '@type': 'Answer', text: 'You can generate images in multiple aspect ratios and sizes including square (1:1), landscape (16:9), and portrait (9:16) formats.' } },
    { '@type': 'Question', name: 'Can I generate AI images on mobile?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! The AI Image Generator works on any modern browser including mobile Chrome and Safari. No app installation required.' } },
    { '@type': 'Question', name: 'How is QuickToolify different from Midjourney or DALL-E?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify is 100% free, no signup, no subscription. Midjourney requires Discord and costs $10+/month. DALL-E 3 uses credits. QuickToolify gives you free AI image generation with no watermark.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Generate AI Images from Text Free',
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', name: 'Write Your Prompt', text: 'Describe the image you want to generate. Be specific about style, colors, subject and mood.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Click Generate', text: 'Click the Generate button. Our FLUX.1 AI processes your prompt and creates a unique image in seconds.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download Free', text: 'Download your AI-generated image. No watermark, no signup, completely free.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'AI Image Generator', item: TOOL },
  ],
}

export default function AIImageGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="AI Image Generator"
          subtitle="Generate Stunning Images from Text Prompts Free — Powered by FLUX.1 AI"
          description="Create AI art and images from any text description. No signup, no watermark, 100% free. FLUX.1 powered — professional quality."
          rating={4.9} reviews="18.7K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="ai-image-generator"
          iconBg="#dbeafe" iconColor="#3b82f6"
        />
        <SimpleAdSlots position="top" />
        <AIImageGeneratorClient />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">18K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">FLUX.1</span><span className="j2p-stat-lbl">AI Model</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No Watermark</span><span className="j2p-stat-lbl">Clean Output</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Multiple</span><span className="j2p-stat-lbl">Aspect Ratios</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>AI Image Generator — Generate Images from Text Free Online</h2>
            <p>QuickToolify&apos;s <strong>free AI image generator</strong> creates stunning images from your text descriptions using the FLUX.1-schnell model. Just type what you want to see and get professional-quality AI art in seconds — no signup, no watermark, completely free.</p>
            <h3>What Can You Create with AI Image Generator?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎨', title: 'Digital Art', description: 'Create digital paintings, illustrations, and artwork in any style — oil painting, watercolor, anime, or photorealistic.' },
                { icon: '📸', title: 'Product Mockups', description: 'Generate product images and lifestyle mockups for e-commerce listings and marketing materials.' },
                { icon: '🌅', title: 'Backgrounds & Wallpapers', description: 'Create custom backgrounds for presentations, websites, social media, and desktop wallpapers.' },
                { icon: '👤', title: 'Character Concepts', description: 'Design characters for games, stories, comics, or creative projects with detailed AI art.' },
                { icon: '🏢', title: 'Architecture Visualization', description: 'Visualize architectural concepts, interior designs, and space layouts before building.' },
                { icon: '📱', title: 'Social Media Content', description: 'Generate unique, eye-catching images for Instagram, Twitter, LinkedIn, and other platforms.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Midjourney vs DALL-E 3 vs Stable Diffusion</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Midjourney</div>
                <div role="columnheader">DALL-E 3</div>
                <div role="columnheader">Stable Diffusion</div>
              </div>
              {[
                ['100% Free',           '✅',             '❌ $10+/month',  '❌ Credits',   '⚠️ Self-hosted'],
                ['No Signup Required',  '✅',             '❌ Discord',     '❌ OpenAI',    '❌ Required'],
                ['No Watermark',        '✅',             '✅',             '✅',            '✅'],
                ['Web Browser Based',   '✅',             '⚠️ Discord',    '✅',            '❌ Local setup'],
                ['Instant Generation',  '✅',             '✅',             '✅',            '⚠️ Slow'],
                ['Commercial Use',      '✅',             '⚠️ Pro plan',   '✅',            '✅'],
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
        <HowItWorks title="How to Generate AI Images in 3 Steps" subtitle="Fastest free AI image generator — images in seconds"
          steps={[
            { number: '1', title: 'Write Your Prompt', description: 'Describe your image in detail. Include style, colors, subject and mood for best results.' },
            { number: '2', title: 'AI Generates Image', description: 'FLUX.1 AI processes your prompt and creates a unique, high-quality image in seconds.' },
            { number: '3', title: 'Download Free', description: 'Download your AI image. No watermark, no signup, no cost — completely free.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify AI Image Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Image Tools"
          tools={[
            { name: 'AI Art Generator', description: 'Create AI art in 12 styles', slug: 'ai-art-generator' },
            { name: 'AI Photo Enhancer', description: 'Enhance photos with AI free', slug: 'ai-photo-enhancer' },
            { name: 'AI Image Upscaler', description: 'Upscale images 4x with AI', slug: 'ai-image-upscaler' },
            { name: 'Image Background Remover', description: 'Remove background with AI', slug: 'image-background-remover' },
            { name: 'Image Compressor', description: 'Compress images free online', slug: 'image-compressor' },
            { name: 'Image Resizer', description: 'Resize images to any size', slug: 'image-resizer' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — AI Image Generator" subtitle="Everything about generating AI images from text free"
          faqs={[
            { question: 'How to generate AI images for free?', answer: 'Type a text description in the prompt box and click Generate. Our FLUX.1 AI creates a unique image in seconds — completely free, no signup, no watermark.' },
            { question: 'What AI model is used?', answer: 'QuickToolify uses FLUX.1-schnell, one of the most advanced open-source text-to-image AI models, delivering professional quality results.' },
            { question: 'Are generated images free to use commercially?', answer: 'Yes. Images generated on QuickToolify can be used for personal and commercial projects. No watermark is added.' },
            { question: 'What makes a good image prompt?', answer: 'Be specific and descriptive. Include subject, art style, lighting, mood, and colors. Example: "Sunset over mountains, oil painting style, warm orange tones, highly detailed."' },
            { question: 'Is there a generation limit?', answer: 'QuickToolify offers generous free generation. You can create multiple images without any subscription or credits.' },
            { question: 'Can I generate images on mobile?', answer: 'Yes! The AI Image Generator works in any modern browser on mobile devices including Chrome and Safari. No app needed.' },
            { question: 'How long does image generation take?', answer: 'Most images generate in 5-15 seconds depending on complexity and server load. FLUX.1-schnell is specifically optimized for fast generation.' },
            { question: 'How is this different from Midjourney?', answer: 'QuickToolify is 100% free, no signup, works directly in your browser. Midjourney costs $10+/month and requires a Discord account to use.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />
        <RelatedBlogPosts toolSlug="ai-image-generator" toolCategory="image-tools" />


        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="AI image tools, PDF tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
