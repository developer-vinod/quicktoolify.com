import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import ContrastCheckerClient from './contrastcheckerclient'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Free WCAG Color Contrast Checker - Accessibility Complian... | QuickToolify',
  description: 'Check color contrast ratio for WCAG compliance. Ensure your website meets AA and AAA accessibility standards instantly.',
  keywords: 'color contrast checker, wcag compliance, accessibility checker, color contrast ratio, wcag aa aaa',
  openGraph: {
    title: 'Free Color Contrast Checker',
    description: 'Check WCAG color contrast compliance for accessible web design.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/contrast-checker',
  },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Color Contrast Checker',
  description: 'Free online tool to check color contrast ratios and ensure WCAG accessibility compliance.',
  url: 'https://www.quicktoolify.com/tools/contrast-checker',
  applicationCategory: 'DesignApplication',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '5280',
  },
}

const howItWorksSteps = [
  {
    number: '1',
    title: 'Select Colors',
    description: 'Choose your background and text colors using the color pickers.',
  },
  {
    number: '2',
    title: 'Check Ratio',
    description: 'The contrast ratio is calculated automatically in real-time.',
  },
  {
    number: '3',
    title: 'Verify Compliance',
    description: 'Check if colors meet WCAG AA and AAA accessibility standards.',
  },
]

const faqItems = [
  {
    question: 'What is WCAG contrast compliance?',
    answer:
      'WCAG (Web Content Accessibility Guidelines) defines minimum contrast ratios to ensure text is readable for people with low vision or color blindness.',
  },
  {
    question: 'What is the difference between AA and AAA?',
    answer:
      'AA requires a contrast ratio of 4.5:1 for normal text (minimum standard). AAA requires 7:1 for enhanced accessibility. A Large text needs only 3:1.',
  },
  {
    question: 'Why is color contrast important?',
    answer:
      'Proper contrast ensures website content is readable for everyone, including people with visual impairments, color blindness, and users on mobile devices.',
  },
  {
    question: 'Is this tool free?',
    answer:
      'Yes, absolutely free! No sign-up, no login, no hidden costs. Check unlimited color combinations.',
  },
  {
    question: 'Does it work for all color types?',
    answer:
      'Yes, our tool supports HEX color codes. You can paste any hex color or use the color picker to select colors.',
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
        title="Color Contrast Checker"
        subtitle="Verify WCAG AA and AAA accessibility compliance instantly"
        description="Check color contrast ratios to ensure your website meets WCAG accessibility standards for inclusive design."
        rating={4.8}
        reviews="5280"
        category="Color Tools"
        categorySlug="color-tools"
        slug="contrast-checker"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
      <SimpleAdSlots position="top" />
      <ContrastCheckerClient />
      <SimpleAdSlots position="between" />

      <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Why Check Color Contrast?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>♿ Accessibility</h3>
            <p>Ensure your website is usable by people with low vision and color blindness.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>⚖️ Legal Compliance</h3>
            <p>Meet WCAG 2.1 standards required by law in many jurisdictions.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🎨 Better Design</h3>
            <p>Improve readability and user experience for all visitors.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Color Contrast   –   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Color Picker', description: 'Pick and analyze colors', slug: 'color-picker' }, { name: 'RGB to Hex', description: 'Convert RGB to HEX', slug: 'rgb-to-hex' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner title="Make Your Website Accessible" subtitle="Check color contrast and ensure WCAG compliance instantly!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  )
}
