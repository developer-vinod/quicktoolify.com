import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import RandomColorGeneratorClient from '@/components/RandomColorGeneratorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/random-color-generator`

export const metadata: Metadata = {
  title: 'Random Color Generator — Generate Random HEX & RGB Colors Free | QuickToolify',
  description: 'Free Random Color Generator — Generate unlimited random HEX, RGB colors instantly. Bulk generate up to 50 colors. Download as CSS variables. No signup, 100% free.',
  keywords: 'random color generator, generate random color, random hex color, random rgb color, random color picker, bulk color generator',
  alternates: { canonical: TOOL },
  openGraph: { title: 'Random Color Generator — Random HEX & RGB Colors Free', description: 'Generate unlimited random HEX and RGB colors. Bulk generate, download CSS. Free, no signup.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=Random%20Color%20Generator&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8', width: 1200, height: 630, alt: 'Random Color Generator — Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'Random Color Generator Free | QuickToolify', description: 'Generate random HEX/RGB colors. Bulk generate, download CSS. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Random Color Generator', url: TOOL, applicationCategory: 'DesignApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '8100', bestRating: '5', worstRating: '1' } },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I generate random colors?', acceptedAnswer: { '@type': 'Answer', text: 'Set the quantity (1–50), click Generate. Each click gives you a fresh set of completely random HEX and RGB colors.' } },
    { '@type': 'Question', name: 'What color formats are provided?', acceptedAnswer: { '@type': 'Answer', text: 'HEX format (e.g., #FF5733) and RGB equivalent (e.g., rgb(255, 87, 51)) for each generated color.' } },
    { '@type': 'Question', name: 'Can I download the colors as CSS?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — download as a CSS file with CSS custom properties (variables) ready to use in your web projects.' } },
    { '@type': 'Question', name: 'How many colors can I generate at once?', acceptedAnswer: { '@type': 'Answer', text: 'Up to 50 random colors per batch. Generate as many times as you want — no limits.' } },
    { '@type': 'Question', name: 'Are the colors truly random?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — generated using JavaScript crypto/Math.random across the full RGB spectrum (0–255 for R, G, B). Each color is unique.' } },
    { '@type': 'Question', name: 'Is this random color generator free?', acceptedAnswer: { '@type': 'Answer', text: '100% free forever. No account, no watermark, unlimited color generation.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Generate Random Colors Online', totalTime: 'PT10S', step: [{ '@type': 'HowToStep', position: 1, name: 'Set Quantity', text: 'Choose how many colors to generate (1–50).' }, { '@type': 'HowToStep', position: 2, name: 'Click Generate', text: 'Press Generate Colors to instantly create random HEX and RGB colors.' }, { '@type': 'HowToStep', position: 3, name: 'Copy or Download', text: 'Copy individual color values or download all as CSS variables.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Color Tools', item: `${SITE}/category/color-tools` }, { '@type': 'ListItem', position: 3, name: 'Random Color Generator', item: TOOL }] },
}

export default function RandomColorGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="color-tools">
        <ToolHeader title="Random Color Generator" subtitle="Generate Random HEX & RGB Colors Free Online" description="Generate unlimited random colors in HEX and RGB formats. Bulk generate up to 50 colors. Download as CSS variables. No signup, 100% free." rating={4.8} reviews="8.1K+ Reviews" category="Color Tools" categorySlug="color-tools" slug="random-color-generator" iconBg="#fef3c7" iconColor="#f59e0b" />
        <SimpleAdSlots position="top" />
        <RandomColorGeneratorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">50 Colors</span><span className="j2p-stat-lbl">Per Batch</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">HEX + RGB</span><span className="j2p-stat-lbl">Both Formats</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">CSS Export</span><span className="j2p-stat-lbl">Download Variables</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free, No Signup</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Random Color Generator">
          <div className="j2p-seo-content">
            <h2 id="about">Random Color Generator — Generate Random HEX & RGB Colors Free</h2>
            <p>
              QuickToolify&apos;s <strong>free random color generator</strong> creates unlimited random colors
              in <strong>HEX and RGB formats</strong> instantly. Generate 1 to 50 colors per batch,
              copy individual values or download all as <strong>CSS custom properties</strong> ready to
              use in your project. Perfect for designers, developers and anyone needing quick
              color inspiration.
            </p>
            <h3 id="usecases">When to Use a Random Color Generator</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎨', title: 'UI Mockups', description: 'Pick placeholder colors for wireframes and mockups without finalizing the palette.' },
                { icon: '🌈', title: 'Design Exploration', description: 'Find unexpected color combinations — random picks often inspire great palettes.' },
                { icon: '🖥️', title: 'Web Development', description: 'Random colors for test data visualization, charts and dynamic UI elements.' },
                { icon: '🧪', title: 'A/B Testing', description: 'Generate color variants to test button, banner and CTA performance.' },
                { icon: '🎯', title: 'Creative Projects', description: 'Art, animations and generative design that needs random color input.' },
                { icon: '📊', title: 'Data Visualization', description: 'Auto-assign distinct random colors to categories in charts and graphs.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks title="How to Generate Random Colors in 3 Steps" subtitle="Instant — unlimited HEX/RGB colors" steps={[{ number: '1', title: 'Set Quantity', description: 'Choose how many colors to generate — 1 to 50 at once.' }, { number: '2', title: 'Click Generate', description: 'Press Generate Colors. Instant random HEX and RGB colors appear.' }, { number: '3', title: 'Copy or Download CSS', description: 'Copy individual color values or download all as ready-to-use CSS variables.' }]} />
        <WhyChoose title="Why Use QuickToolify Random Color Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Color Tools" tools={[{ name: 'Color Picker', description: 'Pick any color, get HEX/RGB/HSL', slug: 'color-picker' }, { name: 'Gradient Generator', description: 'Create CSS gradients online', slug: 'gradient-generator' }, { name: 'Color Harmony Generator', description: 'Create complementary palettes', slug: 'color-harmony-generator' }, { name: 'Color Palette Extractor', description: 'Extract colors from images', slug: 'color-palette-extractor' }, { name: 'Hex to RGB', description: 'Convert HEX to RGB/HSL', slug: 'hex-to-rgb' }, { name: 'Color Shades Generator', description: 'Generate tints and shades', slug: 'color-shades-generator' }]} />
        <FAQ title="Random Color Generator — Frequently Asked Questions" faqs={[{ question: 'How do I generate random colors?', answer: 'Set quantity (1–50), click Generate. Fresh random HEX and RGB colors instantly.' }, { question: 'What formats are provided?', answer: 'HEX (e.g., #FF5733) and RGB (e.g., rgb(255, 87, 51)) for each color.' }, { question: 'Can I download as CSS?', answer: 'Yes — download all colors as a CSS file with custom property variables.' }, { question: 'How many colors per batch?', answer: 'Up to 50. Generate as many times as needed — no limits.' }, { question: 'Are the colors truly random?', answer: 'Yes — full RGB spectrum randomization. Every generation gives unique colors.' }, { question: 'Is it free?', answer: '100% free. No account, no limits, no watermark.' }]} />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Color tools, image tools, developer tools and more — 100% free." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
