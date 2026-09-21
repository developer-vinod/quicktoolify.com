import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import RandomAddressClient from './RandomAddressClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/random-address-generator`

export const metadata: Metadata = {
  title: 'Random Address Generator — Fake Address for Testing Free | QuickToolify',
  description: 'Generate realistic fake random addresses for testing, forms, and development. US, UK, Canada, and more. Free random address generator — no signup required.',
  keywords: 'random address generator, fake address generator, generate fake address online free, test address generator, dummy address generator',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Random Address Generator — Fake Address for Testing Free',
    description: 'Generate realistic fake addresses for testing. Multiple countries. Free, no signup.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Random%20Address%20Generator&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2', width: 1200, height: 630, alt: 'Random Address Generator — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Random Address Generator — Free Online', description: 'Generate fake addresses for testing. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=Random%20Address%20Generator&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'What is a random address generator used for?', answer: 'It generates fake but realistic-looking addresses for software testing, filling out forms, UI mockups, and development work where real addresses are not needed.' },
  { question: 'Are the generated addresses real?', answer: 'No. All addresses are randomly generated and do not correspond to real residences. They are for testing and development purposes only.' },
  { question: 'Which countries are supported?', answer: 'The tool generates addresses for the US, UK, Canada, and Australia with country-appropriate formats, states/provinces, and postal codes.' },
  { question: 'Can I generate multiple addresses at once?', answer: 'Yes. Set the quantity (up to 50) and the tool generates that many unique addresses at once.' },
  { question: 'What information is included in each address?', answer: 'Each address includes a street number, street name, city, state/province, zip/postal code, and country.' },
  { question: 'Can I copy the addresses?', answer: 'Yes. Copy individual fields or the full formatted address with a single click.' },
  { question: 'Is this tool free?', answer: '100% free — no signup, no account, no limits.' },
  { question: 'Can I use these addresses for payment testing?', answer: 'For payment gateway testing, use the test addresses provided by your payment provider (like Stripe test cards). These addresses are better suited for UI and form testing.' },
]

const steps = [
  { number: '01', title: 'Select Country', description: 'Choose US, UK, Canada, or Australia to get country-appropriate address formats.' },
  { number: '02', title: 'Set Quantity', description: 'Choose how many addresses to generate (1–50).' },
  { number: '03', title: 'Generate & Copy', description: 'Click Generate and copy individual fields or the full address with one click.' },
]

const features = [
  { title: 'Multiple Countries', description: 'US, UK, Canada, Australia with correct formats and postal codes.' },
  { title: 'Bulk Generation', description: 'Generate up to 50 addresses at once.' },
  { title: 'Realistic Data', description: 'Plausible street names, cities, states, and zip codes.' },
  { title: 'Copy Any Field', description: 'Copy street, city, state, zip individually or the full address.' },
  { title: 'JSON Export', description: 'Export all addresses as JSON for use in test scripts.' },
  { title: 'Free Forever', description: 'No account needed, unlimited generation.' },
]

const relatedTools = [
  { name: 'Random Name Picker', slug: 'random-name-picker', description: 'Pick random names from a list.', category: 'Random Tools' },
  { name: 'Random String Generator', slug: 'random-string-generator', description: 'Generate random strings and passwords.', category: 'Random Tools' },
  { name: 'Random Team Generator', slug: 'random-team-generator', description: 'Split people into random teams.', category: 'Random Tools' },
  { name: 'Random Color Generator', slug: 'random-color-generator-palette', description: 'Generate random color palettes.', category: 'Random Tools' },
  { name: 'File Metadata Extractor', slug: 'file-metadata-extractor', description: 'Extract metadata from files.', category: 'File Tools' },
  { name: 'JWT Decoder', slug: 'jwt-decoder', description: 'Decode JWT tokens instantly.', category: 'Developer Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Random Address Generator', url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser',
    description: 'Free random address generator for testing and development. Generate realistic fake addresses for US, UK, Canada, and Australia. Bulk generation and JSON export.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '3800', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Generate a Fake Address Online Free', totalTime: 'PT5S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Random Tools', item: `${SITE}/category/random-tools` },
      { '@type': 'ListItem', position: 3, name: 'Random Address Generator', item: TOOL },
    ],
  },
}

export default function RandomAddressGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="random-tools">
        <ToolHeader
          title="Random Address Generator — Fake Addresses for Testing Free"
          subtitle="Generate realistic fake addresses for development and testing"
          description="US, UK, Canada, and Australia address formats. Bulk generate, copy, or export as JSON. Free, no signup."
          rating={4.7} reviews="3.8K+ Reviews"
          category="Random Tools" categorySlug="random-tools"
          slug="random-address-generator" iconBg="#f0f9ff" iconColor="#0284c7"
        />
        <SimpleAdSlots position="top" />
        <RandomAddressClient />
        <SimpleAdSlots position="between" />
        <HowItWorks steps={steps} />
        <SimpleAdSlots position="middle" />

        <WhyChoose title="Why Choose Random Address Generator" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
