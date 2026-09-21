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
const TOOL = `${SITE}/tools/schema-generator`

export const metadata: Metadata = {
  title: 'Schema Markup Generator - Generate JSON-LD Schema Free | QuickToolify',
  description: '✅ Schema Markup Generator Free Online: Generate JSON-LD schema markup free online. Create structured data for FAQPage, Article, Product, LocalBusiness & more. Get rich snippets in Google instantly. No signup, 100% free.',
  keywords: [
    'schema markup generator',
    'json-ld generator free',
    'structured data generator',
    'schema.org generator',
    'generate schema markup',
    'rich snippets generator',
    'faqpage schema',
    'article schema',
    'product schema',
    'quicktoolify schema generator'
  ].join(', '),
  openGraph: {
    title: 'Schema Markup Generator - Generate JSON-LD Schema Free | QuickToolify',
    description: '✅ Generate JSON-LD schema markup for rich snippets in Google. Free, no signup, instant.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Schema%20Markup%20Generator&category=SEO%20Tools&color=%2310b981&emoji=%F0%9F%93%88', width: 1200, height: 630, alt: 'Schema Markup Generator — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Schema Generator - JSON-LD Schema Free | QuickToolify', description: '✅ Generate JSON-LD schema markup for rich snippets. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=Schema%20Markup%20Generator&category=SEO%20Tools&color=%2310b981&emoji=%F0%9F%93%88'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Schema Markup Generator', url: TOOL,
  description: 'Free JSON-LD schema markup generator. Create structured data for FAQPage, Article, Product, HowTo, LocalBusiness and more schema types.',
  applicationCategory: 'WebApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '9840', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is schema markup?', acceptedAnswer: { '@type': 'Answer', text: 'Schema markup (structured data) is code you add to your webpage to help Google understand its content. It can enable rich snippets in search results — like star ratings, FAQs, prices — that improve CTR.' } },
    { '@type': 'Question', name: 'How to generate schema markup for free?', acceptedAnswer: { '@type': 'Answer', text: 'Use QuickToolify Schema Markup Generator. Select your schema type, fill in the details, and copy the generated JSON-LD code. Paste it into your webpage head or body.' } },
    { '@type': 'Question', name: 'What schema types does this tool support?', acceptedAnswer: { '@type': 'Answer', text: 'FAQPage, Article, BlogPosting, Product, LocalBusiness, Organization, Person, BreadcrumbList, HowTo, SoftwareApplication, VideoObject, Event, Recipe, and more.' } },
    { '@type': 'Question', name: 'Where do I add schema markup on my website?', acceptedAnswer: { '@type': 'Answer', text: 'Paste the JSON-LD script tag anywhere in your page — the <head> is recommended. Example: <script type="application/ld+json">{ your schema }</script>' } },
    { '@type': 'Question', name: 'Does schema markup directly improve rankings?', acceptedAnswer: { '@type': 'Answer', text: 'Schema markup is not a direct ranking factor but enables rich snippets (FAQ boxes, ratings, breadcrumbs) that significantly increase CTR, which indirectly improves rankings.' } },
    { '@type': 'Question', name: 'How do I validate my schema markup?', acceptedAnswer: { '@type': 'Answer', text: 'Use our Schema Validator tool or Google\'s Rich Results Test to validate generated JSON-LD. Errors will prevent rich snippets from showing.' } },
    { '@type': 'Question', name: 'What is JSON-LD format?', acceptedAnswer: { '@type': 'Answer', text: 'JSON-LD (JavaScript Object Notation for Linked Data) is Google\'s preferred format for structured data. It\'s easy to add without touching existing HTML.' } },
    { '@type': 'Question', name: 'Is the schema generator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free. No signup, no limits. Generate as many schema types as you need.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Generate Schema Markup JSON-LD Free',
  totalTime: 'PT60S',
  step: [
    { '@type': 'HowToStep', name: 'Select Schema Type', text: 'Choose the schema type you need — FAQ, Article, Product, LocalBusiness, etc.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Fill in Details', text: 'Enter the required details for your schema — title, description, author, etc.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Copy & Paste', text: 'Copy the generated JSON-LD code and paste it into your webpage.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE}/category/seo-tools` },
    { '@type': 'ListItem', position: 3, name: 'Schema Markup Generator', item: TOOL },
  ],
}

export default function SchemaGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="Schema Markup Generator"
          subtitle="Generate JSON-LD Schema Markup Free — Get Rich Snippets in Google."
          description="Create structured data for FAQPage, Article, Product, LocalBusiness & more. Copy JSON-LD code and boost Google CTR. No signup required."
          rating={4.9} reviews="9.8K+ Reviews"
          category="SEO Tools" categorySlug="seo-tools" slug="schema-generator"
          iconBg="#fce7f3" iconColor="#ec4899"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="schema-generator" toolName="Schema Markup Generator"
          outputExt="json" acceptTypes="application/json,text/plain" acceptLabel="JSON/Text"
          actionLabel="Generate Schema" accentColor="#ec4899" maxMB={1}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">9.8K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">15+</span><span className="j2p-stat-lbl">Schema Types</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">JSON-LD</span><span className="j2p-stat-lbl">Google Preferred</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Rich Snippets</span><span className="j2p-stat-lbl">CTR Boost</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Schema Markup Generator — Generate JSON-LD Structured Data Free</h2>
            <p>QuickToolify&apos;s <strong>free schema markup generator</strong> creates valid JSON-LD structured data code for your website. Boost your Google CTR with rich snippets — FAQ boxes, star ratings, breadcrumbs, article dates and more. No signup, no coding knowledge required.</p>
            <h3>Schema Types You Can Generate</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '❓', title: 'FAQPage Schema', description: 'Show FAQ accordion directly in Google search results — highest CTR boost.' },
                { icon: '📰', title: 'Article Schema', description: 'Enable article rich results with publish date, author and image in Google.' },
                { icon: '🛍️', title: 'Product Schema', description: 'Show price, availability and star ratings in Google Shopping results.' },
                { icon: '📍', title: 'LocalBusiness Schema', description: 'Show business hours, phone, address and ratings in local search results.' },
                { icon: '📋', title: 'HowTo Schema', description: 'Enable step-by-step HowTo rich results with images in Google search.' },
                { icon: '🔗', title: 'BreadcrumbList Schema', description: 'Show URL breadcrumb path in Google search results for better navigation.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Technical SEO vs Merkle — Schema Generator</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Technical SEO</div>
                <div role="columnheader">Merkle</div>
                <div role="columnheader">Schema.dev</div>
              </div>
              {[
                ['100% Free', '✅', '✅', '✅', '⚠️'],
                ['No Signup Required', '✅', '✅', '✅', '❌'],
                ['15+ Schema Types', '✅', '✅', '⚠️ Limited', '✅'],
                ['JSON-LD Output', '✅', '✅', '✅', '✅'],
                ['Built-in Validator', '✅', '❌', '❌', '⚠️'],
                ['Copy-ready Code', '✅', '✅', '✅', '✅'],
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
        <HowItWorks title="How to Generate Schema Markup in 3 Steps" subtitle="Create JSON-LD structured data in under a minute"
          steps={[
            { number: '1', title: 'Choose Schema Type', description: 'Select from 15+ schema types — FAQ, Article, Product, LocalBusiness, HowTo, etc.' },
            { number: '2', title: 'Fill in Details', description: 'Enter the required information. Our form guides you with labels and examples.' },
            { number: '3', title: 'Copy JSON-LD Code', description: 'Copy the generated JSON-LD and paste it into your webpage\'s head section.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Schema Markup Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free SEO Tools"
          tools={[
            { name: 'Schema Validator', description: 'Validate JSON-LD schema markup', slug: 'schema-validator' },
            { name: 'Meta Tag Analyzer', description: 'Analyze meta tags and SEO score', slug: 'meta-tag-analyzer' },
            { name: 'Google SERP Preview', description: 'Preview Google search appearance', slug: 'serp-preview' },
            { name: 'Robots.txt Generator', description: 'Generate robots.txt file', slug: 'robots-txt-generator' },
            { name: 'XML Sitemap Generator', description: 'Create XML sitemap for Google', slug: 'generate-sitemap-online' },
            { name: 'Keyword Density Checker', description: 'Check keyword density in content', slug: 'keyword-density-checker' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Schema Markup Generator" subtitle="Everything about generating JSON-LD schema markup free"
          faqs={[
            { question: 'What is schema markup and why do I need it?', answer: 'Schema markup tells Google what your content means, enabling rich snippets — FAQ boxes, star ratings, prices, dates — in search results. This significantly boosts CTR.' },
            { question: 'How to add schema markup to my website?', answer: 'Copy the generated JSON-LD code. Paste it into your webpage inside a <script type="application/ld+json"> tag in the <head> or <body>.' },
            { question: 'What schema types does this tool support?', answer: 'FAQPage, Article, BlogPosting, Product, LocalBusiness, Organization, Person, BreadcrumbList, HowTo, SoftwareApplication, VideoObject, Event, Recipe and more.' },
            { question: 'Does schema markup help with SEO rankings?', answer: 'Schema is not a direct ranking factor but enables rich snippets that increase CTR, which is a ranking signal. FAQ schema especially drives significant traffic.' },
            { question: 'How do I validate my schema markup?', answer: 'Use our Schema Validator tool or Google\'s Rich Results Test at search.google.com/test/rich-results to check for errors.' },
            { question: 'What is the difference between JSON-LD and Microdata?', answer: 'JSON-LD is a separate script added to your page. Microdata is embedded within HTML tags. Google recommends JSON-LD as it\'s easier to implement and maintain.' },
            { question: 'Can I add multiple schema types to one page?', answer: 'Yes. You can have multiple JSON-LD scripts on one page — common combinations are BreadcrumbList + FAQPage + Article on a blog post.' },
            { question: 'Is the schema generator free?', answer: 'Yes, completely free. No signup, no limits. Generate any number of schema types.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="SEO tools, image tools, developer tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
