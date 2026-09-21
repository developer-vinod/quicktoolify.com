import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ColorNameFinderClient from '@/components/ColorNameFinderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/color-name-finder`

export const metadata: Metadata = {
  title: 'Color Name Finder — Find Color Names by HEX Code Free Online | QuickToolify',
  description: 'Free Color Name Finder — Find the name of any color by HEX code instantly. 1000+ color names in database. Search colors by name, get nearest match. No signup, 100% free.',
  keywords: 'color name finder, what color is this, hex color name, nearest color name, find color name by hex, color name database, color identification',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Color Name Finder — Find Color Names by HEX Code Free Online',
    description: 'Find the name of any color from its HEX code. 1000+ color names. Search by name or HEX. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Color%20Name%20Finder&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8', width: 1200, height: 630, alt: 'Color Name Finder — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Color Name Finder Free Online | QuickToolify', description: 'Find any color name by HEX code free. 1000+ colors. Search by name or code. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Color Name Finder', url: TOOL, applicationCategory: 'DesignApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '6500', bestRating: '5', worstRating: '1' }, description: 'Free color name finder. Identify any color by HEX code or search by name. Database of 1000+ named colors with nearest match algorithm.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I find the name of a color from its HEX code?', acceptedAnswer: { '@type': 'Answer', text: 'Enter the HEX code in the color finder. It searches through 1000+ named colors and returns the closest matching name with the exact HEX code for that named color.' } },
    { '@type': 'Question', name: 'How many color names are in the database?', acceptedAnswer: { '@type': 'Answer', text: 'The database contains 1000+ named colors including CSS standard names, web colors, design system colors, and common color names like "Sky Blue", "Coral", "Lavender" and more.' } },
    { '@type': 'Question', name: 'What if my color doesn\'t have an exact name?', acceptedAnswer: { '@type': 'Answer', text: 'The tool finds the nearest named color using color distance algorithms. It shows the closest match by comparing hue, saturation, and lightness values.' } },
    { '@type': 'Question', name: 'Can I search colors by name?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — type a color name like "blue", "coral", or "lavender" to find matching colors in the database with their HEX codes.' } },
    { '@type': 'Question', name: 'Is the color name finder free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no watermark, no limits. Search unlimited colors.' } },
    { '@type': 'Question', name: 'Where do the color names come from?', acceptedAnswer: { '@type': 'Answer', text: 'Color names come from CSS color standards, HTML named colors, design systems, and widely recognized color naming conventions used in web and graphic design.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Find a Color Name by HEX Code Online Free', totalTime: 'PT15S', step: [{ '@type': 'HowToStep', position: 1, name: 'Enter a HEX Color', text: 'Type a HEX color code (e.g., #FF5733) or use the color picker to select a color.' }, { '@type': 'HowToStep', position: 2, name: 'Search the Database', text: 'The tool instantly searches 1000+ named colors to find the closest match.' }, { '@type': 'HowToStep', position: 3, name: 'Get the Color Name', text: 'See the color name, its exact HEX code, and copy either for use in your project.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Color Tools', item: `${SITE}/category/color-tools` }, { '@type': 'ListItem', position: 3, name: 'Color Name Finder', item: TOOL }] },
}

export default function ColorNameFinderPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="color-tools">
        <ToolHeader
          title="Color Name Finder"
          subtitle="Find Color Names by HEX Code Free Online"
          description="Find the name of any color from its HEX code. 1000+ named colors in database. Search by name or enter HEX to get the nearest color name instantly. Free, no signup."
          rating={4.7} reviews="6.5K+ Reviews"
          category="Color Tools" categorySlug="color-tools" slug="color-name-finder"
          iconBg="#fef3c7" iconColor="#f59e0b"
        />
        <SimpleAdSlots position="top" />
        <ColorNameFinderClient />
        <SimpleAdSlots position="between" />
        <HowItWorks
          title="How to Find a Color Name in 3 Steps"
          subtitle="Identify any color name in under 15 seconds"
          steps={[
            { number: '1', title: 'Enter a HEX Color Code', description: 'Type a HEX code (e.g., #FF5733) or use the color picker to select any color you want to identify.' },
            { number: '2', title: 'Search the Color Database', description: 'The tool instantly searches through 1000+ named colors to find the closest matching name.' },
            { number: '3', title: 'Get the Color Name', description: 'See the color name and its exact HEX code. Copy either value for immediate use in your project.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Color Name Finder?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Color Tools"
          tools={[
            { name: 'Color Picker', description: 'Pick any color, get HEX/RGB/HSL', slug: 'color-picker' },
            { name: 'Hex to RGB', description: 'Convert HEX to RGB/HSL instantly', slug: 'hex-to-rgb' },
            { name: 'RGB to Hex', description: 'Convert RGB values to HEX code', slug: 'rgb-to-hex' },
            { name: 'Color Shades Generator', description: 'Generate tints and shades of any color', slug: 'color-shades-generator' },
            { name: 'Contrast Checker', description: 'Check WCAG color contrast ratios', slug: 'contrast-checker' },
            { name: 'Gradient Generator', description: 'Create CSS gradients with custom colors', slug: 'gradient-generator' },
          ]}
        />
        <FAQ
          title="Color Name Finder — Frequently Asked Questions"
          faqs={[
            { question: 'How do I find the name of a color from its HEX code?', answer: 'Enter the HEX code. The tool searches 1000+ named colors and returns the closest matching name with its exact HEX code.' },
            { question: 'How many color names are in the database?', answer: '1000+ named colors including CSS standards, HTML colors, design system colors, and common names like "Sky Blue", "Coral", and "Lavender".' },
            { question: 'What if my color doesn\'t have an exact name?', answer: 'The tool finds the nearest named color using color distance algorithms comparing hue, saturation, and lightness values.' },
            { question: 'Can I search colors by name?', answer: 'Yes — type a color name like "blue" or "coral" to find matching colors in the database with their HEX codes.' },
            { question: 'Is the color name finder free?', answer: '100% free forever. No account, no watermark, no limits. Search unlimited colors.' },
            { question: 'Where do the color names come from?', answer: 'CSS color standards, HTML named colors, design systems, and widely recognized color naming conventions used in web and graphic design.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <CTABanner title="Explore 240+ Free Color & Design Tools" subtitle="Color name finder, palette generators, contrast checkers and more. No account, no fees." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
