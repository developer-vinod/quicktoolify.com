import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import RgbToHexClient from './RgbToHexClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/rgb-to-hex`;

export const metadata: Metadata = {
  title: 'RGB to HEX Converter - Convert RGB Color to HEX Free Online | QuickToolify',
  description: 'âœ… RGB to HEX Converter Free Online: Convert RGB color values to HEX code instantly. Free online RGB to HEX converter with sliders and color picker. Get HSL too. No signup required, 100% free.',
  keywords: [
    'rgb to hex',
    'rgb to hex converter',
    'convert rgb to hex',
    'rgb color to hex',
    'rgb hex converter online free',
    'quicktoolify rgb to hex'
  ].join(', '),
  alternates: { canonical: TOOL },
  openGraph: { title: 'RGB to HEX Converter Free Online | QuickToolify', description: 'âœ… Convert RGB to HEX with sliders and color picker. Get HSL too. Free, no signup.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=RGB%20to%20HEX%20Converter&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8', width: 1200, height: 630, alt: 'RGB to HEX Converter â€” Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'RGB to HEX Converter Free Online | QuickToolify', description: 'âœ… Convert RGB colors to HEX instantly. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'How do I convert RGB to HEX?', answer: 'Use the sliders to set your R, G, B values (0-255), or type them in the number inputs. The HEX code updates instantly. You can also use the color picker to select a color visually.' },
  { question: 'What is the RGB to HEX formula?', answer: 'Convert each RGB value to a 2-digit hexadecimal number. Example: RGB(79, 70, 229) â†’ 79=4F, 70=46, 229=E5 â†’ #4F46E5.' },
  { question: 'Can I use the color picker instead of entering values?', answer: 'Yes! Click the color swatch to open the color picker and select any color. The RGB sliders and HEX output update automatically.' },
  { question: 'Do I also get HSL output?', answer: 'Yes! Our converter shows HEX, RGB, and HSL all together so you have all the color formats you need in one place.' },
  { question: 'What is the difference between RGB and HEX?', answer: 'RGB uses three decimal numbers (0-255) for Red, Green, Blue. HEX represents the same values in base-16 (hexadecimal). Both are widely used in CSS and web design.' },
  { question: 'Is this free?', answer: 'Yes, 100% free forever. No signup, no account required.' },
  { question: 'Does it work for RGBA (with alpha)?', answer: 'This tool converts RGB to HEX. For RGBA with transparency, use the format rgba(r,g,b,a) in CSS directly. Hex with alpha uses 8-digit codes (#RRGGBBAA).' },
  { question: 'Is my data private?', answer: 'Yes. All conversion happens in your browser. Nothing is ever sent to any server.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'RGB to HEX Converter', applicationCategory: 'DesignApplication', operatingSystem: 'Web', url: TOOL, description: 'Convert RGB color values to HEX codes with sliders and color picker.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7280', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Color Tools', item: `${SITE}/category/color-tools` }, { '@type': 'ListItem', position: 3, name: 'RGB to HEX', item: TOOL }] },
];


const _howToSchema_rgb_to_hex = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use RGB to HEX Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the RGB to HEX Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/rgb-to-hex' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the RGB to HEX Converter requires.", url: 'https://www.quicktoolify.com/tools/rgb-to-hex' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/rgb-to-hex' }
  ],
};

export default function RgbToHexPage() {
  return (
    <>>
      <GlobalAds />
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="color-tools">
        <ToolHeader slug="rgb-to-hex" title="RGB to HEX Converter" subtitle="Convert RGB Color Values to HEX Code Instantly   â€“   Free Online" description="Use sliders or type RGB values to get the HEX code instantly. Also shows HSL. Visual color picker included." rating={4.8} reviews="7.3K+ Reviews" category="Color Tools" categorySlug="color-tools" iconBg="#fef3c7" iconColor="#f59e0b" />
        <SimpleAdSlots position="top" />
        <RgbToHexClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">RGB</span><span className="j2p-stat-lbl">→ HEX</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">HSL</span><span className="j2p-stat-lbl">Output</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Color</span><span className="j2p-stat-lbl">Preview</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
        <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About rgb-to-hex">
          <div className="j2p-seo-content">
            <h2 id="about">RGB to HEX Converter — Convert RGB Colors to HEX Code Free Online</h2>
            <p>Convert RGB color values to HEX codes and HSL instantly. Enter R, G, B (0-255) and get the HEX code ready for CSS, HTML and design tools.</p>
            <h3 id="usecases">When to Use rgb-to-hex</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🌐', title: 'Web Dev', description: 'Convert Photoshop RGB colors to HEX for CSS stylesheets.' },
                { icon: '🎨', title: 'Design', description: 'Convert between RGB (Photoshop) and HEX (Figma/Sketch) formats.' },
                { icon: '📱', title: 'Cross-Platform', description: 'Convert iOS/Android RGB to HEX for web consistency.' },
                { icon: '💡', title: 'Exploration', description: 'Experiment with RGB values to create custom colors.' },
                { icon: '📊', title: 'Branding', description: 'Convert brand RGB specifications to HEX for web implementation.' },
                { icon: '🔧', title: 'HTML', description: 'Get HEX values for hardcoding in HTML bgcolor and border-color attributes.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks title="How to Convert RGB to HEX" subtitle="3 steps, under 5 seconds" steps={[{ number: '1', title: 'Set RGB Values', description: 'Use the sliders or type R, G, B values (0-255 each).' }, { number: '2', title: 'View HEX Output', description: 'Get the HEX code and HSL values instantly in real-time.' }, { number: '3', title: 'Copy Result', description: 'Click Copy next to any format and paste into your project.' }]} />
        <WhyChoose title="Why Choose QuickToolify RGB Converter?" />
        <SimpleAdSlots position="middle" />
        <FAQ title="RGB to HEX Converter   â€“   FAQ" faqs={faqs} />
        <RelatedTools title="More Free Color Tools" tools={[{ name: 'HEX to RGB Converter', description: 'Convert HEX color codes to RGB and HSL', slug: 'hex-to-rgb' }, { name: 'Color Picker', description: 'Pick any color and get all formats', slug: 'color-picker' }, { name: 'Color Contrast Checker', description: 'Check WCAG accessibility contrast ratio', slug: 'contrast-checker' }, { name: 'Color Palette Generator', description: 'Generate beautiful color palettes', slug: 'palette-generator' }, { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' }, { name: 'WebP Converter', description: 'Convert images to WebP format', slug: 'webp-converter' }]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Design & Developer Tools" subtitle="Color tools, image editors, PDF tools and more. No signup needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  );
}
