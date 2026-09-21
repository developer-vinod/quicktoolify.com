import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import YamlParserClient from '@/components/yamlparserclient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/yaml-parser`

export const metadata: Metadata = {
  title: 'YAML Parser & Validator — Parse & Validate YAML Free Online | QuickToolify',
  description: 'Free YAML Parser Online — Parse, validate and convert YAML to JSON. Syntax highlighting, error detection, instant results. No signup, 100% free.',
  keywords: 'yaml parser, yaml validator online, parse yaml free, yaml to json, validate yaml, yaml checker, yaml formatter online',
  alternates: { canonical: TOOL },
  openGraph: { title: 'YAML Parser & Validator — Parse YAML Free Online', description: 'Parse, validate and convert YAML to JSON. Syntax errors detected instantly. Free, no signup.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=YAML%20Parser%20%26%20Validator&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'YAML Parser & Validator — Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'YAML Parser Free Online | QuickToolify', description: 'Parse and validate YAML. Convert to JSON. Error detection. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'YAML Parser & Validator', url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7800', bestRating: '5', worstRating: '1' } },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I validate YAML online?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your YAML into the editor and click Parse/Validate. The tool instantly detects syntax errors with line numbers and descriptions.' } },
    { '@type': 'Question', name: 'Can I convert YAML to JSON?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — the YAML parser can convert valid YAML to JSON output. Use the Convert to JSON option after parsing.' } },
    { '@type': 'Question', name: 'What YAML versions are supported?', acceptedAnswer: { '@type': 'Answer', text: 'YAML 1.1 and 1.2 are both supported. Used in Kubernetes configs, Docker Compose, GitHub Actions, CI/CD pipelines and more.' } },
    { '@type': 'Question', name: 'What common YAML errors does this detect?', acceptedAnswer: { '@type': 'Answer', text: 'Indentation errors, missing colons, incorrect data types, duplicate keys, unterminated strings and invalid anchor references.' } },
    { '@type': 'Question', name: 'Is this YAML parser free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no file size limits, all processing in browser.' } },
    { '@type': 'Question', name: 'Does processing happen in the browser?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — all YAML parsing runs in your browser. Your YAML code is never sent to any server. Completely private.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Parse and Validate YAML Online', totalTime: 'PT15S', step: [{ '@type': 'HowToStep', position: 1, name: 'Paste YAML', text: 'Paste your YAML configuration or data into the editor.' }, { '@type': 'HowToStep', position: 2, name: 'Click Parse', text: 'Press Parse YAML to validate syntax and detect errors with line numbers.' }, { '@type': 'HowToStep', position: 3, name: 'View Result or Export', text: 'See the parsed structure or export as JSON for further processing.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` }, { '@type': 'ListItem', position: 3, name: 'YAML Parser', item: TOOL }] },
}

export default function YamlParserPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader title="YAML Parser & Validator" subtitle="Parse & Validate YAML Free Online" description="Parse, validate and convert YAML to JSON. Instant syntax error detection with line numbers. Used for Kubernetes, Docker, GitHub Actions configs. No signup, 100% free." rating={4.8} reviews="7.8K+ Reviews" category="Developer Tools" categorySlug="developer-tools" slug="yaml-parser" iconBg="#dbeafe" iconColor="#2563eb" />
        <SimpleAdSlots position="top" />
        <YamlParserClient />
        <SimpleAdSlots position="between" />
        <HowItWorks title="How to Parse YAML in 3 Steps" subtitle="Instant — error detection with line numbers" steps={[{ number: '1', title: 'Paste YAML', description: 'Paste your YAML configuration, Docker Compose, K8s manifest or any YAML data.' }, { number: '2', title: 'Click Parse', description: 'Press Parse YAML. Instant syntax validation with line-by-line error detection.' }, { number: '3', title: 'View Result', description: 'See the parsed structure as a tree or convert to JSON output.' }]} />
        <WhyChoose title="Why Use QuickToolify YAML Parser?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Developer Tools" tools={[{ name: 'JSON Formatter', description: 'Format and validate JSON', slug: 'json-formatter' }, { name: 'XML to JSON', description: 'Convert XML to JSON format', slug: 'xml-to-json' }, { name: 'YAML to JSON Converter', description: 'Convert YAML to JSON', slug: 'yaml-to-json-converter' }, { name: 'CSV to JSON Converter', description: 'Convert CSV to JSON', slug: 'csv-to-json-converter' }, { name: 'Data Validator', description: 'Validate data formats online', slug: 'data-validator' }, { name: 'Regex Tester', description: 'Test regular expressions', slug: 'regex-tester' }]} />
        <FAQ title="YAML Parser — Frequently Asked Questions" faqs={[{ question: 'How do I validate YAML online?', answer: 'Paste YAML, click Parse. Instantly detects syntax errors with line numbers and descriptions.' }, { question: 'Can I convert YAML to JSON?', answer: 'Yes — convert valid YAML to JSON output. Select Convert to JSON after parsing.' }, { question: 'What YAML versions are supported?', answer: 'YAML 1.1 and 1.2 — used in Kubernetes, Docker Compose, GitHub Actions, CI/CD.' }, { question: 'What errors does it detect?', answer: 'Indentation errors, missing colons, type errors, duplicate keys, invalid anchors.' }, { question: 'Is it free?', answer: '100% free. No account, no size limits.' }, { question: 'Is my code sent to a server?', answer: 'No — all parsing runs in your browser. Your YAML code never leaves your device.' }]} />
        <SimpleAdSlots position="between" />
        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Developer tools, code validators, converters and more — 100% free." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
