import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import GradientGeneratorClient from '@/components/GradientGeneratorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/gradient-generator`

export const metadata: Metadata = {
  title: 'CSS Gradient Generator â€” Create Beautiful Gradients Free Online | QuickToolify',
  description: 'Free CSS Gradient Generator â€” Create stunning linear & radial gradients online. Customize colors, angles, stops. Get ready-to-use CSS code instantly. No signup, no watermark, 100% free.',
  keywords: 'css gradient generator, gradient generator online, linear gradient css, gradient color picker, css gradient maker, gradient background generator, color gradient tool',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'CSS Gradient Generator â€” Create Beautiful Gradients Free Online',
    description: 'Generate stunning CSS gradients with custom colors and directions. Copy-ready CSS code instantly. No signup required.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=CSS%20Gradient%20Generator&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8', width: 1200, height: 630, alt: 'CSS Gradient Generator â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'CSS Gradient Generator Free Online | QuickToolify', description: 'Create stunning CSS gradients online free. Customize colors, angles, get CSS code instantly. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'CSS Gradient Generator', url: TOOL, applicationCategory: 'DesignApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '9400', bestRating: '5', worstRating: '1' }, description: 'Free online CSS gradient generator. Create linear and radial gradients with custom colors, directions and stops. Copy CSS code instantly.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I create a CSS gradient online?', acceptedAnswer: { '@type': 'Answer', text: 'Use QuickToolify CSS Gradient Generator â€” pick your colors, set direction/angle, add color stops. The CSS code is generated live. Copy and paste into your stylesheet.' } },
    { '@type': 'Question', name: 'What is a linear gradient in CSS?', acceptedAnswer: { '@type': 'Answer', text: 'A linear gradient transitions between colors along a straight line. Example: background: linear-gradient(90deg, #ff6b6b, #4ecdc4). The angle controls direction.' } },
    { '@type': 'Question', name: 'Is this CSS gradient generator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” 100% free forever. No account, no watermark, no limits. Generate unlimited gradients.' } },
    { '@type': 'Question', name: 'Can I add more than 2 colors to my gradient?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! You can add multiple color stops to create multi-color gradients. Each stop defines a color at a specific position in the gradient.' } },
    { '@type': 'Question', name: 'Do CSS gradients work in all browsers?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Linear and radial gradients are supported in all modern browsers â€” Chrome, Firefox, Safari, Edge. The generated code works without vendor prefixes.' } },
    { '@type': 'Question', name: 'How do I apply the gradient to my website background?', acceptedAnswer: { '@type': 'Answer', text: 'Copy the generated CSS and use it as: background: linear-gradient(...); or background-image: linear-gradient(...); on any element.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Create a CSS Gradient Online Free', totalTime: 'PT30S', step: [{ '@type': 'HowToStep', position: 1, name: 'Choose Colors', text: 'Pick your start and end colors using the color pickers.' }, { '@type': 'HowToStep', position: 2, name: 'Set Direction', text: 'Adjust the angle or choose a preset direction (top, bottom, left, right, diagonal).' }, { '@type': 'HowToStep', position: 3, name: 'Copy CSS Code', text: 'Copy the generated CSS gradient code and paste it into your stylesheet.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Color Tools', item: `${SITE}/category/color-tools` }, { '@type': 'ListItem', position: 3, name: 'Gradient Generator', item: TOOL }] },
}

export default function GradientGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="color-tools">
        <ToolHeader
          title="CSS Gradient Generator"
          subtitle="Create Beautiful CSS Gradients Free Online"
          description="Generate stunning linear & radial CSS gradients with custom colors, angles and stops. Copy-ready CSS code instantly. No signup, no watermark."
          rating={4.8} reviews="9.4K+ Reviews"
          category="Color Tools" categorySlug="color-tools" slug="gradient-generator"
          iconBg="#fef3c7" iconColor="#f59e0b"
        />
        <SimpleAdSlots position="top" />
        <GradientGeneratorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Linear</span><span className="j2p-stat-lbl">& Radial</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Custom</span><span className="j2p-stat-lbl">Colors & Stops</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">CSS</span><span className="j2p-stat-lbl">Copy-Ready</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
        <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About gradient-generator">
          <div className="j2p-seo-content">
            <h2 id="about">CSS Gradient Generator — Create Beautiful Gradients Free Online</h2>
            <p>Generate stunning CSS linear and radial gradients. Customize colors, angles and stops. Get copy-paste CSS code instantly for any web project.</p>
            <h3 id="usecases">When to Use gradient-generator</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎨', title: 'Web Backgrounds', description: 'Create vibrant gradient backgrounds for hero sections and landing pages.' },
                { icon: '📱', title: 'App UI', description: 'Build smooth color transitions for mobile app interfaces and splash screens.' },
                { icon: '🌐', title: 'Buttons & CTAs', description: 'Make call-to-action buttons stand out with colorful gradient fills.' },
                { icon: '🖼️', title: 'Social Graphics', description: 'Design eye-catching gradient backgrounds for social media posts.' },
                { icon: '🏷️', title: 'Branding', description: 'Create gradient color schemes that match brand identity guidelines.' },
                { icon: '⚡', title: 'Tailwind CSS', description: 'Generate gradients compatible with Tailwind and other CSS frameworks.' },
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
          title="How to Generate CSS Gradients in 3 Steps"
          subtitle="30 seconds â€” copy-ready CSS code"
          steps={[
            { number: '1', title: 'Pick Your Colors', description: 'Choose start and end colors with the color pickers. Add multiple color stops for complex gradients.' },
            { number: '2', title: 'Set Direction & Angle', description: 'Choose gradient direction or enter a custom angle (0â€“360Â°). Preview updates in real time.' },
            { number: '3', title: 'Copy CSS Code', description: 'Get the generated CSS gradient code. Copy and paste directly into your stylesheet.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Gradient Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Color Tools"
          tools={[
            { name: 'Color Picker', description: 'Pick any color, get HEX/RGB/HSL', slug: 'color-picker' },
            { name: 'Contrast Checker', description: 'Check WCAG color contrast ratio', slug: 'contrast-checker' },
            { name: 'Hex to RGB', description: 'Convert HEX to RGB/HSL instantly', slug: 'hex-to-rgb' },
            { name: 'Color Palette Extractor', description: 'Extract colors from any image', slug: 'color-palette-extractor' },
            { name: 'Color Shades Generator', description: 'Generate tints and shades', slug: 'color-shades-generator' },
            { name: 'Color Harmony Generator', description: 'Create complementary palettes', slug: 'color-harmony-generator' },
          ]}
        />
        <FAQ
          title="CSS Gradient Generator â€” Frequently Asked Questions"
          faqs={[
            { question: 'How do I create a CSS gradient online?', answer: 'Pick colors, set direction/angle, add color stops â€” the CSS code generates live. Copy and paste into your stylesheet.' },
            { question: 'What is a linear gradient in CSS?', answer: 'A linear gradient transitions colors along a straight line. Example: background: linear-gradient(90deg, #ff6b6b, #4ecdc4). Angle controls direction.' },
            { question: 'Is this gradient generator free?', answer: '100% free forever. No account, no watermark, no limits. Generate unlimited CSS gradients.' },
            { question: 'Can I add more than 2 colors?', answer: 'Yes â€” add multiple color stops to create multi-color gradients. Each stop defines a color at a specific position.' },
            { question: 'Do CSS gradients work in all browsers?', answer: 'Yes. Modern gradients work in all browsers â€” Chrome, Firefox, Safari, Edge â€” without vendor prefixes.' },
            { question: 'Difference between linear and radial gradient?', answer: 'Linear gradients flow in a direction (top-to-bottom, diagonal). Radial gradients radiate outward from a center point in circular or elliptical shape.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Design & Utility Tools" subtitle="Color tools, image tools, PDF tools, SEO tools and more. No account, no fees â€” instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
