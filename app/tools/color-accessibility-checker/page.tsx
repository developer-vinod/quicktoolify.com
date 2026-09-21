import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ColorAccessibilityCheckerClient from '@/components/ColorAccessibilityCheckerClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/color-accessibility-checker`

export const metadata: Metadata = {
  title: 'Color Accessibility Checker — WCAG Color Contrast Tool Free Online | QuickToolify',
  description: 'Free Color Accessibility Checker — Test WCAG AA & AAA color contrast compliance instantly. Check text and background colors for accessibility standards. No signup, 100% free.',
  keywords: 'color accessibility checker, WCAG color contrast, accessible color checker, color contrast ratio, WCAG AA AAA compliance, web accessibility color test',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Color Accessibility Checker — WCAG Color Contrast Tool Free Online',
    description: 'Check WCAG AA & AAA color contrast compliance instantly. Ensure your designs are accessible to everyone. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Color%20Accessibility%20Checker&category=Color%20Tools&color=%23ec4899&emoji=%F0%9F%8E%A8', width: 1200, height: 630, alt: 'Color Accessibility Checker — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Color Accessibility Checker Free Online | QuickToolify', description: 'Check WCAG color contrast ratios free. AA and AAA compliance testing instantly. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Color Accessibility Checker', url: TOOL, applicationCategory: 'DesignApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '8100', bestRating: '5', worstRating: '1' }, description: 'Free WCAG color accessibility checker. Test color contrast ratios for AA and AAA compliance. Essential for accessible web design.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'What is WCAG color contrast?', acceptedAnswer: { '@type': 'Answer', text: 'WCAG (Web Content Accessibility Guidelines) defines minimum contrast ratios between text and background colors to ensure readability for people with visual impairments. AA requires 4.5:1, AAA requires 7:1.' } },
    { '@type': 'Question', name: 'What is the minimum contrast ratio for accessibility?', acceptedAnswer: { '@type': 'Answer', text: 'WCAG AA requires 4.5:1 for normal text and 3:1 for large text (18pt+ or 14pt+ bold). WCAG AAA requires 7:1 for normal text and 4.5:1 for large text.' } },
    { '@type': 'Question', name: 'How do I check color accessibility?', acceptedAnswer: { '@type': 'Answer', text: 'Enter your text color and background color as HEX values. The tool calculates the contrast ratio and shows whether you pass WCAG AA and AAA standards.' } },
    { '@type': 'Question', name: 'Is this color accessibility checker free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no limits. Test unlimited color combinations for WCAG compliance.' } },
    { '@type': 'Question', name: 'What is the difference between WCAG AA and AAA?', acceptedAnswer: { '@type': 'Answer', text: 'AA is the standard level required by most legal guidelines (contrast ratio 4.5:1). AAA is the enhanced level for maximum accessibility (contrast ratio 7:1). Most websites target AA compliance.' } },
    { '@type': 'Question', name: 'Does large text have different contrast requirements?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Large text (18pt or 14pt bold) requires only 3:1 for AA compliance and 4.5:1 for AAA, since larger text is naturally easier to read.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Check Color Accessibility and WCAG Contrast Online Free', totalTime: 'PT30S', step: [{ '@type': 'HowToStep', position: 1, name: 'Enter Text Color', text: 'Input your foreground (text) color as a HEX code using the color picker.' }, { '@type': 'HowToStep', position: 2, name: 'Enter Background Color', text: 'Input your background color as a HEX code using the second color picker.' }, { '@type': 'HowToStep', position: 3, name: 'Check WCAG Results', text: 'Instantly see the contrast ratio and whether your combination passes WCAG AA and AAA standards.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Color Tools', item: `${SITE}/category/color-tools` }, { '@type': 'ListItem', position: 3, name: 'Color Accessibility Checker', item: TOOL }] },
}

export default function ColorAccessibilityCheckerPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="color-tools">
        <ToolHeader
          title="Color Accessibility Checker"
          subtitle="WCAG Color Contrast Tool Free Online"
          description="Check WCAG AA & AAA color contrast compliance instantly. Ensure your text and background color combinations are accessible to everyone. Free, no signup."
          rating={4.9} reviews="8.1K+ Reviews"
          category="Color Tools" categorySlug="color-tools" slug="color-accessibility-checker"
          iconBg="#fef3c7" iconColor="#f59e0b"
        />
        <SimpleAdSlots position="top" />
        <ColorAccessibilityCheckerClient />
        <SimpleAdSlots position="between" />
        <HowItWorks
          title="How to Check Color Accessibility in 3 Steps"
          subtitle="WCAG compliance check in under 30 seconds"
          steps={[
            { number: '1', title: 'Enter Text Color', description: 'Input your foreground (text) color using the color picker or type a HEX code.' },
            { number: '2', title: 'Enter Background Color', description: 'Input your background color using the second color picker or enter the HEX value.' },
            { number: '3', title: 'View WCAG Results', description: 'Instantly see the contrast ratio and pass/fail status for WCAG AA and AAA compliance levels.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Color Accessibility Checker?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Color Tools"
          tools={[
            { name: 'Contrast Checker', description: 'Quick color contrast ratio checker', slug: 'contrast-checker' },
            { name: 'Color Picker', description: 'Pick any color, get HEX/RGB/HSL', slug: 'color-picker' },
            { name: 'Hex to RGB', description: 'Convert HEX to RGB and HSL instantly', slug: 'hex-to-rgb' },
            { name: 'Gradient Generator', description: 'Create CSS gradients with any colors', slug: 'gradient-generator' },
            { name: 'Color Blind Simulator', description: 'Simulate color blindness vision types', slug: 'color-blind-simulator' },
            { name: 'Color Harmony Generator', description: 'Generate complementary color palettes', slug: 'color-harmony-generator' },
          ]}
        />
        <FAQ
          title="Color Accessibility Checker — Frequently Asked Questions"
          faqs={[
            { question: 'What is WCAG color contrast?', answer: 'WCAG defines minimum contrast ratios to ensure text is readable for people with visual impairments. AA requires 4.5:1, AAA requires 7:1 for normal text.' },
            { question: 'What is the minimum contrast ratio for accessibility?', answer: 'WCAG AA requires 4.5:1 for normal text and 3:1 for large text (18pt+). AAA requires 7:1 for normal text.' },
            { question: 'How do I check color accessibility?', answer: 'Enter your text and background colors as HEX values. The tool calculates the ratio and shows WCAG AA/AAA pass/fail results instantly.' },
            { question: 'Is this color accessibility checker free?', answer: '100% free forever. No account, no limits. Test unlimited color combinations.' },
            { question: 'What is the difference between WCAG AA and AAA?', answer: 'AA (4.5:1) is required by most legal guidelines. AAA (7:1) is the enhanced level for maximum accessibility.' },
            { question: 'Does large text have different contrast requirements?', answer: 'Yes. Large text (18pt or 14pt bold) requires only 3:1 for AA and 4.5:1 for AAA compliance.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <CTABanner title="Explore 240+ Free Design & Accessibility Tools" subtitle="Color tools, contrast checkers, image tools and more. No account, no fees — instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
