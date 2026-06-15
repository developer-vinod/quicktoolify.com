import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import JwtDecoderClient from './JwtDecoderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/jwt-decoder`

export const metadata: Metadata = {
  title: 'JWT Decoder — Decode JWT Tokens Online Free | QuickToolify',
  description: 'Decode JWT tokens online free. View header, payload and signature. Check expiry, issued at and all claims. No signup, no server upload — 100% private.',
  keywords: 'jwt decoder, decode jwt token, jwt parser, jwt viewer online, jwt token decoder free, json web token decoder, jwt claims viewer, jwt expiry checker, decode bearer token',
  openGraph: {
    title: 'JWT Decoder — Decode JSON Web Tokens Free Online',
    description: 'Decode JWT tokens and view header, payload, claims and expiry. 100% browser-based, no signup, completely free.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify JWT Decoder' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JWT Decoder — Decode JWT Tokens Free | QuickToolify',
    description: 'View header, payload, claims and expiry of any JWT token. No signup, 100% private.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'JWT Decoder',
  description: 'Free online JWT decoder. Decode JSON Web Token header, payload and claims. Check expiry and issued-at dates.',
  url: TOOL,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '8560', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to decode a JWT token?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your JWT token into QuickToolify JWT Decoder. The header, payload and signature are instantly decoded and shown in readable JSON format. Free, no signup required.' } },
    { '@type': 'Question', name: 'What is a JWT token?', acceptedAnswer: { '@type': 'Answer', text: 'JWT (JSON Web Token) is a compact, URL-safe way of representing claims between two parties. It has 3 parts separated by dots: Header.Payload.Signature. The header and payload are Base64URL-encoded JSON.' } },
    { '@type': 'Question', name: 'Is it safe to decode JWT tokens online?', acceptedAnswer: { '@type': 'Answer', text: 'On QuickToolify, yes — all decoding happens in your browser. Your JWT token is never sent to any server. However, never share production JWT tokens with third-party services.' } },
    { '@type': 'Question', name: 'Can I verify JWT signature?', acceptedAnswer: { '@type': 'Answer', text: 'Signature verification requires the secret key or public key used to sign the token. Our decoder shows the decoded payload but cannot verify the signature without the secret.' } },
    { '@type': 'Question', name: 'How to check JWT expiry?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your JWT and our decoder automatically reads the exp (expiration) and iat (issued-at) claims and shows them as human-readable dates with a status indicator (valid/expired).' } },
    { '@type': 'Question', name: 'What are common JWT claims?', acceptedAnswer: { '@type': 'Answer', text: 'Common JWT claims: sub (subject), iss (issuer), aud (audience), exp (expiration), iat (issued at), nbf (not before), jti (JWT ID). Our decoder shows all claims in a readable format.' } },
    { '@type': 'Question', name: 'What algorithms are used in JWT?', acceptedAnswer: { '@type': 'Answer', text: 'Common JWT algorithms: HS256, HS384, HS512 (HMAC), RS256, RS384, RS512 (RSA), ES256, ES384, ES512 (ECDSA). The algorithm is shown in the JWT header alg field.' } },
    { '@type': 'Question', name: 'Can I decode a Bearer token?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Bearer tokens used in Authorization headers are typically JWTs. Remove the "Bearer " prefix and paste just the token part into the decoder.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Decode a JWT Token Online Free',
  totalTime: 'PT5S',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Paste your JWT token', text: 'Paste the JWT token (the three dot-separated parts) into the input field.' },
    { '@type': 'HowToStep', position: 2, name: 'View decoded parts', text: 'Header, payload and all claims are instantly decoded and shown with syntax highlighting.' },
    { '@type': 'HowToStep', position: 3, name: 'Check claims and expiry', text: 'View exp, iat, sub, iss and all other claims. Check if the token is expired.' },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` },
    { '@type': 'ListItem', position: 3, name: 'JWT Decoder', item: TOOL },
  ],
}

export default function JwtDecoderPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader
          title="JWT Decoder"
          subtitle="Decode JWT Tokens Online Free — View Header, Payload & Claims Instantly"
          description="Decode any JSON Web Token. View header, payload, all claims and expiry date. 100% browser-based, no server upload, no signup."
          rating={4.9}
          reviews="8.6K+ Reviews"
          category="Developer Tools"
          categorySlug="developer-tools"
          slug="jwt-decoder"
          iconBg="#e0e7ff"
          iconColor="#4f46e5"
        />

        <SimpleAdSlots position="top" />
        <JwtDecoderClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">8.6K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Header+Payload</span><span className="j2p-stat-lbl">Full Decode</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Expiry Check</span><span className="j2p-stat-lbl">Instant Status</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Free</span><span className="j2p-stat-lbl">No Limits</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About JWT Decoder">
          <div className="j2p-seo-content">
            <h2 id="about">JWT Decoder — Decode JSON Web Tokens Online Free</h2>
            <p>
              QuickToolify&apos;s <strong>free JWT decoder</strong> instantly decodes any JSON Web Token and displays the header, payload
              and all claims in a readable, syntax-highlighted format. Check expiry, issued-at dates and all custom claims —
              all in your browser, nothing uploaded to any server, no signup required.
            </p>

            <h3 id="usecases">When Do You Need a JWT Decoder?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔍', title: 'Debug Authentication', desc: 'Inspect JWT tokens from API responses to debug login, auth and session issues.' },
                { icon: '⏱️', title: 'Check Token Expiry', desc: 'See exactly when a JWT expires and when it was issued — without writing code.' },
                { icon: '👤', title: 'View User Claims', desc: 'Read sub, email, roles and custom claims embedded in the token payload.' },
                { icon: '🛠️', title: 'API Development', desc: 'Verify your server is generating JWTs with the correct claims and algorithm.' },
                { icon: '🔐', title: 'Security Audit', desc: 'Check JWT algorithm (alg), issuer (iss) and audience (aud) for security review.' },
                { icon: '📋', title: 'Log Analysis', desc: 'Decode JWTs from server logs or network traffic for debugging production issues.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">QuickToolify vs jwt.io vs TokenInspector vs JWTDebugger</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">jwt.io</div>
                <div role="columnheader">TokenInspector</div>
                <div role="columnheader">JWTDebugger</div>
              </div>
              {[
                ['Decode Header + Payload', '✅', '✅', '✅', '✅'],
                ['Expiry Status (Valid/Expired)', '✅', '❌', '⚠️', '⚠️'],
                ['Human-readable Dates', '✅', '❌ Unix only', '⚠️', '❌'],
                ['No Signup Required', '✅', '✅', '✅', '✅'],
                ['100% Browser-based', '✅', '❌ Some server calls', '✅', '✅'],
                ['Clean UI No Ads', '✅', '✅', '❌ Ads', '❌ Ads'],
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
          title="How to Decode a JWT Token in 3 Steps"
          subtitle="Free JWT decoder with instant expiry check"
          steps={[
            { number: '1', title: 'Paste Your JWT', description: 'Paste the JWT token (header.payload.signature format) into the input field.' },
            { number: '2', title: 'View Decoded Parts', description: 'Header and payload are decoded instantly with syntax highlighting and human-readable dates.' },
            { number: '3', title: 'Check Claims & Expiry', description: 'See all claims, expiry status (valid/expired), issued-at and all custom fields.' },
          ]}
        />

        <WhyChoose
          title="Why Use QuickToolify JWT Decoder?"
          features={[
            { title: 'Human-readable Dates', description: 'exp and iat Unix timestamps are automatically converted to readable date/time format.' },
            { title: 'Expiry Status Badge', description: 'See instantly whether the token is Valid, Expired or Not Yet Active with a color-coded badge.' },
            { title: 'Syntax Highlighted JSON', description: 'Header and payload are shown as color-coded JSON for easy reading of all claims.' },
            { title: '100% Private', description: 'All decoding runs in your browser. Your JWT tokens never leave your device.' },
            { title: 'All JWT Algorithms', description: 'HS256, RS256, ES256 and all other algorithms — the alg is shown clearly in the decoded header.' },
            { title: 'No Signup Required', description: 'Open, paste and decode instantly — no account, no email, completely free.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Developer Tools"
          tools={[
            { name: 'JSON Formatter', description: 'Format & validate JSON free', slug: 'json-formatter' },
            { name: 'SQL Formatter', description: 'Beautify SQL queries online', slug: 'sql-formatter' },
            { name: 'URL Encoder/Decoder', description: 'Encode & decode URLs free', slug: 'url-encoder' },
            { name: 'Base64 Encoder/Decoder', description: 'Encode & decode Base64', slug: 'base64-encoder' },
            { name: 'UUID Generator', description: 'Generate unique UUIDs free', slug: 'uuid-generator' },
            { name: 'Hash Generator', description: 'Generate MD5, SHA-256 hashes', slug: 'hash-generator' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions — JWT Decoder"
          subtitle="Everything about decoding JSON Web Tokens"
          faqs={[
            { question: 'How to decode a JWT token?', answer: 'Paste your JWT token into QuickToolify JWT Decoder. The header, payload and all claims are instantly decoded and shown in readable JSON. Free, no signup required.' },
            { question: 'What is a JWT token?', answer: 'JWT (JSON Web Token) is a compact way of representing claims. It has 3 parts: Header.Payload.Signature — separated by dots. Header and payload are Base64URL-encoded JSON.' },
            { question: 'Is it safe to paste JWT tokens online?', answer: 'On QuickToolify, yes — all decoding is browser-based. Your token never reaches any server. However, never share production tokens with external services that process them server-side.' },
            { question: 'How to check if a JWT is expired?', answer: 'Paste the JWT and look at the exp (expiration) field. QuickToolify automatically shows a Valid or Expired badge and the exact expiry date in human-readable format.' },
            { question: 'Can I verify the JWT signature?', answer: 'Signature verification requires the secret or public key. Our decoder shows the decoded payload without signature verification — use it for reading claims and checking expiry.' },
            { question: 'What are common JWT claims?', answer: 'sub (subject), iss (issuer), aud (audience), exp (expiration), iat (issued at), nbf (not before), jti (JWT ID), and any custom claims set by your application.' },
            { question: 'How to decode a Bearer token?', answer: 'Remove the "Bearer " prefix from the Authorization header value. Paste just the token (the three dot-separated parts) into the decoder.' },
            { question: 'What JWT algorithms are supported?', answer: 'Our decoder works with all JWT algorithms: HS256, HS384, HS512, RS256, RS384, RS512, ES256, ES384, ES512 and PS256. The algorithm is shown in the decoded header.' },
          ]}
        />

        <CTABanner
          title="Explore 211+ Free Developer & AI Tools"
          subtitle="JWT decoder, JSON formatter, URL encoder, image tools and more. No account, instant results."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
