import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import DataValidatorClient from '@/components/DataValidatorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/data-validator`

export const metadata: Metadata = {
  title: 'Data Validator — Validate JSON, CSV & Data Formats Free Online | QuickToolify',
  description: 'Free Data Validator — Validate JSON, CSV, email formats, data types and detect missing values online. Check data quality and consistency instantly. No signup, 100% free.',
  keywords: 'data validator online, validate data format, json validator, csv validator, data quality checker, email format validator, data type validation',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Data Validator — Validate JSON, CSV & Data Formats Free Online',
    description: 'Validate JSON, CSV, email formats and data types online. Detect missing values and quality issues instantly. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Data%20Validator&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'Data Validator — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Data Validator Free Online | QuickToolify', description: 'Validate JSON, CSV and data formats free online. Detect errors and missing values instantly. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Data Validator', url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '6800', bestRating: '5', worstRating: '1' }, description: 'Free data validator. Validate CSV data, email formats, data types, and check for missing values. Ensure data quality before import or analysis.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'What types of data can I validate?', acceptedAnswer: { '@type': 'Answer', text: 'The data validator checks email addresses, numeric ranges, string formats, required fields, and CSV structure. It automatically maps field names to appropriate validation rules.' } },
    { '@type': 'Question', name: 'How does the data validator detect errors?', acceptedAnswer: { '@type': 'Answer', text: 'Field names are mapped to validation rules automatically. Email columns get email format validation, age columns get numeric range validation, and required fields are checked for empty values.' } },
    { '@type': 'Question', name: 'Will invalid data be deleted?', acceptedAnswer: { '@type': 'Answer', text: 'No — invalid records are flagged in a validation report but never deleted. You can review the errors and fix them in your source data before importing.' } },
    { '@type': 'Question', name: 'Can I validate large datasets?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — the validator can handle datasets with thousands of rows. Processing time depends on file size and validation complexity, but most datasets process instantly.' } },
    { '@type': 'Question', name: 'Is the data validator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no limits. Validate unlimited datasets.' } },
    { '@type': 'Question', name: 'Is my data kept private?', acceptedAnswer: { '@type': 'Answer', text: 'All validation processing happens in your browser. No data is uploaded to any server, ensuring complete privacy for sensitive datasets.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Validate Data Online Free', totalTime: 'PT30S', step: [{ '@type': 'HowToStep', position: 1, name: 'Upload CSV Data', text: 'Paste CSV data or upload a CSV file into the data validator.' }, { '@type': 'HowToStep', position: 2, name: 'Run Validation', text: 'Click validate to automatically check email formats, numeric ranges, and required fields.' }, { '@type': 'HowToStep', position: 3, name: 'Review Results', text: 'See the validation report showing which rows have errors and what issues were found.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` }, { '@type': 'ListItem', position: 3, name: 'Data Validator', item: TOOL }] },
}

export default function DataValidatorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader
          title="Data Validator"
          subtitle="Validate JSON, CSV & Data Formats Free Online"
          description="Validate JSON, CSV, email formats, data types and check for missing values online. Ensure data quality before import or analysis. Free, no signup."
          rating={4.7} reviews="6.8K+ Reviews"
          category="Developer Tools" categorySlug="developer-tools" slug="data-validator"
          iconBg="#dbeafe" iconColor="#2563eb"
        />
        <SimpleAdSlots position="top" />
        <DataValidatorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">JSON/CSV/XML/YAML</span><span className="j2p-stat-lbl">JSON/CSV/XML/YAML</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Error</span><span className="j2p-stat-lbl">Detection</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Line</span><span className="j2p-stat-lbl">Numbers</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
                <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About data-validator">
          <div className="j2p-seo-content">
            <h2 id="about">Data Validator - Validate JSON CSV XML and YAML Data Free Online</h2>
            <p>Validate JSON, CSV, XML and YAML data formats instantly. Detects syntax errors, structural issues and formatting problems with precise line-by-line error reporting.</p>
            <h3 id="usecases">Common Use Cases</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'API Development', description: 'Validate JSON request and response payloads before sending to your API.' },
                { icon: '⚡', title: 'Data Import', description: 'Validate CSV files before importing into databases or spreadsheets.' },
                { icon: '⚡', title: 'Config Files', description: 'Validate YAML and JSON config files before deploying to production.' },
                { icon: '⚡', title: 'Web Scraping', description: 'Validate scraped data structure and format before processing.' },
                { icon: '⚡', title: 'Testing', description: 'Validate test fixtures and mock data files in automated test suites.' },
                { icon: '⚡', title: 'Data Exchange', description: 'Validate data files before sharing with external systems or partners.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
                <HowItWorks
          title="How to Validate Data in 3 Steps"
          subtitle="Check data quality in under 30 seconds"
          steps={[
            { number: '1', title: 'Upload or Paste CSV Data', description: 'Paste CSV data or upload a CSV file. Field names are automatically detected for validation rules.' },
            { number: '2', title: 'Run Validation', description: 'Click validate to check email formats, numeric ranges, required fields, and data type consistency.' },
            { number: '3', title: 'Review Validation Report', description: 'See which rows have errors, what issues were found, and how to fix your data before import.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Data Validator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Developer & Data Tools"
          tools={[
            { name: 'JSON Formatter', description: 'Format and validate JSON data', slug: 'json-formatter' },
            { name: 'XML to JSON', description: 'Convert XML data to JSON', slug: 'xml-to-json' },
            { name: 'CSV to JSON Converter', description: 'Convert CSV to JSON format', slug: 'csv-to-json-converter' },
            { name: 'YAML Parser', description: 'Parse and validate YAML files', slug: 'yaml-parser' },
            { name: 'Regex Tester', description: 'Test regular expressions online', slug: 'regex-tester' },
            { name: 'Schema Validator', description: 'Validate JSON against a schema', slug: 'schema-validator' },
          ]}
        />
        <FAQ
          title="Data Validator — Frequently Asked Questions"
          faqs={[
            { question: 'What types of data can I validate?', answer: 'Email addresses, numeric ranges, string formats, required fields, and CSV structure. Field names are automatically mapped to appropriate rules.' },
            { question: 'How does the data validator detect errors?', answer: 'Field names map to validation rules automatically. Email fields get email validation, age fields get numeric range checks, required fields checked for empty values.' },
            { question: 'Will invalid data be deleted?', answer: 'No — invalid records are flagged in a report but never deleted. Review and fix them in your source data.' },
            { question: 'Can I validate large datasets?', answer: 'Yes — thousands of rows process quickly. Processing time depends on file size and validation complexity.' },
            { question: 'Is the data validator free?', answer: '100% free forever. No account, no limits. Validate unlimited datasets.' },
            { question: 'Is my data kept private?', answer: 'All validation happens in your browser. No data is uploaded to any server.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Developer & Data Tools" subtitle="Data validators, JSON tools, CSV converters and more. No account, no fees — instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
