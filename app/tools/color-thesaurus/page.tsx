import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ColorThesaurusClient from '@/components/ColorThesaurusClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/color-thesaurus`

export const metadata: Metadata = {
  title: 'Color Thesaurus — Find Color Synonyms & Shades Free Online | QuickToolify',
  description: 'Free Color Thesaurus — Discover color synonyms, shades, tints and color family variations. Find all names for shades of red, blue, green and more. No signup, 100% free.',
  keywords: 'color thesaurus, color synonyms, shades of colors, color names list, color family finder, tints and shades, color vocabulary',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Color Thesaurus — Find Color Synonyms & Shades Free Online',
    description: 'Discover color synonyms, shades, tints, and color family names. Find all the words for any shade of color. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Color%20Thesaurus&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8', width: 1200, height: 630, alt: 'Color Thesaurus — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Color Thesaurus Free Online | QuickToolify', description: 'Find color synonyms, shades and tints free. Explore color families and naming. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Color Thesaurus', url: TOOL, applicationCategory: 'DesignApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '5400', bestRating: '5', worstRating: '1' }, description: 'Free color thesaurus. Discover color synonyms, shades, tints, and color family variations. Explore the full vocabulary of any color.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'What is a color thesaurus?', acceptedAnswer: { '@type': 'Answer', text: 'A color thesaurus shows synonyms and related names for colors — like a word thesaurus but for colors. For example, shades of red include crimson, scarlet, carmine, vermillion, and burgundy.' } },
    { '@type': 'Question', name: 'What is the difference between a tint and a shade?', acceptedAnswer: { '@type': 'Answer', text: 'A tint is created by adding white to a color (lighter version). A shade is created by adding black to a color (darker version). Both are listed in the color thesaurus.' } },
    { '@type': 'Question', name: 'How do I use a color thesaurus for design?', acceptedAnswer: { '@type': 'Answer', text: 'Input any base color to discover related colors that work well with it. Use these variations to build cohesive palettes, avoid repetition, and add depth to your designs.' } },
    { '@type': 'Question', name: 'What are color families?', acceptedAnswer: { '@type': 'Answer', text: 'Color families are groups of related colors sharing similar hue characteristics. The red family includes rose, coral, salmon, crimson. The blue family includes navy, cobalt, azure, cerulean.' } },
    { '@type': 'Question', name: 'Is the color thesaurus free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no watermark, no limits. Explore unlimited color synonyms.' } },
    { '@type': 'Question', name: 'Can I use this for writing or creative projects?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Writers use color thesaurus to find descriptive color words. Designers use it to name brand colors. Artists use it to explore color vocabularies.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Find Color Synonyms and Shades Online Free', totalTime: 'PT20S', step: [{ '@type': 'HowToStep', position: 1, name: 'Enter a Color', text: 'Input a base color as HEX code or select using the color picker.' }, { '@type': 'HowToStep', position: 2, name: 'Explore Color Family', text: 'Browse the generated tints, shades, and color family synonyms.' }, { '@type': 'HowToStep', position: 3, name: 'Copy Colors', text: 'Copy any color HEX code to use in your design, writing, or creative project.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Color Tools', item: `${SITE}/category/color-tools` }, { '@type': 'ListItem', position: 3, name: 'Color Thesaurus', item: TOOL }] },
}

export default function ColorThesaurusPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="color-tools">
        <ToolHeader
          title="Color Thesaurus"
          subtitle="Find Color Synonyms & Shades Free Online"
          description="Discover color synonyms, shades, tints and color family variations. Find all the names for any shade of any color. Free, no signup, instant results."
          rating={4.7} reviews="5.4K+ Reviews"
          category="Color Tools" categorySlug="color-tools" slug="color-thesaurus"
          iconBg="#fef3c7" iconColor="#f59e0b"
        />
        <SimpleAdSlots position="top" />
        <ColorThesaurusClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">1000+</span><span className="j2p-stat-lbl">Color Names</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Shades</span><span className="j2p-stat-lbl">& Synonyms</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Creative</span><span className="j2p-stat-lbl">Names</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
                <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About color-thesaurus">
          <div className="j2p-seo-content">
            <h2 id="about">Color Thesaurus - Find All Shades and Synonyms of Any Color Free Online</h2>
            <p>Discover all creative names, shades and synonyms for any color. From basic blue to cerulean, azure and cobalt. Perfect for writers, designers and creatives seeking precise color vocabulary.</p>
            <h3 id="usecases">Common Use Cases</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Creative Writing', description: 'Find evocative color names to paint vivid scenes in fiction and poetry.' },
                { icon: '⚡', title: 'Design Naming', description: 'Name color swatches in design systems with professional and creative terms.' },
                { icon: '⚡', title: 'Fashion Copy', description: 'Find precise color names for clothing descriptions and fashion writing.' },
                { icon: '⚡', title: 'Interior Design', description: 'Use professional terms like taupe, ecru and sienna in design proposals.' },
                { icon: '⚡', title: 'Marketing', description: 'Write color descriptions for product listings using appealing specific names.' },
                { icon: '⚡', title: 'Education', description: 'Expand color vocabulary for art students and design learners.' },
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
          title="How to Find Color Synonyms in 3 Steps"
          subtitle="Explore any color family in under 20 seconds"
          steps={[
            { number: '1', title: 'Enter a Base Color', description: 'Input any color as a HEX code or use the color picker to choose your starting color.' },
            { number: '2', title: 'Explore Color Family', description: 'Browse the generated tints, shades, and synonym names for your color family.' },
            { number: '3', title: 'Copy Colors & Names', description: 'Copy any HEX code or color name to use in your design, writing, or creative work.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Color Thesaurus?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Color Tools"
          tools={[
            { name: 'Color Name Finder', description: 'Find any color name by HEX code', slug: 'color-name-finder' },
            { name: 'Color Picker', description: 'Pick any color, get HEX/RGB/HSL', slug: 'color-picker' },
            { name: 'Color Shades Generator', description: 'Generate tints and shades of any color', slug: 'color-shades-generator' },
            { name: 'Gradient Generator', description: 'Create CSS gradients with custom colors', slug: 'gradient-generator' },
            { name: 'Hex to RGB', description: 'Convert HEX to RGB and HSL instantly', slug: 'hex-to-rgb' },
            { name: 'Color Harmony Generator', description: 'Generate complementary color palettes', slug: 'color-harmony-generator' },
          ]}
        />
        <FAQ
          title="Color Thesaurus — Frequently Asked Questions"
          faqs={[
            { question: 'What is a color thesaurus?', answer: 'A color thesaurus shows synonyms and related names for colors. Shades of red include crimson, scarlet, carmine, vermillion, and burgundy.' },
            { question: 'What is the difference between a tint and a shade?', answer: 'A tint adds white to a color (lighter). A shade adds black (darker). Both are shown in the thesaurus.' },
            { question: 'How do I use a color thesaurus for design?', answer: 'Input any base color to discover related colors that work well together. Build cohesive palettes and add depth to your designs.' },
            { question: 'What are color families?', answer: 'Groups of related colors sharing similar hue. The red family includes rose, coral, salmon, crimson. The blue family includes navy, cobalt, azure, cerulean.' },
            { question: 'Is the color thesaurus free?', answer: '100% free forever. No account, no watermark, no limits. Explore unlimited color synonyms.' },
            { question: 'Can I use this for writing or creative projects?', answer: 'Absolutely. Writers find descriptive color words. Designers name brand colors. Artists explore color vocabularies.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Color & Design Tools" subtitle="Color tools, palette makers, gradient generators and more. No account, no fees." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
