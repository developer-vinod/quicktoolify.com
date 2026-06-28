import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import ColorPickerClient from './colorpickerclient'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Free Online Color Picker - HEX, RGB, HSL Color Tool | QuickToolify',
  description: '✅ Free Online Color Picker: Pick and convert colors with our free online color picker. Get HEX, RGB, and HSL color codes. Use eyedropper tool or color wheel for instant color selection. No signup, 100% free.',
  keywords: [
    'color picker',
    'hex color',
    'rgb color',
    'hsl color',
    'eyedropper tool',
    'color converter',
    'color codes',
    'quicktoolify color picker'
  ].join(', '),
  openGraph: {
    title: 'Free Online Color Picker Tool | QuickToolify',
    description: '✅ Pick colors and get HEX, RGB, and HSL codes instantly with our free online color picker. Free, no signup.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/color-picker',
    images: [{ url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png', width: 1200, height: 630, alt: 'Free Online Color Picker - Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Online Color Picker Tool | QuickToolify',
    description: '✅ Pick colors and get HEX, RGB, and HSL codes instantly with our free online color picker. Free, no signup.',
    images: ['https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png'],
  },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Color Picker',
  description: 'Free online color picker tool to select colors and get HEX, RGB, and HSL color codes.',
  url: 'https://www.quicktoolify.com/tools/color-picker',
  applicationCategory: 'Utility',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.7',
    ratingCount: '4320',
  },
}

const howItWorksSteps = [
  {
    number: '1',
    title: 'Select Color',
    description: 'Click the color input button to pick a color from the color palette.',
  },
  {
    number: '2',
    title: 'Use Eyedropper',
    description: 'Or use the eyedropper tool to pick colors from anywhere on your screen.',
  },
  {
    number: '3',
    title: 'Copy Code',
    description: 'Get the color in HEX, RGB, or HSL format and copy it with one click.',
  },
]

const faqItems = [
  {
    question: 'What color formats does the picker support?',
    answer:
      'Our color picker supports HEX (#RRGGBB), RGB (R, G, B), and HSL (Hue, Saturation, Lightness) color formats for maximum flexibility.',
  },
  {
    question: 'Can I use the eyedropper tool?',
    answer:
      'Yes, if your browser supports the EyeDropper API, you can use the eyedropper tool to pick colors from anywhere on your screen.',
  },
  {
    question: 'How do I copy the color code?',
    answer:
      'Simply click the Copy button next to any color format (HEX, RGB, or HSL) to copy it to your clipboard instantly.',
  },
  {
    question: 'Is the color picker free?',
    answer:
      'Yes, absolutely! Our color picker tool is completely free with no registration or login required.',
  },
  {
    question: 'Which browsers support the eyedropper?',
    answer:
      'The eyedropper API is supported in modern browsers like Chrome 95+, Edge 95+, and Opera 81+. On other browsers, use the color input instead.',
  },
]

export default function Page() {
  return (
    <ToolLayout activeCategorySlug="color-tools">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appSchema),
        }}
      />
      <ToolHeader
        title="Color Picker Tool"
        subtitle="Pick colors and get HEX, RGB, HSL codes instantly"
        description="Pick colors easily with eyedropper and color wheel. Get HEX, RGB, and HSL codes."
        rating={4.7}
        reviews="4320"
        category="Color Tools"
        categorySlug="color-tools"
        slug="color-picker"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
      <SimpleAdSlots position="top" />
      <ColorPickerClient />
      <SimpleAdSlots position="between" />

      <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Why Use Our Color Picker?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🎨 Multiple Formats</h3>
            <p>Get colors in HEX, RGB, and HSL formats for web design, development, and graphics work.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🎯 Eyedropper Tool</h3>
            <p>Use the browser eyedropper to pick colors directly from any website or image on screen.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>📋 Quick Copy</h3>
            <p>One-click copying to clipboard. Perfect for designers, developers, and content creators.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Color Picker   –   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Color Converter', description: 'Convert color formats', slug: 'color-picker' }, { name: 'Gradient Generator', description: 'Create beautiful gradients', slug: 'color-picker' }]} />
      <CTABanner title="Pick Colors in Seconds" subtitle="Get HEX, RGB, and HSL codes instantly!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  )
}
