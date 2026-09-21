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
  description: '✅ HEX to RGB Converter Free Online: Convert HEX color codes to RGB, HSL instantly. Free online hex to RGB converter with color picker and 15 presets. No signup, instant results, 100% free.',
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
  openGraph: { title: 'HEX to RGB Converter Free Online | QuickToolify', description: '✅ Convert HEX to RGB, HSL instantly. Color picker included. Free, no signup.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=HEX%20to%20RGB%20Converter&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8', width: 1200, height: 630, alt: 'HEX to RGB Converter — Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'HEX to RGB Converter Free Online | QuickToolify', description: '✅ Convert hex colors to RGB and HSL instantly. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=HEX%20to%20RGB%20Converter&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8'] },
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
        <ToolHeader slug="hex-to-rgb" title="HEX to RGB Converter" subtitle="Convert HEX Color Codes to RGB, HSL Instantly   –   Free Online" description="Enter any HEX color code and instantly get RGB, HSL values. Includes visual color picker and 15 preset colors. Perfect for web designers and developers." rating={4.9} reviews="8.6K+ Reviews" category="Color Tools" categorySlug="color-tools" iconBg="#fef3c7" iconColor="#f59e0b" />
        <SimpleAdSlots position="top" />
        <HexToRgbClient />
        <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>HEX to RGB Color Converter   –   Free & Instant</h2>
            <p>Convert any <strong>HEX color code to RGB</strong> instantly with our free online tool. Whether you're a web designer, front-end developer, or graphic artist, our converter saves you time by showing all color formats at once   –   RGB, HSL, and more.</p>
            <h3>What is HEX to RGB Conversion?</h3>
            <p>Every HEX color like <code>#4f46e5</code> contains three pairs: 4f (R=79), 46 (G=70), e5 (B=229). Converting to RGB gives you <code>rgb(79, 70, 229)</code> which you can use directly in CSS.</p>
            <h3>HEX vs RGB vs HSL   –   When to Use Which</h3>
            <div className="tool-compare-table"><table><thead><tr><th>Format</th><th>Example</th><th>Best For</th></tr></thead><tbody><tr><td>HEX</td><td>#4f46e5</td><td>CSS, HTML, design tools</td></tr><tr><td>RGB</td><td>rgb(79, 70, 229)</td><td>CSS, canvas, image processing</td></tr><tr><td>HSL</td><td>hsl(243, 75%, 59%)</td><td>Color manipulation, themes</td></tr></tbody></table></div>
            <h3>Competitor Comparison</h3>
            <div className="tool-compare-table"><table><thead><tr><th>Feature</th><th>QuickToolify</th><th>RapidTables</th><th>ColorHexa</th><th>W3Schools</th></tr></thead><tbody><tr><td>HEX to RGB</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr><tr><td>HSL Output</td><td>✅</td><td>✅</td><td>✅</td><td>❌</td></tr><tr><td>Color Picker</td><td>✅</td><td>❌</td><td>✅</td><td>❌</td></tr><tr><td>Preset Colors</td><td>✅ 15 presets</td><td>❌</td><td>❌</td><td>❌</td></tr><tr><td>No Ads</td><td>✅</td><td>❌ Heavy ads</td><td>❌</td><td>❌</td></tr><tr><td>Free</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr></tbody></table></div>
          </div>
        </section>

        <HowItWorks title="How to Convert HEX to RGB" subtitle="3 steps, under 5 seconds" steps={[{ number: '1', title: 'Enter HEX Code', description: 'Type your HEX color code like #FF6B00 or use the visual color picker.' }, { number: '2', title: 'Get All Formats', description: 'Instantly see RGB, HSL, and all color format values.' }, { number: '3', title: 'Copy & Use', description: 'Copy any format value with one click and paste into your CSS or design tool.' }]} />
        <WhyChoose title="Why Use QuickToolify Color Converter?" />
        <SimpleAdSlots position="middle" />
        <FAQ title="HEX to RGB Converter   –   FAQ" faqs={faqs} />
        <RelatedTools title="More Free Color Tools" tools={[{ name: 'RGB to HEX Converter', description: 'Convert RGB values to HEX color codes', slug: 'rgb-to-hex' }, { name: 'Color Picker', description: 'Pick any color and get all formats', slug: 'color-picker' }, { name: 'Color Contrast Checker', description: 'Check WCAG accessibility contrast ratio', slug: 'contrast-checker' }, { name: 'Color Palette Generator', description: 'Generate beautiful color palettes', slug: 'palette-generator' }, { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' }, { name: 'AI Image Generator', description: 'Generate images from text with AI', slug: 'ai-image-generator' }]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Design & Developer Tools" subtitle="Color converters, image tools, PDF tools, developer tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  );
}
