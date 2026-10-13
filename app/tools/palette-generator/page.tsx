import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import PaletteGeneratorClient from './PaletteGeneratorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/palette-generator`;

export const metadata: Metadata = {
  title: 'Color Palette Generator   -   Generate Beautiful Color Sc... | QuickToolify',
  description: 'Generate beautiful color palettes online free. Create color schemes for design. Get complementary colors. No signup needed.',
  keywords: 'palette generator, color palette generator, color scheme generator, generate colors free',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Color Palette Generator   -   Free Online | QuickToolify',
    description: 'Generate color palettes instantly. Beautiful schemes for design. Free, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Color%20Palette%20Generator&category=Color+Tools&color=%23ec4899&emoji=%F0%9F%8E%A8`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Color Palette Generator Free | QuickToolify',
    description: 'Generate color palettes and schemes instantly. Free online.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What is a color palette?', answer: 'A set of 5-10 colors that work well together. Used in design, branding, web/app design.' },
  { question: 'What palette types can I generate?', answer: 'Random colors, complementary colors, analogous, triadic, tetradic, monochromatic, and more.' },
  { question: 'Can I customize palettes?', answer: 'Yes, regenerate until you like them, lock colors, or start with a base color.' },
  { question: 'How do I export colors?', answer: 'Copy hex codes, RGB, or HSL values. Download as image or CSS.' },
  { question: 'Are palettes good for branding?', answer: 'Yes, these palettes follow color theory principles for professional branding.' },
  { question: 'What about accessibility?', answer: 'Tool includes contrast checking for accessibility compliance (WCAG).' },
  { question: 'Is this free?', answer: 'Yes, 100% free. No signup, unlimited palette generation.' },
  { question: 'Can I save favorites?', answer: 'Yes, save liked palettes to your browser local storage.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Color Palette Generator',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Generate beautiful color palettes and schemes online free.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '6700', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Color Tools', item: `${SITE}/category/color-tools` },
      { '@type': 'ListItem', position: 3, name: 'Color Palette Generator', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Hex to RGB', slug: 'hex-to-rgb', description: 'Convert hex to RGB.', icon: 'ðŸŽ¨', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'RGB to Hex', slug: 'rgb-to-hex', description: 'Convert RGB to hex.', icon: 'ðŸŽ­', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Color Picker', slug: 'color-picker', description: 'Pick colors from screen.', icon: 'ðŸ–Œï¸', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Color Contrast Checker', slug: 'contrast-checker', description: 'Check contrast ratio.', icon: 'âœ“', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Random Color Generator', slug: 'random-color-generator', description: 'Generate random colors.', icon: 'ðŸŽ²', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Gradient Generator', slug: 'gradient-generator', description: 'Create CSS gradients.', icon: 'ðŸŒˆ', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_palette_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Color Palette Generator Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Color Palette Generator. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/palette-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Color Palette Generator requires.", url: 'https://www.quicktoolify.com/tools/palette-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/palette-generator' }
  ],
};

export default function PaletteGeneratorPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="color-tools">
        <ToolHeader
          slug="palette-generator"
          category="Color Tools"
          categorySlug="color-tools"
          iconBg="#fef3c7"
          iconColor="#f59e0b"
          title="Color Palette Generator"
          subtitle="Generate Beautiful Color Schemes   â€“   Free"
          description="Generate stunning color palettes for your designs. Create color schemes that work harmoniously. Free palette generator, no signup needed."
          rating={4.8}
          reviews="6.7K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <PaletteGeneratorClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">5</span><span className="j2p-stat-lbl">Color Palettes</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Complementary</span><span className="j2p-stat-lbl">Complementary</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">HEX</span><span className="j2p-stat-lbl">& RGB</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About palette-generator">
          <div className="j2p-seo-content">
            <h2 id="about">Color Palette Generator â€” Create Beautiful Color Palettes Free Online</h2>
            <p>Generate beautiful color palettes based on color theory â€” complementary, triadic, analogous and monochromatic. Download as CSS.</p>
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

        <HowItWorks />
        <HowItWorks
          steps={[
            { number: '1', title: 'Generate Palette', description: 'Click to generate new color scheme.' },
            { number: '2', title: 'Customize', description: 'Lock colors or regenerate specific ones.' },
            { number: '3', title: 'Export', description: 'Copy hex codes or download palette.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Palette Generator?"
          features={[
            { title: 'Color Theory', description: 'Harmonious colors based on design principles.' },
            { title: 'Multiple Types', description: 'Random, complementary, triadic, more.' },
            { title: 'Lock & Regenerate', description: 'Keep colors you like, change others.' },
            { title: '100% Free', description: 'No signup, unlimited generations.' },
            { title: 'Easy Export', description: 'Copy hex, RGB, or CSS values.' },
            { title: 'Designer Approved', description: 'Perfect for web, print, UI/UX design.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Color Tools" tools={relatedTools} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
