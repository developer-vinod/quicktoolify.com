import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ColorHarmonyGeneratorClient from '@/components/ColorHarmonyGeneratorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/color-harmony-generator`

export const metadata: Metadata = {
  title: 'Color Harmony Generator — Create Color Schemes & Palettes Free Online | QuickToolify',
  description: 'Free Color Harmony Generator — Create complementary, analogous, triadic & tetradic color schemes instantly. Generate beautiful palettes based on color theory. No signup, 100% free.',
  keywords: 'color harmony generator, complementary colors, color scheme generator, color palette maker, analogous colors, triadic color scheme, color theory tool',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Color Harmony Generator — Create Color Schemes & Palettes Free Online',
    description: 'Generate complementary, analogous, triadic and tetradic color harmonies based on color theory. Copy-ready HEX codes. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Color%20Harmony%20Generator&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8', width: 1200, height: 630, alt: 'Color Harmony Generator — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Color Harmony Generator Free Online | QuickToolify', description: 'Create complementary, analogous, triadic color schemes free. Based on color theory. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Color Harmony Generator', url: TOOL, applicationCategory: 'DesignApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '8800', bestRating: '5', worstRating: '1' }, description: 'Free color harmony generator. Create complementary, analogous, triadic and tetradic color schemes based on color theory principles. Export HEX codes instantly.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'What is a color harmony?', acceptedAnswer: { '@type': 'Answer', text: 'A color harmony is a set of colors that look pleasing together based on their relationship on the color wheel. Common harmonies include complementary, analogous, triadic, and tetradic schemes.' } },
    { '@type': 'Question', name: 'What is the difference between complementary and analogous colors?', acceptedAnswer: { '@type': 'Answer', text: 'Complementary colors are opposite each other on the color wheel (high contrast). Analogous colors are adjacent on the wheel (low contrast, harmonious). Both create pleasing palettes for different design purposes.' } },
    { '@type': 'Question', name: 'How do I use the generated color harmony?', acceptedAnswer: { '@type': 'Answer', text: 'Copy the HEX codes from the generated palette and use them in your design software, CSS, or any design tool. The palette can also be exported as JSON.' } },
    { '@type': 'Question', name: 'Is the color harmony generator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no watermark, no limits. Generate unlimited color harmonies.' } },
    { '@type': 'Question', name: 'What is a triadic color scheme?', acceptedAnswer: { '@type': 'Answer', text: 'A triadic color scheme uses three colors equally spaced on the color wheel (120° apart). It creates vibrant, balanced palettes with high visual contrast while maintaining harmony.' } },
    { '@type': 'Question', name: 'Can I use these color harmonies for branding?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Color harmonies are widely used in branding to create consistent and visually appealing color systems. Use a complementary or analogous scheme as your brand palette foundation.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Generate a Color Harmony Online Free', totalTime: 'PT30S', step: [{ '@type': 'HowToStep', position: 1, name: 'Pick a Base Color', text: 'Enter any color as a HEX code or use the color picker to select your base color.' }, { '@type': 'HowToStep', position: 2, name: 'Choose Harmony Type', text: 'Select complementary, analogous, triadic, or tetradic harmony type.' }, { '@type': 'HowToStep', position: 3, name: 'Copy Your Palette', text: 'Copy individual HEX codes or export the full palette as JSON for use in your designs.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Color Tools', item: `${SITE}/category/color-tools` }, { '@type': 'ListItem', position: 3, name: 'Color Harmony Generator', item: TOOL }] },
}

export default function ColorHarmonyGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="color-tools">
        <ToolHeader
          title="Color Harmony Generator"
          subtitle="Create Color Schemes & Palettes Free Online"
          description="Generate complementary, analogous, triadic & tetradic color harmonies based on color theory. Copy-ready HEX codes for any design project. Free, no signup."
          rating={4.8} reviews="8.8K+ Reviews"
          category="Color Tools" categorySlug="color-tools" slug="color-harmony-generator"
          iconBg="#fef3c7" iconColor="#f59e0b"
        />
        <SimpleAdSlots position="top" />
        <ColorHarmonyGeneratorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Complementary/Triadic</span><span className="j2p-stat-lbl">Complementary/Triadic</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Analogous</span><span className="j2p-stat-lbl">& More</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">CSS</span><span className="j2p-stat-lbl">Export</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
                <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About color-harmony-generator">
          <div className="j2p-seo-content">
            <h2 id="about">Color Harmony Generator - Create Complementary Color Palettes Free</h2>
            <p>Generate complementary, triadic, analogous, split-complementary and tetradic color schemes from any base color. Download as CSS custom properties for immediate use.</p>
            <h3 id="usecases">Common Use Cases</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Brand Palettes', description: 'Create harmonious brand color palettes from a single primary color.' },
                { icon: '⚡', title: 'Web Design', description: 'Generate professionally balanced color schemes for website design systems.' },
                { icon: '⚡', title: 'UI Design', description: 'Build color palettes with proper contrast and visual harmony for app UIs.' },
                { icon: '⚡', title: 'Illustration', description: 'Find color combinations that create visual balance in digital art and illustration.' },
                { icon: '⚡', title: 'Marketing', description: 'Design consistent, attractive color themes for campaigns and social media.' },
                { icon: '⚡', title: 'Design Systems', description: 'Create complete color scales that follow color theory principles.' },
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
          title="How to Generate Color Harmonies in 3 Steps"
          subtitle="Create beautiful palettes in under 30 seconds"
          steps={[
            { number: '1', title: 'Pick a Base Color', description: 'Enter any color as a HEX code or use the color picker to select your starting color.' },
            { number: '2', title: 'Choose Harmony Type', description: 'Select complementary, analogous, triadic, or tetradic — each produces a different palette relationship.' },
            { number: '3', title: 'Copy Your Palette', description: 'Copy individual HEX codes or export the entire palette as JSON for your design project.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Color Harmony Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Color Tools"
          tools={[
            { name: 'Gradient Generator', description: 'Create CSS gradients with custom colors', slug: 'gradient-generator' },
            { name: 'Color Picker', description: 'Pick any color, get HEX/RGB/HSL', slug: 'color-picker' },
            { name: 'Color Palette Extractor', description: 'Extract color palettes from images', slug: 'color-palette-extractor' },
            { name: 'Color Shades Generator', description: 'Generate tints and shades of any color', slug: 'color-shades-generator' },
            { name: 'Contrast Checker', description: 'Check WCAG color contrast ratios', slug: 'contrast-checker' },
            { name: 'Hex to RGB', description: 'Convert HEX to RGB and HSL instantly', slug: 'hex-to-rgb' },
          ]}
        />
        <FAQ
          title="Color Harmony Generator — Frequently Asked Questions"
          faqs={[
            { question: 'What is a color harmony?', answer: 'A set of colors that look pleasing together based on their color wheel relationships. Types include complementary, analogous, triadic, and tetradic schemes.' },
            { question: 'What is the difference between complementary and analogous colors?', answer: 'Complementary colors are opposite on the color wheel (high contrast). Analogous colors are adjacent (harmonious, low contrast). Both create beautiful palettes for different purposes.' },
            { question: 'How do I use the generated color harmony?', answer: 'Copy the HEX codes and use them in CSS, design software, or export as JSON. Each color in the palette works harmoniously with the others.' },
            { question: 'Is the color harmony generator free?', answer: '100% free forever. No account, no watermark, no limits. Generate unlimited color harmonies.' },
            { question: 'What is a triadic color scheme?', answer: 'Three colors equally spaced on the color wheel (120° apart). Creates vibrant, balanced palettes with high visual contrast while maintaining harmony.' },
            { question: 'Can I use these color harmonies for branding?', answer: 'Yes — color harmonies are widely used in branding. A complementary or analogous scheme makes a strong foundation for any brand palette.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Color & Design Tools" subtitle="Color harmonies, gradient generators, palette extractors and more. No account, no fees." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
