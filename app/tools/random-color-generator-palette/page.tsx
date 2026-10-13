import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import RandomColorClient from './RandomColorClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/random-color-generator-palette`

export const metadata: Metadata = {
  title: 'Random Color Generator â€” Free Color Palette in HEX, RGB, HSL | QuickToolify',
  description: 'Generate random colors and palettes in HEX, RGB, and HSL instantly. Lock colors you love and regenerate the rest. Free color generator for designers & developers.',
  keywords: 'random color generator palette, random color picker, generate color palette free, hex color generator, rgb color generator online',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Random Color Generator â€” Free Color Palette in HEX, RGB, HSL',
    description: 'Generate random color palettes in HEX, RGB, HSL. Lock and regenerate. Free, no signup.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Random%20Color%20Generator&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2', width: 1200, height: 630, alt: 'Random Color Generator â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Random Color Generator â€” Free Online', description: 'Generate color palettes in HEX, RGB, HSL. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=Random%20Color%20Generator&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'How do I generate a random color palette?', answer: 'Click "Generate Palette" and 5 random colors appear. Lock any colors you want to keep, then click Generate again to refresh only the unlocked ones.' },
  { question: 'What color formats are shown?', answer: 'Each color is shown in HEX (#FF5733), RGB (rgb(255, 87, 51)), and HSL (hsl(14, 100%, 60%)) formats with one-click copy for each.' },
  { question: 'Can I adjust the number of colors in the palette?', answer: 'Yes. You can set between 3 and 8 colors per palette using the slider.' },
  { question: 'How does the lock feature work?', answer: 'Click the lock icon on any color to keep it fixed. When you generate a new palette, locked colors stay unchanged.' },
  { question: 'Can I use these color palettes commercially?', answer: 'Yes. All generated colors are free for personal and commercial use with no restrictions.' },
  { question: 'Can I generate a single random color?', answer: 'Yes. Use the "Single Color" mode to generate and copy one random color at a time.' },
  { question: 'Does the tool generate harmonious palettes?', answer: 'Yes. In "Harmony" mode, colors are generated using complementary, analogous, or triadic color theory for visually pleasing combinations.' },
  { question: 'Is this tool free?', answer: 'Completely free â€” no signup, no account, unlimited palette generation.' },
]

const steps = [
  { number: '01', title: 'Click Generate', description: 'Hit "Generate Palette" to get 5 random colors instantly in HEX, RGB, and HSL.' },
  { number: '02', title: 'Lock Your Favorites', description: 'Click the lock icon on colors you want to keep, then regenerate to refresh the others.' },
  { number: '03', title: 'Copy Any Format', description: 'Click any color value to copy it â€” HEX, RGB, or HSL â€” directly to your clipboard.' },
]

const features = [
  { title: 'HEX, RGB & HSL', description: 'Every color shown in all three formats with one-click copy.' },
  { title: 'Lock & Regenerate', description: 'Lock favorites and regenerate only the colors you want changed.' },
  { title: 'Harmony Modes', description: 'Complementary, analogous, and triadic palette generation.' },
  { title: '3â€“8 Colors', description: 'Choose palette size from 3 to 8 colors.' },
  { title: 'Keyboard Shortcut', description: 'Press Space bar to quickly generate a new palette.' },
  { title: 'Free Forever', description: 'No account, no watermark. Use it as often as you need.' },
]

const relatedTools = [
  { name: 'Image Color Extractor', slug: 'image-color-extractor', description: 'Extract colors from any image.', category: 'Image Tools' },
  { name: 'Random String Generator', slug: 'random-string-generator', description: 'Generate random strings and passwords.', category: 'Random Tools' },
  { name: 'Random Name Picker', slug: 'random-name-picker', description: 'Pick random names from a list.', category: 'Random Tools' },
  { name: 'Random Team Generator', slug: 'random-team-generator', description: 'Split people into random teams.', category: 'Random Tools' },
  { name: 'Favicon Generator', slug: 'favicon-generator', description: 'Generate favicons from images.', category: 'Image Tools' },
  { name: 'Schema Generator', slug: 'schema-generator', description: 'Generate JSON-LD schema markup.', category: 'SEO Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Random Color Generator (Palette)', url: TOOL, applicationCategory: 'DesignApplication', operatingSystem: 'Web Browser',
    description: 'Free random color palette generator. Get colors in HEX, RGB, HSL. Lock favorites and regenerate. Supports harmony modes for designers and developers.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '6100', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Generate a Random Color Palette Free Online', totalTime: 'PT5S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Random Tools', item: `${SITE}/category/random-tools` },
      { '@type': 'ListItem', position: 3, name: 'Random Color Generator', item: TOOL },
    ],
  },
}

export default function RandomColorGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="random-tools">
        <ToolHeader
          title="Random Color Generator â€” Free Palettes in HEX, RGB, HSL"
          subtitle="Generate beautiful random color palettes instantly"
          description="Get random colors in HEX, RGB, and HSL. Lock your favorites and regenerate the rest. Perfect for designers and developers."
          rating={4.8} reviews="6.1K+ Reviews"
          category="Random Tools" categorySlug="random-tools"
          slug="random-color-generator-palette" iconBg="#fff7ed" iconColor="#ea580c"
        />
        <SimpleAdSlots position="top" />
        <RandomColorClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About random-color-generator-palette">
          <div className="j2p-seo-content">
            <h2 id="about">Random Color Generator Palette â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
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

                <HowItWorks steps={steps} />
        <SimpleAdSlots position="middle" />

        <WhyChoose title="Why Choose Random Color Generator" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
