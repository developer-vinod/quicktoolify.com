import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import AiArtGeneratorClient from './AiArtGeneratorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/ai-art-generator`

export const metadata: Metadata = {
  title: 'AI Art Generator   -   Create Free AI Art Online | QuickToolify',
  description: 'Create stunning AI art free online. Generate oil paintings, watercolor, anime, abstract art and more from text. No signup, no watermark. Best free AI ar...',
  keywords: 'ai art generator free, free ai art, ai art generator, create ai art free, ai painting generator, text to art ai, free ai art generator online, ai artwork generator, generate art from text free, ai generated art, abstract art generator ai, anime art generator free, oil painting ai generator',
  openGraph: {
    title: 'AI Art Generator   -   Create Free AI Art Online | QuickToolify',
    description: 'Generate stunning AI art from text. 12 art styles including oil painting, watercolor, anime. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=AI%20Art%20Generator&category=Image%20Tools&color=%233b82f6&emoji=%F0%9F%96%BC%EF%B8%8F', width: 1200, height: 630, alt: 'AI Art Generator â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Free AI Art Generator | QuickToolify', description: 'Generate oil paintings, watercolor, anime art free. No signup, no watermark.', images: ['https://www.quicktoolify.com/api/og?title=AI%20Art%20Generator&category=Image%20Tools&color=%233b82f6&emoji=%F0%9F%96%BC%EF%B8%8F'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'AI Art Generator',
  description: 'Free AI art generator. Create oil paintings, watercolor, anime, abstract, and more from text prompts. No signup, no watermark.',
  url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '29750', bestRating: '5', worstRating: '1' },
  featureList: ['12 art styles', 'Oil painting', 'Watercolor', 'Anime style', 'Abstract art', 'Pencil sketch', 'FLUX.1-schnell model', 'No signup', 'No watermark', 'Commercial use'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Is this AI art generator completely free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, 100% free. No signup, no watermark, no credits. Unlike Leonardo AI or NightCafe which have daily generation limits, QuickToolify is unlimited and free.' } },
    { '@type': 'Question', name: 'What art styles can I generate?', acceptedAnswer: { '@type': 'Answer', text: 'Oil painting, watercolor, impressionist, abstract art, pop art, surrealist, fantasy art, pencil sketch, ink drawing, pixel art, stained glass, and minimalist. 12 styles total.' } },
    { '@type': 'Question', name: 'Can I generate anime art for free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Select the Anime style and describe your character or scene. FLUX.1-schnell handles anime-style generation well with vibrant colors and detailed characters.' } },
    { '@type': 'Question', name: 'Can I sell or use the generated art commercially?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. FLUX.1-schnell uses Apache 2.0 license which allows commercial use of generated images.' } },
    { '@type': 'Question', name: 'How is this different from the AI Image Generator?', acceptedAnswer: { '@type': 'Answer', text: 'AI Art Generator focuses on artistic styles (paintings, sketches, watercolor) with 12 art-specific style presets. The AI Image Generator is more general-purpose for photos and digital art.' } },
    { '@type': 'Question', name: 'What makes a good art prompt?', acceptedAnswer: { '@type': 'Answer', text: 'Describe your subject clearly, mention mood or atmosphere, and reference the style. E.g. "A stormy sea with a lighthouse, dramatic lighting" with Oil Painting style selected.' } },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'AI Art Generator', item: TOOL },
  ],
}


const _howToSchema_ai_art_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Art Generator Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Art Generator. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ai-art-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Art Generator requires.", url: 'https://www.quicktoolify.com/tools/ai-art-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/ai-art-generator' }
  ],
};

export default function AiArtGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="AI Art Generator"
          subtitle="Create Stunning AI Art from Text   â€“   12 Art Styles Free"
          description="Generate oil paintings, watercolor, anime art, abstract, and more from text. Powered by FLUX AI. No signup, no watermark, 100% free."
          rating={4.8} reviews="29.7K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="ai-art-generator"
          iconBg="#fdf2f8" iconColor="#ec4899"
        />
        <SimpleAdSlots position="top" />
        <AiArtGeneratorClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">29K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">12</span><span className="j2p-stat-lbl">Art Styles</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">FLUX.1</span><span className="j2p-stat-lbl">AI Powered</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Apache 2.0</span><span className="j2p-stat-lbl">Commercial Use OK</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free   â€“   No Signup</span></div>
        </div>

        <SimpleAdSlots position="between" />
        <HowItWorks
          title="How to Create AI Art in 3 Steps"
          subtitle="From text to stunning artwork in seconds"
          steps={[
            { number: '1', title: 'Write Your Idea', description: 'Describe the artwork you want. Subject, mood, scene   â€“   the AI handles the artistic execution.' },
            { number: '2', title: 'Pick Art Style', description: 'Choose from 12 styles: oil painting, watercolor, anime, abstract, sketch, and more.' },
            { number: '3', title: 'Generate & Download', description: 'FLUX AI creates your artwork in 10  â€“  40 seconds. Download free PNG, no watermark.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify AI Art Generator?"
          features={[
            { title: 'Fast, free AI art', description: 'Create stunning artwork in seconds with no signup, no watermark, and no cost.' },
            { title: 'Multiple art styles', description: 'Generate images in anime, watercolor, oil painting, sketch, and more.' },
            { title: 'Browser-based editing', description: 'Use the tool instantly on any device, with safe client-side processing.' },
            { title: 'Download instantly', description: 'Save high-quality PNGs immediately after generation.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free AI Creative Tools"
          tools={[
            { name: 'AI Image Generator',       description: 'Generate photorealistic AI images',   slug: 'ai-image-generator' },
            { name: 'AI Image Upscaler',         description: 'Upscale artwork to 4x resolution',   slug: 'ai-image-upscaler' },
            { name: 'Image Background Remover',  description: 'Remove background from AI art',       slug: 'image-background-remover' },
            { name: 'AI Photo Enhancer',         description: 'Enhance and restore photos with AI',  slug: 'ai-photo-enhancer' },
            { name: 'Image Compressor',          description: 'Compress artwork for web use',         slug: 'image-compressor' },
            { name: 'Image Resizer',             description: 'Resize art to exact dimensions',       slug: 'image-resizer' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ
          title="Frequently Asked Questions   â€“   AI Art Generator"
          subtitle="Everything about creating AI art free online"
          faqs={[
            { question: 'Is this AI art generator completely free?', answer: 'Yes, 100% free. No signup, no watermark, no credits. Unlike Leonardo AI or NightCafe which have daily limits, QuickToolify is unlimited.' },
            { question: 'What art styles can I generate?', answer: 'Oil painting, watercolor, impressionist, abstract art, pop art, surrealist, fantasy art, pencil sketch, ink drawing, pixel art, stained glass, and minimalist   â€“   12 styles.' },
            { question: 'Can I generate anime art for free?', answer: 'Yes! Select Anime style, describe your character or scene. FLUX.1-schnell handles anime well with vibrant colors and detail.' },
            { question: 'Can I sell or use the art commercially?', answer: 'Yes. FLUX.1-schnell uses Apache 2.0 license which allows commercial use of generated artwork.' },
            { question: 'How is this different from AI Image Generator?', answer: 'This tool focuses on 12 specific artistic styles (paintings, sketches, watercolor). AI Image Generator is more general for photos and digital art.' },
            { question: 'What makes a good art prompt?', answer: 'Be descriptive   â€“   subject, mood, atmosphere. E.g. "A stormy sea with lighthouse, dramatic lighting" + Oil Painting style.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="Image tools, PDF tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
