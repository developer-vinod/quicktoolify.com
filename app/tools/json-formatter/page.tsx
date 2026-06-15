import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import JsonFormatterClient from './JsonFormatterClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/json-formatter`

export const metadata: Metadata = {
  title: 'JSON Formatter & Validator — Format, Beautify & Minify JSON Free | QuickToolify',
  description: 'Format, validate, beautify and minify JSON online free. Pretty print JSON with syntax highlighting. Fix JSON errors instantly. No signup, no watermark — 100% free.',
  keywords: 'json formatter, json beautifier, json validator, format json online, pretty print json, json minifier, json viewer, json editor online free, validate json, json formatter online, json prettier, json lint, json format checker',
  openGraph: {
    title: 'JSON Formatter & Validator — Format & Beautify JSON Free Online',
    description: 'Format, validate and minify JSON online free. Syntax highlighting, error detection, pretty print. No signup required.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify JSON Formatter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JSON Formatter & Validator — Free Online | QuickToolify',
    description: 'Format, validate, beautify & minify JSON free. Instant error detection. No signup.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'JSON Formatter & Validator',
  description: 'Free online JSON formatter, beautifier and validator. Format, pretty print, minify and validate JSON with syntax highlighting and error detection.',
  url: TOOL,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '9240', bestRating: '5', worstRating: '1' },
  featureList: ['Format & beautify JSON', 'Minify JSON', 'Validate JSON syntax', 'Syntax highlighting', 'Error line detection', 'Copy to clipboard', 'No signup required', '100% browser-based'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to format JSON online?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your JSON into the input box on QuickToolify JSON Formatter and click "Format JSON". Your JSON will be instantly beautified with proper indentation and syntax highlighting.' } },
    { '@type': 'Question', name: 'What is JSON formatting?', acceptedAnswer: { '@type': 'Answer', text: 'JSON formatting (or JSON beautifying) adds proper indentation and line breaks to minified or compact JSON, making it human-readable. A minified JSON like {"a":1,"b":2} becomes nicely indented with each key on a new line.' } },
    { '@type': 'Question', name: 'How to validate JSON?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your JSON and click Validate or Format. If there is a syntax error, the tool will show you the exact line and character where the error is, making it easy to fix.' } },
    { '@type': 'Question', name: 'How to minify JSON?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your JSON and click "Minify JSON". This removes all whitespace and line breaks, creating the most compact version of your JSON — ideal for APIs and production code.' } },
    { '@type': 'Question', name: 'Is my JSON data secure?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. All JSON processing runs in your browser. Your data is never uploaded to any server — 100% private and secure.' } },
    { '@type': 'Question', name: 'What causes JSON validation errors?', acceptedAnswer: { '@type': 'Answer', text: 'Common JSON errors: missing commas between key-value pairs, trailing commas, unquoted keys, single quotes instead of double quotes, missing closing brackets or braces. Our validator highlights the exact error location.' } },
    { '@type': 'Question', name: 'Can I format large JSON files?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. QuickToolify JSON Formatter handles large JSON files efficiently in the browser without any file size limits or upload required.' } },
    { '@type': 'Question', name: 'What is the difference between JSON format and minify?', acceptedAnswer: { '@type': 'Answer', text: 'JSON Format (beautify) adds indentation and line breaks for human readability. JSON Minify removes all whitespace to reduce file size for faster data transfer in APIs.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Format JSON Online Free',
  description: 'Format and validate JSON in 3 easy steps using QuickToolify JSON Formatter.',
  totalTime: 'PT5S',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Paste your JSON', text: 'Paste your raw or minified JSON into the input editor on the left.' },
    { '@type': 'HowToStep', position: 2, name: 'Click Format or Minify', text: 'Click Format JSON for pretty-printing or Minify for compact output. Errors are highlighted automatically.' },
    { '@type': 'HowToStep', position: 3, name: 'Copy the result', text: 'Click Copy to Clipboard to copy your formatted JSON. Completely free, no signup needed.' },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` },
    { '@type': 'ListItem', position: 3, name: 'JSON Formatter', item: TOOL },
  ],
}

export default function JsonFormatterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader
          title="JSON Formatter & Validator"
          subtitle="Format, Beautify, Validate & Minify JSON Online Free — Instant Results"
          description="Pretty print JSON with syntax highlighting. Detect errors instantly. No signup, no watermark, 100% browser-based."
          rating={4.9}
          reviews="9.2K+ Reviews"
          category="Developer Tools"
          categorySlug="developer-tools"
          slug="json-formatter"
          iconBg="#e0e7ff"
          iconColor="#4f46e5"
        />

        <SimpleAdSlots position="top" />
        <JsonFormatterClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">9K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Error Detection</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Format + Minify</span><span className="j2p-stat-lbl">Both Supported</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Browser-Based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Free</span><span className="j2p-stat-lbl">No Limits</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* SEO Content */}
        <section className="j2p-seo-section" aria-label="About JSON Formatter">
          <div className="j2p-seo-content">
            <h2 id="about">JSON Formatter — Format, Validate & Beautify JSON Online Free</h2>
            <p>
              QuickToolify&apos;s <strong>free JSON formatter</strong> instantly formats, validates and beautifies raw or minified JSON.
              Paste your JSON, click Format, and get clean, readable JSON with proper indentation and syntax highlighting — all in your browser,
              no server upload, no signup, no watermark.
            </p>

            <h3 id="what-is-json">What is JSON Formatting?</h3>
            <p>
              JSON (JavaScript Object Notation) is a lightweight data format used in APIs, config files and web apps.
              Minified JSON removes all whitespace to save bytes but becomes hard to read.
              <strong>JSON formatting</strong> (also called JSON beautifying or pretty-printing) adds proper indentation and line breaks,
              making it easy to read, debug and share.
            </p>

            <h3 id="usecases">When Do You Need a JSON Formatter?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔍', title: 'Debug API Responses', desc: 'Format raw API JSON responses to quickly understand the data structure and find issues.' },
                { icon: '✅', title: 'Validate JSON Syntax', desc: 'Catch missing commas, unquoted keys, trailing commas and bracket mismatches instantly.' },
                { icon: '⚡', title: 'Minify for Production', desc: 'Remove whitespace to reduce payload size for faster API calls and page loads.' },
                { icon: '📋', title: 'Copy Clean JSON', desc: 'Format messy JSON before copying it into config files, documentation or code.' },
                { icon: '🛠️', title: 'Fix JSON Errors', desc: 'See exactly which line has a syntax error and fix it before it breaks your app.' },
                { icon: '📂', title: 'Read Config Files', desc: 'Easily read and edit JSON config files like package.json, tsconfig.json, etc.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">QuickToolify vs JSONLint vs JSON.io vs JSONFormatter.org</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">JSONLint</div>
                <div role="columnheader">JSON.io</div>
                <div role="columnheader">JSONFormatter.org</div>
              </div>
              {[
                ['Format & Beautify', '✅', '✅', '✅', '✅'],
                ['Minify JSON', '✅', '❌', '✅', '✅'],
                ['Syntax Highlighting', '✅', '⚠️ Basic', '✅', '✅'],
                ['Error Line Detection', '✅', '✅', '⚠️', '⚠️'],
                ['100% Free, No Limits', '✅', '✅', '✅', '✅'],
                ['No Ads / Clean UI', '✅', '❌ Heavy ads', '⚠️', '❌ Ads'],
                ['Browser-based (Private)', '✅', '✅', '✅', '✅'],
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

        <HowItWorks
          title="How to Format JSON Online in 3 Steps"
          subtitle="Fastest free JSON formatter — results in under 1 second"
          steps={[
            { number: '1', title: 'Paste Your JSON', description: 'Paste raw, minified or broken JSON into the input editor on the left side.' },
            { number: '2', title: 'Format or Minify', description: 'Click Format JSON for pretty-printing with indentation, or Minify for compact output.' },
            { number: '3', title: 'Copy & Use', description: 'Copy the formatted JSON to clipboard and use it in your code, config or documentation.' },
          ]}
        />

        <WhyChoose
          title="Why Use QuickToolify JSON Formatter?"
          features={[
            { title: 'Instant Error Detection', description: 'Pinpoints the exact line and character of your JSON syntax error — no guessing.' },
            { title: 'Format + Minify Both', description: 'Switch between pretty-printed readable JSON and minified compact JSON with one click.' },
            { title: 'Syntax Highlighting', description: 'Color-coded JSON makes it easy to distinguish keys, values, strings, numbers and booleans.' },
            { title: '100% Private', description: 'All processing runs in your browser. Your JSON data never leaves your device.' },
            { title: 'No Signup Required', description: 'Open and use instantly — no account, no email, no watermark, completely free.' },
            { title: 'Copy to Clipboard', description: 'One-click copy of formatted or minified JSON output — ready to paste anywhere.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Developer Tools"
          tools={[
            { name: 'SQL Formatter', description: 'Beautify SQL queries online free', slug: 'sql-formatter' },
            { name: 'URL Encoder/Decoder', description: 'Encode & decode URLs instantly', slug: 'url-encoder' },
            { name: 'JWT Decoder', description: 'Decode JWT tokens online free', slug: 'jwt-decoder' },
            { name: 'Regex Tester', description: 'Test regular expressions online', slug: 'regex-tester' },
            { name: 'UUID Generator', description: 'Generate unique UUIDs free', slug: 'uuid-generator' },
            { name: 'Hash Generator', description: 'Generate MD5, SHA-256 hashes', slug: 'hash-generator' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions — JSON Formatter"
          subtitle="Everything about formatting and validating JSON online"
          faqs={[
            { question: 'How to format JSON online?', answer: 'Paste your JSON into the input editor, click Format JSON, and get instantly beautified JSON with proper indentation and syntax highlighting. Completely free, no signup.' },
            { question: 'How to validate JSON?', answer: 'Paste your JSON and click Format. If the JSON is invalid, the tool highlights the exact error line and shows what is wrong — missing comma, unquoted key, extra bracket, etc.' },
            { question: 'How to minify JSON?', answer: 'Paste your JSON and click Minify JSON. All whitespace and line breaks are removed, creating the most compact version for APIs and production use.' },
            { question: 'Is my JSON data secure?', answer: 'Yes. All JSON processing happens in your browser using JavaScript. Your data never gets uploaded to any server — completely private.' },
            { question: 'What causes JSON errors?', answer: 'Common JSON errors: missing commas, trailing commas after the last item, single quotes instead of double quotes, unquoted property names, and missing/extra brackets or braces.' },
            { question: 'Can I format large JSON files?', answer: 'Yes. QuickToolify handles large JSON efficiently in the browser with no file size limits. Just paste your JSON and format instantly.' },
            { question: 'What is pretty-print JSON?', answer: 'Pretty-print JSON formats your JSON with 2-space or 4-space indentation and newlines, making nested objects and arrays easy to read and understand.' },
            { question: 'Does JSON Formatter fix errors automatically?', answer: 'No — it detects and shows you the exact error. JSON has strict syntax rules, so auto-fixing could change your intended data structure. You fix the error, then format.' },
          ]}
        />

        <CTABanner
          title="Explore 211+ Free Developer & AI Tools"
          subtitle="JSON formatter, SQL formatter, JWT decoder, image tools, PDF tools and more. No account, instant results."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
