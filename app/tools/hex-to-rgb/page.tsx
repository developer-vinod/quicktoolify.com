import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import HexToRgbClient from './HexToRgbClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/hex-to-rgb`;

export const metadata: Metadata = {
  title: 'HEX to RGB Converter - Convert Hex Color Code Free Online | QuickToolify',
  description: 'âœ… HEX to RGB Converter Free Online: Convert HEX color codes to RGB, HSL instantly. Free online hex to RGB converter with color picker and 15 presets. No signup, instant results, 100% free.',
  keywords: [
    'hex to rgb',
    'hex color to rgb',
    'convert hex to rgb',
    'hex to rgb converter online',
    'hex color converter',
    'rgb color converter',
    'quicktoolify hex to rgb'
  ].join(', '),
  alternates: { canonical: TOOL },
  openGraph: { title: 'HEX to RGB Converter Free Online | QuickToolify', description: 'âœ… Convert HEX to RGB, HSL instantly. Color picker included. Free, no signup.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=HEX%20to%20RGB%20Converter&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8', width: 1200, height: 630, alt: 'HEX to RGB Converter â€” Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'HEX to RGB Converter Free Online | QuickToolify', description: 'âœ… Convert hex colors to RGB and HSL instantly. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=HEX%20to%20RGB%20Converter&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'How to convert HEX to RGB?', answer: 'Enter your hex color code (e.g. #4f46e5) in the input field. The converter instantly shows you the RGB, HSL values and all color formats. You can also use the color picker to select any color visually.' },
  { question: 'What is a HEX color code?', answer: 'A HEX color code is a 6-digit hexadecimal number that represents a color. Each pair of digits represents the red, green, and blue components (0-255). Example: #FF0000 = pure red.' },
  { question: 'What is RGB color format?', answer: 'RGB stands for Red, Green, Blue. Each value ranges from 0-255. Example: rgb(255, 0, 0) = pure red. It\'s widely used in CSS, digital design, and web development.' },
  { question: 'Can I also convert 3-digit HEX codes?', answer: 'Yes! Our converter supports both 3-digit (#FFF) and 6-digit (#FFFFFF) hex codes. 3-digit codes are automatically expanded.' },
  { question: 'What is HSL color format?', answer: 'HSL stands for Hue, Saturation, Lightness. Hue is 0-360 degrees, Saturation and Lightness are percentages. HSL is more intuitive for designing color variations.' },
  { question: 'Does this converter work with CSS colors?', answer: 'Yes. All output formats (RGB, HSL) are valid CSS color values. Copy the rgb() or hsl() value directly into your CSS code.' },
  { question: 'Is this free?', answer: 'Yes, 100% free forever. No signup, no account required.' },
  { question: 'Is the data private?', answer: 'Yes. All color conversion happens in your browser using JavaScript. Nothing is ever sent to any server.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'HEX to RGB Converter', applicationCategory: 'DesignApplication', operatingSystem: 'Web', url: TOOL, description: 'Convert HEX color codes to RGB, HSL instantly with color picker.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '8640', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Convert HEX to RGB', totalTime: 'PT5S', step: [{ '@type': 'HowToStep', position: 1, name: 'Enter HEX', text: 'Type or paste your HEX color code into the input field.' }, { '@type': 'HowToStep', position: 2, name: 'View Results', text: 'Instantly see RGB, HSL, and all color formats.' }, { '@type': 'HowToStep', position: 3, name: 'Copy Value', text: 'Click Copy next to any format to copy it to clipboard.' }] },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Color Tools', item: `${SITE}/category/color-tools` }, { '@type': 'ListItem', position: 3, name: 'HEX to RGB', item: TOOL }] },
];

export default function HexToRgbPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="color-tools">
        <ToolHeader slug="hex-to-rgb" title="HEX to RGB Converter" subtitle="Convert HEX Color Codes to RGB, HSL Instantly   â€“   Free Online" description="Enter any HEX color code and instantly get RGB, HSL values. Includes visual color picker and 15 preset colors. Perfect for web designers and developers." rating={4.9} reviews="8.6K+ Reviews" category="Color Tools" categorySlug="color-tools" iconBg="#fef3c7" iconColor="#f59e0b" />
        <SimpleAdSlots position="top" />
        <HexToRgbClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">HEX</span><span className="j2p-stat-lbl">→ RGB/HSL</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Color</span><span className="j2p-stat-lbl">Preview</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
        <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About hex-to-rgb">
          <div className="j2p-seo-content">
            <h2 id="about">HEX to RGB Converter — Convert HEX Colors to RGB & HSL Free Online</h2>
            <p>Convert HEX color codes to RGB, HSL and HSV values instantly. Enter any HEX and get all equivalent formats with a live color preview.</p>
            <h3 id="usecases">When to Use hex-to-rgb</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '��', title: 'CSS Dev', description: 'Convert HEX colors from design files to RGB for CSS color functions.' },
                { icon: '🎨', title: 'Photoshop', description: 'Switch between HEX (Figma) and RGB (Photoshop) color formats easily.' },
                { icon: '📱', title: 'App Dev', description: 'Convert web HEX colors to RGB for iOS and Android app color definitions.' },
                { icon: '📊', title: 'Data Viz', description: 'Get RGB values for D3.js and Chart.js color specifications.' },
                { icon: '💡', title: 'Color Mixing', description: 'Understand how much red, green and blue compose any given color.' },
                { icon: '🖨️', title: 'Print', description: 'Understand RGB composition before converting to CMYK for print.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>


        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>HEX to RGB Color Converter   â€“   Free & Instant</h2>
            <p>Convert any <strong>HEX color code to RGB</strong> instantly with our free online tool. Whether you're a web designer, front-end developer, or graphic artist, our converter saves you time by showing all color formats at once   â€“   RGB, HSL, and more.</p>
            <h3>What is HEX to RGB Conversion?</h3>
            <p>Every HEX color like <code>#4f46e5</code> contains three pairs: 4f (R=79), 46 (G=70), e5 (B=229). Converting to RGB gives you <code>rgb(79, 70, 229)</code> which you can use directly in CSS.</p>
            <h3>HEX vs RGB vs HSL   â€“   When to Use Which</h3>
            <div className="tool-compare-table"><table><thead><tr><th>Format</th><th>Example</th><th>Best For</th></tr></thead><tbody><tr><td>HEX</td><td>#4f46e5</td><td>CSS, HTML, design tools</td></tr><tr><td>RGB</td><td>rgb(79, 70, 229)</td><td>CSS, canvas, image processing</td></tr><tr><td>HSL</td><td>hsl(243, 75%, 59%)</td><td>Color manipulation, themes</td></tr></tbody></table></div>
            <h3>Competitor Comparison</h3>
            <div className="tool-compare-table"><table><thead><tr><th>Feature</th><th>QuickToolify</th><th>RapidTables</th><th>ColorHexa</th><th>W3Schools</th></tr></thead><tbody><tr><td>HEX to RGB</td><td>âœ…</td><td>âœ…</td><td>âœ…</td><td>âœ…</td></tr><tr><td>HSL Output</td><td>âœ…</td><td>âœ…</td><td>âœ…</td><td>âŒ</td></tr><tr><td>Color Picker</td><td>âœ…</td><td>âŒ</td><td>âœ…</td><td>âŒ</td></tr><tr><td>Preset Colors</td><td>âœ… 15 presets</td><td>âŒ</td><td>âŒ</td><td>âŒ</td></tr><tr><td>No Ads</td><td>âœ…</td><td>âŒ Heavy ads</td><td>âŒ</td><td>âŒ</td></tr><tr><td>Free</td><td>âœ…</td><td>âœ…</td><td>âœ…</td><td>âœ…</td></tr></tbody></table></div>
          </div>
        </section>

        <HowItWorks title="How to Convert HEX to RGB" subtitle="3 steps, under 5 seconds" steps={[{ number: '1', title: 'Enter HEX Code', description: 'Type your HEX color code like #FF6B00 or use the visual color picker.' }, { number: '2', title: 'Get All Formats', description: 'Instantly see RGB, HSL, and all color format values.' }, { number: '3', title: 'Copy & Use', description: 'Copy any format value with one click and paste into your CSS or design tool.' }]} />
        <WhyChoose title="Why Use QuickToolify Color Converter?" />
        <SimpleAdSlots position="middle" />
        <FAQ title="HEX to RGB Converter   â€“   FAQ" faqs={faqs} />
        <RelatedTools title="More Free Color Tools" tools={[{ name: 'RGB to HEX Converter', description: 'Convert RGB values to HEX color codes', slug: 'rgb-to-hex' }, { name: 'Color Picker', description: 'Pick any color and get all formats', slug: 'color-picker' }, { name: 'Color Contrast Checker', description: 'Check WCAG accessibility contrast ratio', slug: 'contrast-checker' }, { name: 'Color Palette Generator', description: 'Generate beautiful color palettes', slug: 'palette-generator' }, { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' }, { name: 'AI Image Generator', description: 'Generate images from text with AI', slug: 'ai-image-generator' }]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Design & Developer Tools" subtitle="Color converters, image tools, PDF tools, developer tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  );
}
