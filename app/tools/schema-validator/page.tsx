import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageToolUploaderClient from '@/components/ImageToolUploaderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/schema-validator`

export const metadata: Metadata = {
  title: 'Schema Validator — Validate JSON-LD Schema Markup Free | QuickToolify',
  description: 'Validate JSON-LD schema markup for SEO compliance free online. Check structured data errors, warnings and rich result eligibility instantly. No signup needed.',
  keywords: 'schema validator, json-ld validator, structured data validator, schema markup validator, validate schema free, rich results test, schema.org validator, json-ld checker',
  openGraph: {
    title: 'Schema Validator — Validate JSON-LD Schema Markup Free | QuickToolify',
    description: 'Validate JSON-LD structured data. Check errors and rich result eligibility. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Schema Validator — Validate Structured Data Free | QuickToolify', description: 'Validate JSON-LD schema markup. Check errors instantly. Free.', images: ['https://www.quicktoolify.com/api/og?title=Schema%20Validator&category=SEO%20Tools&color=%2310b981&emoji=%F0%9F%93%88'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Schema Validator', url: TOOL,
  description: 'Free JSON-LD schema validator. Check structured data for errors and warnings. Validate FAQPage, Article, Product, and all schema.org types.',
  applicationCategory: 'WebApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '5610', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to validate JSON-LD schema markup?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your JSON-LD schema code into QuickToolify Schema Validator and click Validate. The tool checks for syntax errors, required fields, and schema.org compliance instantly.' } },
    { '@type': 'Question', name: 'Why is my schema markup not showing in Google?', acceptedAnswer: { '@type': 'Answer', text: 'Common reasons: syntax errors in JSON-LD, missing required fields, schema not matching page content, or Google not yet crawled/processed the page. Validate with this tool to find errors.' } },
    { '@type': 'Question', name: 'What errors does the schema validator check for?', acceptedAnswer: { '@type': 'Answer', text: 'JSON syntax errors, missing required properties, invalid data types, incorrect schema.org property names, and rich result eligibility warnings.' } },
    { '@type': 'Question', name: 'Can I validate FAQPage schema markup?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Paste your FAQPage JSON-LD code and the validator checks all required and recommended properties, including mainEntity, Question, acceptedAnswer format.' } },
    { '@type': 'Question', name: 'How do I fix schema markup errors?', acceptedAnswer: { '@type': 'Answer', text: 'The validator shows exact error locations and descriptions. Fix the indicated issues in your JSON-LD code, then re-validate to confirm.' } },
    { '@type': 'Question', name: 'What is the difference between errors and warnings?', acceptedAnswer: { '@type': 'Answer', text: 'Errors (red) prevent rich snippets from showing in Google. Warnings (yellow) are recommended improvements that may limit which rich results appear.' } },
    { '@type': 'Question', name: 'Can I validate Product schema with ratings?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Product schema with AggregateRating can be validated. The validator checks that rating values, counts and required fields are correctly formatted.' } },
    { '@type': 'Question', name: 'Is the schema validator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free. No signup, no limits. Validate as many schema types as you need.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Validate JSON-LD Schema Markup Free',
  totalTime: 'PT15S',
  step: [
    { '@type': 'HowToStep', name: 'Paste JSON-LD Code', text: 'Paste your JSON-LD structured data code into the validator input box.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Run Validation', text: 'Click Validate. The tool checks syntax, required fields and schema.org compliance.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Fix & Re-validate', text: 'Fix any errors shown and re-validate until your schema passes all checks.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE}/category/seo-tools` },
    { '@type': 'ListItem', position: 3, name: 'Schema Validator', item: TOOL },
  ],
}

export default function SchemaValidatorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="Schema Validator"
          subtitle="Validate JSON-LD Schema Markup Free — Check Errors & Rich Result Eligibility."
          description="Validate structured data for SEO compliance. Check JSON-LD errors, warnings and rich snippet eligibility. No signup required."
          rating={4.9} reviews="5.6K+ Reviews"
          category="SEO Tools" categorySlug="seo-tools" slug="schema-validator"
          iconBg="#fce7f3" iconColor="#ec4899"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="schema-validator" toolName="Schema Validator"
          outputExt="json" acceptTypes="application/json,text/plain" acceptLabel="JSON"
          actionLabel="Validate Schema" accentColor="#ec4899" maxMB={1}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">5.6K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Types</span><span className="j2p-stat-lbl">Schema.org Support</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Errors</span><span className="j2p-stat-lbl">Instant Detection</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Rich Results</span><span className="j2p-stat-lbl">Eligibility Check</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Schema Validator — Validate JSON-LD Structured Data Free Online</h2>
            <p>QuickToolify&apos;s <strong>free schema validator</strong> checks your JSON-LD structured data for syntax errors, missing required fields, and schema.org compliance. Know exactly why your rich snippets aren&apos;t showing in Google. No signup, instant results.</p>
            <h3>Why Validate Schema Markup?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔍', title: 'Find Syntax Errors', description: 'Catch JSON syntax errors (missing brackets, commas) that silently break your structured data.' },
                { icon: '⭐', title: 'Enable Rich Snippets', description: 'Ensure your schema qualifies for Google rich results — FAQ boxes, stars, prices.' },
                { icon: '📋', title: 'Check Required Fields', description: 'Validate that all required schema.org properties are present and correctly formatted.' },
                { icon: '⚠️', title: 'Fix Warnings', description: 'Identify recommended properties you\'re missing to maximize rich result display.' },
                { icon: '🛠️', title: 'Debug Schema Issues', description: 'Pinpoint exactly which part of your JSON-LD has errors with line-by-line feedback.' },
                { icon: '✅', title: 'Pre-publish Check', description: 'Validate before deploying to avoid sending Google broken structured data.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>Common Schema Errors This Tool Detects</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Error Type</div>
                <div role="columnheader" className="j2p-us-col">Detected</div>
                <div role="columnheader">Impact</div>
                <div role="columnheader">Fix Guidance</div>
                <div role="columnheader">Severity</div>
              </div>
              {[
                ['JSON Syntax Error', '✅', 'Schema ignored', 'Fix brackets/commas', '🔴 Error'],
                ['Missing @type', '✅', 'No rich result', 'Add @type field', '🔴 Error'],
                ['Missing required field', '✅', 'Rich result blocked', 'Add required property', '🔴 Error'],
                ['Invalid data type', '✅', 'Property ignored', 'Fix value format', '🟡 Warning'],
                ['Missing recommended field', '✅', 'Reduced display', 'Add for better results', '🟡 Warning'],
                ['Unknown property name', '✅', 'Property ignored', 'Check schema.org docs', '🟡 Warning'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature">{row[0]}</div>
                  <div role="cell" className="j2p-us-col j2p-ct-us">{row[1]}</div>
                  <div role="cell">{row[2]}</div>
                  <div role="cell">{row[3]}</div>
                  <div role="cell">{row[4]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Validate Schema Markup in 3 Steps" subtitle="Check JSON-LD errors in seconds"
          steps={[
            { number: '1', title: 'Paste JSON-LD', description: 'Paste your JSON-LD structured data code into the validator.' },
            { number: '2', title: 'Run Validation', description: 'Click Validate. Errors, warnings and eligibility results appear instantly.' },
            { number: '3', title: 'Fix & Deploy', description: 'Fix any errors shown and re-validate until your schema passes all checks.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Schema Validator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free SEO Tools"
          tools={[
            { name: 'Schema Markup Generator', description: 'Generate JSON-LD schema markup free', slug: 'schema-generator' },
            { name: 'Meta Tag Analyzer', description: 'Analyze meta tags and SEO score', slug: 'meta-tag-analyzer' },
            { name: 'Google SERP Preview', description: 'Preview Google search appearance', slug: 'serp-preview' },
            { name: 'H1 Tag Analyzer', description: 'Check H1 tag SEO compliance', slug: 'h1-tag-analyzer' },
            { name: 'Robots.txt Generator', description: 'Generate robots.txt file', slug: 'robots-txt-generator' },
            { name: 'Keyword Density Checker', description: 'Check keyword density', slug: 'keyword-density-checker' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Schema Validator" subtitle="Everything about validating JSON-LD schema markup free"
          faqs={[
            { question: 'How to validate JSON-LD schema markup?', answer: 'Paste your JSON-LD code into QuickToolify Schema Validator and click Validate. Errors and warnings are shown instantly with descriptions.' },
            { question: 'Why is my schema not showing in Google?', answer: 'Common causes: syntax errors, missing required fields, schema not matching page content, or Google hasn\'t crawled the page yet. Validate to find errors.' },
            { question: 'What errors does the validator check?', answer: 'JSON syntax errors, missing required properties, invalid data types, incorrect schema.org property names, and rich result eligibility.' },
            { question: 'What is the difference between errors and warnings?', answer: 'Errors (red) prevent rich snippets. Warnings (yellow) are recommended improvements that may limit which rich results appear.' },
            { question: 'Can I validate FAQPage schema?', answer: 'Yes. All schema types including FAQPage, Article, Product, LocalBusiness, HowTo and more are supported.' },
            { question: 'How do I fix a JSON syntax error?', answer: 'Check for missing commas between properties, unmatched brackets {}, unclosed strings, and trailing commas. The validator shows the exact line.' },
            { question: 'Is this the same as Google Rich Results Test?', answer: 'Similar functionality. QuickToolify Validator checks schema.org compliance. Google\'s tool additionally checks how it renders for specific rich result types.' },
            { question: 'Is the schema validator free?', answer: 'Yes, 100% free. No signup, no limits. Validate as many schemas as you need.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="SEO tools, image tools, developer tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
