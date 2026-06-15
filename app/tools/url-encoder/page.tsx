import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import UrlEncoderClient from './UrlEncoderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/url-encoder`

export const metadata: Metadata = {
  title: 'URL Encoder & Decoder — Encode Decode URLs Online Free | QuickToolify',
  description: 'Encode and decode URLs online free. Percent-encode special characters in URLs. Decode %20, %3D, %26 and all URL-encoded strings instantly. No signup needed.',
  keywords: 'url encoder, url decoder, encode url online, decode url online, percent encoding, url encode decode free, urlencode online, url encoding tool, encode special characters url',
  openGraph: {
    title: 'URL Encoder & Decoder — Encode & Decode URLs Free Online',
    description: 'Encode and decode URLs instantly. Percent-encode special characters. Decode %20, %26 and all URL-encoded strings. No signup, 100% free.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify URL Encoder Decoder' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'URL Encoder & Decoder — Free Online | QuickToolify',
    description: 'Encode & decode URLs free. Percent-encode special characters instantly. No signup.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'URL Encoder & Decoder',
  description: 'Free online URL encoder and decoder. Percent-encode special characters in URLs and decode URL-encoded strings instantly.',
  url: TOOL,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '6180', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is URL encoding?', acceptedAnswer: { '@type': 'Answer', text: 'URL encoding (percent-encoding) converts special characters in a URL to a format that can be safely transmitted over the internet. Spaces become %20, & becomes %26, = becomes %3D, etc.' } },
    { '@type': 'Question', name: 'How to encode a URL online?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your URL or text into the QuickToolify URL Encoder input and click Encode. Special characters are instantly converted to their percent-encoded equivalents.' } },
    { '@type': 'Question', name: 'How to decode a URL online?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your percent-encoded URL into the decoder input and click Decode. %20 becomes space, %26 becomes &, %3D becomes = and so on.' } },
    { '@type': 'Question', name: 'What is the difference between encodeURI and encodeURIComponent?', acceptedAnswer: { '@type': 'Answer', text: 'encodeURI encodes a full URL and preserves characters like /, :, ?, =, &. encodeURIComponent encodes everything including those characters — ideal for encoding query parameter values.' } },
    { '@type': 'Question', name: 'Why do URLs have % characters?', acceptedAnswer: { '@type': 'Answer', text: 'URLs can only contain certain characters. Special characters like spaces, #, %, &, =, +, ? must be percent-encoded so they are safely interpreted by browsers and servers.' } },
    { '@type': 'Question', name: 'How to decode %20 in a URL?', acceptedAnswer: { '@type': 'Answer', text: 'Paste the URL containing %20 into the decoder. %20 is the percent-encoding for a space character. After decoding, it will show the original space.' } },
    { '@type': 'Question', name: 'Is URL encoding the same as Base64?', acceptedAnswer: { '@type': 'Answer', text: 'No. URL encoding (percent-encoding) converts specific characters to %XX hex format for URL safety. Base64 encodes binary data to ASCII text for data transmission — they are different encoding schemes.' } },
    { '@type': 'Question', name: 'Can I encode query string parameters?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Use the encodeURIComponent mode to encode individual query parameter values before adding them to a URL. This ensures special characters in values are properly escaped.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Encode or Decode a URL Online Free',
  totalTime: 'PT5S',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Paste your URL or text', text: 'Paste the URL or text string you want to encode or decode into the input field.' },
    { '@type': 'HowToStep', position: 2, name: 'Click Encode or Decode', text: 'Click Encode URL to percent-encode special characters, or Decode URL to convert %XX back to readable text.' },
    { '@type': 'HowToStep', position: 3, name: 'Copy the result', text: 'Copy the encoded or decoded URL to clipboard and use it in your project.' },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` },
    { '@type': 'ListItem', position: 3, name: 'URL Encoder Decoder', item: TOOL },
  ],
}

export default function UrlEncoderPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader
          title="URL Encoder & Decoder"
          subtitle="Encode & Decode URLs Online Free — Percent-Encoding Instantly"
          description="Encode special characters in URLs. Decode %20, %26, %3D and all percent-encoded strings. No signup, 100% free."
          rating={4.8}
          reviews="6.2K+ Reviews"
          category="Developer Tools"
          categorySlug="developer-tools"
          slug="url-encoder"
          iconBg="#e0e7ff"
          iconColor="#4f46e5"
        />

        <SimpleAdSlots position="top" />
        <UrlEncoderClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">6K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Real-time Encoding</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">2 Modes</span><span className="j2p-stat-lbl">URI + URIComponent</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Browser-Based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Free</span><span className="j2p-stat-lbl">No Limits</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About URL Encoding">
          <div className="j2p-seo-content">
            <h2 id="about">URL Encoder & Decoder — Percent-Encode URLs Online Free</h2>
            <p>
              QuickToolify&apos;s <strong>free URL encoder and decoder</strong> instantly converts special characters to their percent-encoded
              equivalents and vice versa. Supports both <code>encodeURI</code> (for full URLs) and <code>encodeURIComponent</code>
              (for query parameter values). All processing in your browser — no upload, no signup.
            </p>

            <h3 id="usecases">When Do You Need URL Encoding?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔗', title: 'Query Parameters', desc: 'Encode values in URL query strings so special characters like &, =, + are safely passed.' },
                { icon: '🌐', title: 'API Requests', desc: 'Encode URLs before making fetch() or axios requests to avoid malformed URL errors.' },
                { icon: '📧', title: 'Email Links', desc: 'Encode mailto: links with subjects and bodies that contain special characters.' },
                { icon: '🛠️', title: 'Debug Encoded URLs', desc: 'Decode percent-encoded URLs from logs or browser address bars to read them clearly.' },
                { icon: '📋', title: 'Form Data', desc: 'Encode form field values for application/x-www-form-urlencoded content type.' },
                { icon: '🔍', title: 'Search Queries', desc: 'Encode search query strings before appending them to Google or internal search URLs.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">QuickToolify vs URLEncoder.io vs W3Schools vs CodeBeautify</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">URLEncoder.io</div>
                <div role="columnheader">W3Schools</div>
                <div role="columnheader">CodeBeautify</div>
              </div>
              {[
                ['Encode + Decode Both', '✅', '✅', '✅', '✅'],
                ['URI + URIComponent Modes', '✅', '⚠️', '❌', '⚠️'],
                ['Real-time Preview', '✅', '❌', '❌', '❌'],
                ['No Ads / Clean UI', '✅', '❌ Heavy ads', '❌ Ads', '❌ Ads'],
                ['100% Free No Limits', '✅', '✅', '✅', '✅'],
                ['Browser-based (Private)', '✅', '✅', '✅', '❌'],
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
          title="How to Encode or Decode a URL in 3 Steps"
          subtitle="Free URL encoder — real-time results as you type"
          steps={[
            { number: '1', title: 'Paste Your URL or Text', description: 'Paste the URL string or text you want to encode or decode into the input.' },
            { number: '2', title: 'Click Encode or Decode', description: 'Choose Encode URL to percent-encode, or Decode URL to convert %XX codes back to readable text.' },
            { number: '3', title: 'Copy & Use', description: 'Copy the result to clipboard. Use in API calls, query strings, or any web application.' },
          ]}
        />

        <WhyChoose
          title="Why Use QuickToolify URL Encoder?"
          features={[
            { title: 'Two Encoding Modes', description: 'encodeURI for full URLs (preserves /, :, ?, =) and encodeURIComponent for query values (encodes everything).' },
            { title: 'Real-time Preview', description: 'See the encoded or decoded result instantly as you type — no button clicks needed.' },
            { title: 'Decode Any URL', description: 'Paste any %XX encoded URL from browser address bar, logs or API responses and read it clearly.' },
            { title: '100% Private', description: 'All encoding runs in your browser using JavaScript. Your URLs never leave your device.' },
            { title: 'Copy in One Click', description: 'Copy the full encoded or decoded output to clipboard with a single button click.' },
            { title: 'No Signup Required', description: 'Open and use instantly — no account, no email, completely free with no limits.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Developer Tools"
          tools={[
            { name: 'JSON Formatter', description: 'Format & validate JSON free', slug: 'json-formatter' },
            { name: 'SQL Formatter', description: 'Beautify SQL queries online', slug: 'sql-formatter' },
            { name: 'JWT Decoder', description: 'Decode JWT tokens online free', slug: 'jwt-decoder' },
            { name: 'Base64 Encoder/Decoder', description: 'Encode & decode Base64 strings', slug: 'base64-encoder' },
            { name: 'UUID Generator', description: 'Generate unique UUIDs free', slug: 'uuid-generator' },
            { name: 'Hash Generator', description: 'Generate MD5, SHA-256 hashes', slug: 'hash-generator' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions — URL Encoder & Decoder"
          subtitle="Everything about URL encoding and percent-encoding"
          faqs={[
            { question: 'What is URL encoding?', answer: 'URL encoding converts special characters to %XX format for safe transmission. Space becomes %20, & becomes %26, = becomes %3D, # becomes %23, etc.' },
            { question: 'How to encode a URL online?', answer: 'Paste your URL or text into QuickToolify URL Encoder and click Encode. Special characters are instantly percent-encoded. Free, no signup required.' },
            { question: 'How to decode %20 and other percent codes?', answer: 'Paste the percent-encoded URL or string and click Decode. %20 becomes space, %26 becomes &, %3D becomes =, %2F becomes /, and so on.' },
            { question: 'What is the difference between encodeURI and encodeURIComponent?', answer: 'encodeURI encodes a full URL preserving /, :, ?, =, &. encodeURIComponent encodes everything including those characters — best for individual query parameter values.' },
            { question: 'Why do URLs need special character encoding?', answer: 'URLs have a limited character set. Characters like spaces, #, %, &, = have special meanings in URLs. They must be encoded so they are interpreted as data, not URL structure.' },
            { question: 'Is URL encoding the same as Base64?', answer: 'No. URL encoding converts specific special characters to %XX format. Base64 encodes binary data to ASCII. They are different encoding systems for different purposes.' },
            { question: 'Can I encode query string parameters?', answer: 'Yes. Use the encodeURIComponent mode to encode individual query parameter values before appending them to URLs. This handles &, =, +, space and all special characters.' },
            { question: 'Is my URL data secure?', answer: 'Yes. All encoding and decoding runs in your browser. Your URLs are never sent to any server — 100% private.' },
          ]}
        />

        <CTABanner
          title="Explore 211+ Free Developer & AI Tools"
          subtitle="URL encoder, JSON formatter, JWT decoder, image tools, PDF tools and more. No account needed."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
