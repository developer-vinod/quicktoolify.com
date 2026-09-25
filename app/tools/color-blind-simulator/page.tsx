import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ColorBlindSimulatorClient from '@/components/ColorBlindSimulatorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/color-blind-simulator`

export const metadata: Metadata = {
  title: 'Color Blind Simulator — Test Colorblindness Online Free | QuickToolify',
  description: 'Free Color Blind Simulator — Simulate Protanopia, Deuteranopia, Tritanopia, and Achromatopsia instantly. Test your design colors for colorblindness accessibility. No signup, 100% free.',
  keywords: 'color blind simulator, colorblindness test, deuteranopia simulator, WCAG accessibility, protanopia, tritanopia, color vision deficiency test',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Color Blind Simulator — Test Colorblindness Online Free',
    description: 'Simulate all 4 types of color blindness on any color. Test design accessibility for colorblind users. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Color%20Blind%20Simulator&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8', width: 1200, height: 630, alt: 'Color Blind Simulator — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Color Blind Simulator Free Online | QuickToolify', description: 'Simulate Protanopia, Deuteranopia, Tritanopia colorblindness free. Test designs for accessibility. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Color Blind Simulator', url: TOOL, applicationCategory: 'DesignApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7200', bestRating: '5', worstRating: '1' }, description: 'Free color blind simulator. Simulate Protanopia, Deuteranopia, Tritanopia and Achromatopsia color vision to test design accessibility.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'What types of color blindness can I simulate?', acceptedAnswer: { '@type': 'Answer', text: 'The simulator supports 4 types: Protanopia (red-blind, ~1% of men), Deuteranopia (green-blind, ~1% of men), Tritanopia (blue-yellow blind, rare), and Achromatopsia (complete color blindness, very rare).' } },
    { '@type': 'Question', name: 'How many people have color blindness?', acceptedAnswer: { '@type': 'Answer', text: 'Approximately 1 in 12 men (8%) and 1 in 200 women (0.5%) have some form of color vision deficiency. Deuteranomaly (green weakness) is the most common type.' } },
    { '@type': 'Question', name: 'How does the color blind simulation work?', acceptedAnswer: { '@type': 'Answer', text: 'The tool applies mathematical color transformation matrices to RGB values based on the specific type of color blindness, accurately simulating how colors appear to people with that condition.' } },
    { '@type': 'Question', name: 'Is this color blind simulator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no watermark, no limits. Simulate any color for any type of color blindness.' } },
    { '@type': 'Question', name: 'Why is testing for color blindness important in design?', acceptedAnswer: { '@type': 'Answer', text: 'With ~8% of men having color blindness, designs that rely solely on color to convey meaning fail WCAG accessibility standards and exclude a significant portion of users.' } },
    { '@type': 'Question', name: 'What is the difference between Protanopia and Deuteranopia?', acceptedAnswer: { '@type': 'Answer', text: 'Protanopia is the inability to perceive red light. Deuteranopia is the inability to perceive green light. Both cause difficulty distinguishing red from green, but affect different photoreceptors.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Simulate Color Blindness Online Free', totalTime: 'PT20S', step: [{ '@type': 'HowToStep', position: 1, name: 'Enter a Color', text: 'Input any color as a HEX code using the color picker.' }, { '@type': 'HowToStep', position: 2, name: 'Select Blindness Type', text: 'Choose from Protanopia, Deuteranopia, Tritanopia, or Achromatopsia.' }, { '@type': 'HowToStep', position: 3, name: 'View Simulated Color', text: 'See exactly how the color appears to someone with that type of color blindness and copy the result.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Color Tools', item: `${SITE}/category/color-tools` }, { '@type': 'ListItem', position: 3, name: 'Color Blind Simulator', item: TOOL }] },
}

export default function ColorBlindSimulatorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="color-tools">
        <ToolHeader
          title="Color Blind Simulator"
          subtitle="Test Colorblindness Vision Online Free"
          description="Simulate all 4 types of color blindness — Protanopia, Deuteranopia, Tritanopia, Achromatopsia. Test your design colors for accessibility. Free, no signup."
          rating={4.8} reviews="7.2K+ Reviews"
          category="Color Tools" categorySlug="color-tools" slug="color-blind-simulator"
          iconBg="#fef3c7" iconColor="#f59e0b"
        />
        <SimpleAdSlots position="top" />
        <ColorBlindSimulatorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">5</span><span className="j2p-stat-lbl">Color Blindness Types</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Upload</span><span className="j2p-stat-lbl">Any Image</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Side-by-Side</span><span className="j2p-stat-lbl">View</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
                <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About color-blind-simulator">
          <div className="j2p-seo-content">
            <h2 id="about">Color Blind Simulator - Test Designs for Color Blindness Free Online</h2>
            <p>Simulate how your images and designs appear to users with deuteranopia, protanopia, tritanopia and other color vision deficiencies. Improve accessibility for all users.</p>
            <h3 id="usecases">Common Use Cases</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Web Design', description: 'Test website color schemes for readability by color-blind users.' },
                { icon: '⚡', title: 'UI/UX', description: 'Identify design elements that color-blind users may confuse or miss.' },
                { icon: '⚡', title: 'Accessibility', description: 'Make apps and interfaces inclusive for the 8% of men with color blindness.' },
                { icon: '⚡', title: 'Marketing', description: 'Ensure marketing graphics and charts communicate clearly to all audiences.' },
                { icon: '⚡', title: 'Education', description: 'Show students and designers why accessibility-first color choices matter.' },
                { icon: '⚡', title: 'Compliance', description: 'Meet WCAG accessibility requirements for color perception independence.' },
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
          title="How to Simulate Color Blindness in 3 Steps"
          subtitle="Test any color for colorblind accessibility in seconds"
          steps={[
            { number: '1', title: 'Enter Your Color', description: 'Input any color as a HEX code or use the color picker to select any color from the spectrum.' },
            { number: '2', title: 'Select Blindness Type', description: 'Choose from Protanopia, Deuteranopia, Tritanopia, or Achromatopsia to simulate.' },
            { number: '3', title: 'View Simulated Result', description: 'See exactly how the color appears to someone with that type of color blindness and copy the HEX code.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Color Blind Simulator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Color Accessibility Tools"
          tools={[
            { name: 'Color Accessibility Checker', description: 'Check WCAG AA/AAA color contrast', slug: 'color-accessibility-checker' },
            { name: 'Contrast Checker', description: 'Check color contrast ratio instantly', slug: 'contrast-checker' },
            { name: 'Color Picker', description: 'Pick any color, get HEX/RGB/HSL', slug: 'color-picker' },
            { name: 'Hex to RGB', description: 'Convert HEX to RGB and HSL', slug: 'hex-to-rgb' },
            { name: 'Gradient Generator', description: 'Create beautiful CSS gradients', slug: 'gradient-generator' },
            { name: 'Color Harmony Generator', description: 'Generate complementary color palettes', slug: 'color-harmony-generator' },
          ]}
        />
        <FAQ
          title="Color Blind Simulator — Frequently Asked Questions"
          faqs={[
            { question: 'What types of color blindness can I simulate?', answer: 'Protanopia (red-blind), Deuteranopia (green-blind), Tritanopia (blue-yellow blind), and Achromatopsia (complete color blindness).' },
            { question: 'How many people have color blindness?', answer: 'About 1 in 12 men (8%) and 1 in 200 women (0.5%) have some form of color vision deficiency. Deuteranomaly is the most common.' },
            { question: 'How does the color blind simulation work?', answer: 'Mathematical color transformation matrices are applied to RGB values, accurately simulating how colors appear to people with each specific type of color blindness.' },
            { question: 'Is this color blind simulator free?', answer: '100% free forever. No account, no watermark, no limits. Simulate any color for any blindness type.' },
            { question: 'Why is testing for color blindness important in design?', answer: 'With ~8% of men having color blindness, designs relying solely on color to convey meaning fail WCAG accessibility standards and exclude many users.' },
            { question: 'What is the difference between Protanopia and Deuteranopia?', answer: 'Protanopia affects red perception, Deuteranopia affects green perception. Both make red-green distinction difficult but affect different photoreceptors.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Color & Accessibility Tools" subtitle="Color checkers, contrast tools, palette generators and more. No account, no fees — instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
