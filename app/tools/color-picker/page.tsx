import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import ColorPickerClient from './colorpickerclient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/color-picker`

export const metadata: Metadata = {
  title: 'Color Picker â€” Free Online HEX, RGB & HSL Color Tool | QuickToolify',
  description: 'âœ… Free Online Color Picker: Pick colors and get HEX, RGB, HSL codes instantly. Use eyedropper tool or color wheel. No signup, no watermark, 100% free forever. Best free color picker for designers and developers.',
  keywords: [
    'color picker',
    'color picker online free',
    'hex color picker',
    'rgb color picker',
    'hsl color picker',
    'eyedropper tool online',
    'color converter online',
    'color codes generator',
    'online color picker free',
    'color picker tool for designers',
    'color picker no signup',
    'pick color from screen',
    'color picker for web design',
    'quicktoolify color picker',
  ].join(', '),
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Color Picker â€” Free Online HEX, RGB & HSL Color Tool | QuickToolify',
    description: 'âœ… Pick colors and get HEX, RGB, and HSL codes instantly with our free online color picker. Eyedropper tool included. No signup, 100% free.',
    type: 'website',
    url: TOOL,
    siteName: 'QuickToolify',
    locale: 'en_US',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Color%20Picker&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8', width: 1200, height: 630, alt: 'Color Picker â€” Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Color Picker â€” Free Online HEX, RGB & HSL Color Tool | QuickToolify',
    description: 'âœ… Pick colors and get HEX, RGB, and HSL codes instantly. Eyedropper tool included. No signup, 100% free.',
    images: ['https://www.quicktoolify.com/api/og?title=Color%20Picker&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Color Picker',
  description: 'Free online color picker tool to select colors and get HEX, RGB, and HSL color codes instantly. Eyedropper tool, color wheel and history included.',
  url: TOOL,
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7640', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What color formats does the color picker support?', acceptedAnswer: { '@type': 'Answer', text: 'Our color picker supports HEX (#RRGGBB), RGB (R, G, B), and HSL (Hue, Saturation, Lightness) formats. Copy any format with one click for web design, CSS, and graphics work.' } },
    { '@type': 'Question', name: 'Can I use the eyedropper to pick a color from my screen?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! If your browser supports the EyeDropper API (Chrome 95+, Edge 95+, Opera 81+), you can click the eyedropper button and pick any color from anywhere on your screen â€” including images, websites, and other apps.' } },
    { '@type': 'Question', name: 'How do I convert a HEX color to RGB?', acceptedAnswer: { '@type': 'Answer', text: 'Pick your color using the color wheel or enter a HEX code, and our tool instantly shows the equivalent RGB and HSL values side-by-side. No manual conversion needed.' } },
    { '@type': 'Question', name: 'Is the color picker free to use?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free. No account, no signup, no limits. Pick as many colors as you need â€” 100% free forever.' } },
    { '@type': 'Question', name: 'Which browsers support the eyedropper tool?', acceptedAnswer: { '@type': 'Answer', text: 'The eyedropper API works in Chrome 95+, Edge 95+, and Opera 81+. In other browsers (Safari, Firefox), use the color input wheel to select colors instead.' } },
    { '@type': 'Question', name: 'Can I use this color picker for web design and CSS?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. The HEX and RGB values output exactly what CSS needs. Copy HEX for hex color properties, RGB for rgba(), or HSL for hsl() functions. Perfect for Tailwind, Bootstrap, and custom CSS.' } },
    { '@type': 'Question', name: 'Does the color picker save my picked colors?', acceptedAnswer: { '@type': 'Answer', text: 'All processing happens in your browser. Your selected colors are not sent to any server or stored permanently. The color history is local to your current session only.' } },
    { '@type': 'Question', name: 'How do I get the exact color from an image or logo?', acceptedAnswer: { '@type': 'Answer', text: 'Use the eyedropper tool (Chrome/Edge required) to click on any pixel in an image on screen and get its exact HEX, RGB, and HSL values. Alternatively, try our Color Palette Extractor tool to extract all dominant colors from an image file.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Pick a Color and Get HEX/RGB/HSL Code Free',
  totalTime: 'PT5S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Open Color Picker', text: 'Click the color wheel or input to open the color selector.', url: TOOL },
    { '@type': 'HowToStep', position: 2, name: 'Select Your Color', text: 'Use the color wheel, sliders, or eyedropper to pick any color from the palette or screen.', url: TOOL },
    { '@type': 'HowToStep', position: 3, name: 'Copy Color Code', text: 'Click Copy next to HEX, RGB, or HSL format to copy the code to your clipboard instantly.', url: TOOL },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Color Tools', item: `${SITE}/category/color-tools` },
    { '@type': 'ListItem', position: 3, name: 'Color Picker', item: TOOL },
  ],
}

const faqItems = [
  { question: 'What color formats does the color picker support?', answer: 'HEX (#RRGGBB), RGB (R, G, B), and HSL (Hue, Saturation, Lightness). Copy any format with one click.' },
  { question: 'Can I use the eyedropper to pick a color from my screen?', answer: 'Yes! In Chrome 95+, Edge 95+, and Opera 81+, the eyedropper picks any color from anywhere on screen.' },
  { question: 'How do I convert a HEX color to RGB?', answer: 'Pick your color or enter a HEX code â€” RGB and HSL equivalents are shown instantly. No manual conversion needed.' },
  { question: 'Is the color picker free?', answer: 'Yes, completely free. No account, no signup, no limits. 100% free forever.' },
  { question: 'Which browsers support the eyedropper tool?', answer: 'Chrome 95+, Edge 95+, and Opera 81+. Safari and Firefox users can use the color wheel input instead.' },
  { question: 'Can I use this for CSS and web design?', answer: 'Absolutely. Copy HEX for hex color properties, RGB for rgba(), or HSL for hsl() in CSS, Tailwind, and Bootstrap.' },
  { question: 'Does the color picker save my data?', answer: 'No. Everything runs in your browser. Colors are not sent to any server. 100% private.' },
  { question: 'How do I get the exact color from an image?', answer: 'Use the eyedropper (Chrome/Edge) to click any pixel on screen. Or use our Color Palette Extractor to extract all dominant colors from an uploaded image.' },
]

export default function ColorPickerPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="color-tools">
        <ToolHeader
          title="Color Picker â€” Free Online HEX, RGB & HSL Tool"
          subtitle="Pick colors and get HEX, RGB, HSL codes instantly. Eyedropper tool included."
          description="Free online color picker for designers and developers. Get exact color codes in HEX, RGB and HSL. No signup, no watermark, 100% free."
          rating={4.8}
          reviews="7.6K+ Reviews"
          category="Color Tools"
          categorySlug="color-tools"
          slug="color-picker"
          iconBg="#fce7f3"
          iconColor="#ec4899"
        />
        <SimpleAdSlots position="top" />
        <ColorPickerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">HEX/RGB/HSL</span><span className="j2p-stat-lbl">HEX/RGB/HSL</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Screen</span><span className="j2p-stat-lbl">Picker</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Live</span><span className="j2p-stat-lbl">Preview</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About color-picker">
          <div className="j2p-seo-content">
            <h2 id="about">Color Picker â€” Pick Any Color Get HEX RGB HSL Free Online</h2>
            <p>Pick any color and get HEX, RGB, HSL and HSV values instantly. Screen color picker, color wheel and manual input supported.</p>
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

                <section className="j2p-seo-section" aria-label="About Color Picker">
          <div className="j2p-seo-content">
            <h2>Free Online Color Picker â€” HEX, RGB & HSL Color Codes</h2>
            <p>
              QuickToolify&apos;s <strong>free color picker</strong> lets you select any color and instantly get its <strong>HEX, RGB, and HSL</strong> values.
              Whether you&apos;re a web designer writing CSS, a developer building UI components, or a graphic artist matching brand colors,
              this tool delivers exact color codes in seconds â€” no signup, no limits, 100% free.
            </p>

            <h3>When to Use an Online Color Picker</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'ðŸŽ¨', title: 'Web Design & CSS', description: 'Get exact HEX or RGB values for CSS color properties, Tailwind config, or Bootstrap themes.' },
                { icon: 'ðŸ–¼ï¸', title: 'Brand Color Matching', description: 'Use the eyedropper to capture exact colors from logos, mockups, and brand assets.' },
                { icon: 'ðŸ“±', title: 'UI/UX Development', description: 'Pick precise colors for mobile app interfaces, dark mode palettes, and design systems.' },
                { icon: 'ðŸŽ­', title: 'Digital Art', description: 'Get exact color codes from reference images to recreate in Photoshop, Figma, or Canva.' },
                { icon: 'ðŸ“Š', title: 'Data Visualization', description: 'Pick accessible, readable colors for charts, graphs, and infographics.' },
                { icon: 'âœï¸', title: 'Content Creation', description: 'Match colors from inspiration images for social media posts, thumbnails, and banners.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>

            <h3>QuickToolify Color Picker vs Alternatives</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify â­</div>
                <div role="columnheader">htmlcolorcodes.com</div>
                <div role="columnheader">w3schools</div>
                <div role="columnheader">colorpicker.me</div>
              </div>
              {[
                ['HEX + RGB + HSL output', 'âœ… All three', 'âœ…', 'âš ï¸ Basic', 'âœ…'],
                ['Eyedropper (screen pick)', 'âœ… Supported', 'âŒ', 'âŒ', 'âŒ'],
                ['No Signup Required', 'âœ…', 'âœ…', 'âœ…', 'âœ…'],
                ['100% Free Forever', 'âœ…', 'âœ…', 'âœ…', 'âš ï¸ Ads-heavy'],
                ['Mobile Friendly', 'âœ… Fully responsive', 'âš ï¸', 'âœ…', 'âš ï¸'],
                ['Related color tools', 'âœ… 14+ tools', 'âŒ', 'âŒ', 'âŒ'],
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

        <HowItWorks
          title="How to Pick a Color in 3 Steps"
          subtitle="Get your HEX, RGB or HSL code in seconds â€” completely free"
          steps={[
            { number: '1', title: 'Open Color Picker', description: 'Click the color wheel or use the eyedropper tool to select any color from your screen or palette.' },
            { number: '2', title: 'Select Your Color', description: 'Use sliders, color wheel, or type in a HEX/RGB value to fine-tune to the exact shade you need.' },
            { number: '3', title: 'Copy Color Code', description: 'Click Copy next to HEX, RGB, or HSL format. Ready to paste directly into CSS, Figma, or any design tool.' },
          ]}
        />

        <WhyChoose
          title="Why Use QuickToolify Color Picker?"
          features={[
            { title: 'Three Formats Instantly', description: 'Get HEX, RGB, and HSL codes simultaneously â€” no switching between tools or manual conversion.' },
            { title: 'Screen Eyedropper Tool', description: 'Pick any color from anywhere on your screen in Chrome/Edge â€” perfect for brand color matching.' },
            { title: 'No Signup Required', description: 'Open the tool and start picking colors immediately. No account, no email, no friction.' },
            { title: '100% Free Forever', description: 'No daily limits, no premium tier, no credit card. Every feature is free, always.' },
            { title: '100% Private', description: 'All processing runs in your browser. Your color data never leaves your device.' },
            { title: 'Part of 14+ Color Tools', description: 'Also access Gradient Generator, Color Contrast Checker, Palette Generator, and more in one place.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Color Tools"
          tools={[
            { name: 'Hex to RGB Converter', description: 'Convert HEX color codes to RGB & HSL', slug: 'hex-to-rgb' },
            { name: 'RGB to Hex Converter', description: 'Convert RGB values to HEX color code', slug: 'rgb-to-hex' },
            { name: 'Color Contrast Checker', description: 'Check WCAG contrast ratio for accessibility', slug: 'contrast-checker' },
            { name: 'Gradient Generator', description: 'Create stunning CSS gradients', slug: 'gradient-generator' },
            { name: 'Color Palette Generator', description: 'Generate beautiful color palettes', slug: 'palette-generator' },
            { name: 'Color Palette Extractor', description: 'Extract colors from any image', slug: 'color-palette-extractor' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions â€” Color Picker"
          subtitle="Everything about picking colors online free"
          faqs={faqItems}
        />

        {/* Multiplex + In-Article bottom ads */}


        <SimpleAdSlots position="bottom" />


        <CTABanner
          title="Explore 240+ Free AI-Powered Tools"
          subtitle="Color tools, image tools, PDF tools, SEO tools and more. No account needed."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
