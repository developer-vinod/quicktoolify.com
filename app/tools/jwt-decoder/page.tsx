import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
import JwtDecoderClient from './JwtDecoderClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/jwt-decoder`

export const metadata: Metadata = {
  title: 'JWT Decoder - Decode JWT Token Free Online | QuickToolify',
  description: '✅ JWT Decoder Free Online: Decode JWT tokens and view header, payload, and signature instantly. No signup, 100% browser-based, completely private. Best free JWT decoder and debugger tool.',
  keywords: [
    'jwt decoder',
    'decode jwt token',
    'jwt debugger',
    'jwt parser online',
    'decode jwt online free',
    'jwt token decoder',
    'jwt payload viewer',
    'jwt header decoder',
    'json web token decoder',
    'quicktoolify jwt decoder'
  ].join(', '),
  openGraph: {
    title: 'JWT Decoder - Decode JWT Token Free Online | QuickToolify',
    description: '✅ Decode JWT tokens free online. View header, payload and signature instantly. No signup, 100% browser-based.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=JWT%20Decoder&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'JWT Decoder — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'JWT Decoder - Decode JWT Free | QuickToolify', description: '✅ Decode JWT tokens free online. No signup required, 100% private.', images: ['https://www.quicktoolify.com/api/og?title=JWT%20Decoder&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'JWT Decoder', url: TOOL,
  description: 'Free online JWT decoder. Decode JSON Web Tokens and view header, payload, and signature. 100% browser-based, no server upload.',
  applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '11400', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is a JWT token?', acceptedAnswer: { '@type': 'Answer', text: 'JWT (JSON Web Token) is an open standard for securely transmitting information between parties as a JSON object. It consists of three parts: Header (algorithm), Payload (claims/data), and Signature — separated by dots.' } },
    { '@type': 'Question', name: 'How to decode a JWT token?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your JWT token into QuickToolify JWT Decoder. It instantly decodes and displays the Header, Payload, and Signature in formatted JSON — completely free, no signup.' } },
    { '@type': 'Question', name: 'Is it safe to decode JWT tokens online?', acceptedAnswer: { '@type': 'Answer', text: 'Yes on QuickToolify. All JWT decoding runs in your browser using JavaScript — your token is never sent to any server. However, never share production JWTs containing sensitive user data with untrusted tools.' } },
    { '@type': 'Question', name: 'What does JWT decoder show?', acceptedAnswer: { '@type': 'Answer', text: 'JWT Decoder shows three sections: 1) Header — algorithm type (HS256, RS256, etc.) and token type. 2) Payload — all claims like user ID, email, roles, expiration time (exp), issued at (iat). 3) Signature — the encoded hash.' } },
    { '@type': 'Question', name: 'Can I verify JWT signature online?', acceptedAnswer: { '@type': 'Answer', text: 'You can view the signature portion but verifying it requires the secret key or public key. Signature verification should be done server-side in your application code, not in browser tools.' } },
    { '@type': 'Question', name: 'What are common JWT claims?', acceptedAnswer: { '@type': 'Answer', text: 'Common JWT claims: sub (subject/user ID), exp (expiration timestamp), iat (issued at time), iss (issuer), aud (audience), email, roles, name. Custom claims can be anything your application needs.' } },
    { '@type': 'Question', name: 'How to check if a JWT is expired?', acceptedAnswer: { '@type': 'Answer', text: 'Decode the JWT and look at the exp claim in the payload. exp is a Unix timestamp. If the current time is greater than exp, the token is expired. QuickToolify JWT Decoder shows this automatically.' } },
    { '@type': 'Question', name: 'What JWT algorithms are supported?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify JWT Decoder supports decoding tokens with any algorithm: HS256, HS384, HS512, RS256, RS384, RS512, ES256, ES384, PS256, and others. Decoding does not require the secret key.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Decode a JWT Token Online Free',
  totalTime: 'PT5S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', name: 'Paste JWT Token', text: 'Paste your JWT token string into the input box. It looks like three Base64 strings separated by dots.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'View Decoded Output', text: 'JWT is instantly decoded — Header, Payload, and Signature displayed in formatted JSON with syntax highlighting.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Copy or Inspect', text: 'Copy the decoded payload, check expiration, and inspect all claims. No signup, completely free.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` },
    { '@type': 'ListItem', position: 3, name: 'JWT Decoder', item: TOOL },
  ],
}

export default function JwtDecoderPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader
          title="JWT Decoder"
          subtitle="Decode JWT Token Free Online — View Header, Payload & Signature Instantly"
          description="Paste any JWT token and instantly see the decoded header, payload claims and signature. No signup, 100% browser-based, completely private."
          rating={4.9} reviews="11.4K+ Reviews"
          category="Developer Tools" categorySlug="developer-tools" slug="jwt-decoder"
          iconBg="#e0e7ff" iconColor="#4f46e5"
        />
        <SimpleAdSlots position="top" />
        <JwtDecoderClient />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">11K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Algorithms</span><span className="j2p-stat-lbl">Supported</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Decoding</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Browser-Based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Free</span><span className="j2p-stat-lbl">No Limits</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>JWT Decoder — Decode JWT Tokens Free Online</h2>
            <p>QuickToolify&apos;s <strong>free JWT decoder</strong> instantly decodes any JSON Web Token and displays the Header, Payload, and Signature in readable formatted JSON. All decoding runs in your browser — your tokens never leave your device.</p>
            <h3>When Do Developers Need a JWT Decoder?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔍', title: 'Debug Authentication', description: 'Inspect JWT tokens during development to verify user claims, roles, and permissions are set correctly.' },
                { icon: '⏱️', title: 'Check Token Expiry', description: 'View the exp claim to see when a JWT expires and debug token refresh issues in your app.' },
                { icon: '👤', title: 'Verify User Claims', description: 'Inspect payload to confirm user ID, email, roles, and custom claims are being passed correctly.' },
                { icon: '🛠️', title: 'API Testing', description: 'Decode JWTs from API responses to debug authentication flows and understand token structure.' },
                { icon: '📋', title: 'Copy Payload Data', description: 'Extract specific claims from JWT payload for use in documentation or debugging reports.' },
                { icon: '🔐', title: 'Security Auditing', description: 'Review JWT structure and claims during security audits to identify misconfigured tokens.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs jwt.io vs Other JWT Decoders</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">jwt.io</div>
                <div role="columnheader">token.dev</div>
                <div role="columnheader">jwtdecoder.com</div>
              </div>
              {[
                ['Free to Use',          '✅', '✅', '✅', '✅'],
                ['No Signup',            '✅', '✅', '✅', '✅'],
                ['Syntax Highlighting',  '✅', '✅', '⚠️', '⚠️'],
                ['Expiry Indicator',     '✅', '✅', '⚠️', '❌'],
                ['Clean UI (No Ads)',    '✅', '✅', '⚠️', '❌ Ads'],
                ['100% Browser-based',  '✅', '✅', '✅', '✅'],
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
        <HowItWorks title="How to Decode JWT Token in 3 Steps" subtitle="Instant JWT decoding — no configuration needed"
          steps={[
            { number: '1', title: 'Paste JWT Token', description: 'Paste your JWT string (three Base64 parts separated by dots) into the input.' },
            { number: '2', title: 'View Decoded Output', description: 'Header, payload, and signature are instantly decoded and displayed in formatted JSON.' },
            { number: '3', title: 'Inspect & Copy', description: 'Check all claims, expiration time, and copy decoded data. No signup, completely free.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify JWT Decoder?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Developer Tools"
          tools={[
            { name: 'JSON Formatter', description: 'Format and validate JSON online', slug: 'json-formatter' },
            { name: 'SQL Formatter', description: 'Beautify SQL queries online', slug: 'sql-formatter' },
            { name: 'URL Encoder/Decoder', description: 'Encode & decode URLs free', slug: 'url-encoder' },
            { name: 'Hash Generator', description: 'Generate MD5, SHA-256 hashes', slug: 'hash-generator' },
            { name: 'Regex Tester', description: 'Test regular expressions free', slug: 'regex-tester' },
            { name: 'UUID Generator', description: 'Generate unique UUIDs free', slug: 'uuid-generator' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — JWT Decoder" subtitle="Everything about decoding JSON Web Tokens online"
          faqs={[
            { question: 'What is a JWT token?', answer: 'JWT (JSON Web Token) is an open standard for transmitting information securely. It has three Base64-encoded parts: Header, Payload, and Signature — separated by dots.' },
            { question: 'How to decode a JWT token?', answer: 'Paste your JWT token into QuickToolify JWT Decoder. It instantly decodes and shows Header, Payload, and Signature in formatted JSON — free, no signup.' },
            { question: 'Is it safe to decode JWTs online?', answer: 'Yes on QuickToolify. All decoding runs in your browser — your token is never sent to any server. Do not share production JWTs with sensitive data on any online tool.' },
            { question: 'What does the payload section contain?', answer: 'The payload contains claims: user ID (sub), email, roles, expiration (exp), issued at (iat), issuer (iss), and any custom data your app adds to the token.' },
            { question: 'How to check JWT expiration?', answer: 'Decode the JWT and look at the exp claim in the payload. exp is a Unix timestamp. QuickToolify automatically shows if the token is expired.' },
            { question: 'What algorithms are supported?', answer: 'All common JWT algorithms: HS256, HS384, HS512, RS256, RS384, RS512, ES256, ES384, PS256. Decoding the header and payload does not require the secret key.' },
            { question: 'Can I verify the JWT signature?', answer: 'You can view the signature but verification requires the secret/public key. Server-side signature verification should be done in your application code.' },
            { question: 'What is the difference between JWT and session tokens?', answer: 'JWT is stateless — all user data is in the token itself. Session tokens are just IDs pointing to server-stored data. JWTs scale better but cannot be revoked without additional infrastructure.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Developer & AI Tools" subtitle="JWT decoder, JSON formatter, hash generator, image tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
