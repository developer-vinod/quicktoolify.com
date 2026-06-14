import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import JpgToPngUploaderClient from './JpgToPngUploaderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/jpg-to-png`

/* ─── SEO METADATA ─────────────────────────────────────── */
export const metadata: Metadata = {
  title: 'JPG to PNG Converter — Convert JPG to PNG Free Online | QuickToolify',
  description:
    'Convert JPG to PNG online FREE in seconds. 100% lossless quality. Supports transparent background, high-quality output. No signup, no watermark. Convert JPEG to PNG instantly — the #1 free JPG to PNG converter.',
  keywords:
    'jpg to png, convert jpg to png, jpg to png converter, jpeg to png, jpg to png free, jpg to png online, jpg to png transparent, jpg to png transparent free, jpg to png high quality, jpg to png 50kb, jpg to png 1mb, convert jpeg to png free, jpg png converter online free, change jpg to png, online jpg to png, jpg to png no watermark, jpg to png without background, convert jpg image to png',
  openGraph: {
    title: 'JPG to PNG Converter — Lossless Quality, Transparent Background, 100% Free',
    description:
      'Convert JPG to PNG in 1 click. Lossless quality, transparency support. No signup, no watermark. Trusted by 1M+ users worldwide.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: `${SITE}/logo/quicktoolify-logo.png`,
        width: 1200,
        height: 630,
        alt: 'QuickToolify JPG to PNG Converter — Free Online Tool',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JPG to PNG Converter — Free, Fast & Lossless | QuickToolify',
    description:
      'Convert JPEG to PNG free online. Lossless quality, transparent background support. No signup, no watermark.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
}

/* ─── SCHEMA.ORG — SoftwareApplication ─────────────────── */
const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'JPG to PNG Converter',
  description:
    'Free online JPG to PNG converter. Convert JPEG images to lossless PNG format with full transparency support. No signup, no watermark, 100% browser-based.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '22147',
    bestRating: '5',
    worstRating: '1',
  },
  featureList: [
    'JPG to PNG lossless conversion',
    'JPEG to PNG support',
    'Transparent background PNG output',
    'High quality output — no compression',
    'Browser-based — no upload to server',
    'No signup required',
    'No watermark',
    'Unlimited free conversions',
    'Works on mobile, tablet & desktop',
  ],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

/* ─── SCHEMA.ORG — FAQPage ──────────────────────────────── */
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How to convert JPG to PNG for free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Upload your JPG image on QuickToolify JPG to PNG Converter. The tool instantly converts it to lossless PNG format in your browser. Download your PNG file free — no signup, no watermark, no limits.',
      },
    },
    {
      '@type': 'Question',
      name: 'How to convert JPG to PNG transparent background?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Convert your JPG to PNG first using our free tool. Then use our Image Background Remover to make the background transparent. PNG format fully supports alpha transparency — perfect for logos and design assets.',
      },
    },
    {
      '@type': 'Question',
      name: 'Will converting JPG to PNG reduce image quality?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. PNG is a lossless format. Converting JPG to PNG preserves all visual information from the original — zero quality degradation during the conversion process.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between JPG and PNG?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'JPG uses lossy compression — smaller file size but slight quality loss. PNG uses lossless compression — larger file size but perfect quality with support for transparent backgrounds. Use PNG for logos, icons, screenshots and design elements.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I convert JPEG to PNG with this tool?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! JPEG and JPG are the same format. Our tool accepts both .jpg and .jpeg files and converts them to PNG format instantly.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why is my converted PNG file larger than the original JPG?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PNG is lossless so it stores more pixel data than compressed JPG. A PNG file is typically 3–5× larger than a JPG of the same image. This is normal and indicates better quality preservation.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is my image uploaded to QuickToolify servers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. All conversion happens entirely in your browser using JavaScript. Your image never leaves your device and is never sent to any server — 100% private.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the maximum file size for JPG to PNG conversion?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can upload JPG files up to 20MB. There is no limit on how many files you can convert — unlimited free conversions.',
      },
    },
  ],
}

/* ─── SCHEMA.ORG — HowTo ────────────────────────────────── */
const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Convert JPG to PNG Online Free',
  description: 'Convert your JPG or JPEG image to lossless PNG format in 3 simple steps using QuickToolify — no signup or watermark.',
  totalTime: 'PT10S',
  supply: [{ '@type': 'HowToSupply', name: 'A JPG or JPEG image file (up to 20MB)' }],
  tool: [{ '@type': 'HowToTool', name: 'QuickToolify JPG to PNG Converter', url: TOOL }],
  step: [
    {
      '@type': 'HowToStep',
      name: 'Upload your JPG file',
      text: 'Drag & drop your JPG or JPEG image onto the uploader, or click "Choose Image File" to browse. Supports JPG, JPEG up to 20MB.',
      url: TOOL,
      position: 1,
    },
    {
      '@type': 'HowToStep',
      name: 'Instant JPG to PNG conversion',
      text: 'QuickToolify instantly converts your JPG to lossless PNG format — entirely in your browser. No upload, no waiting.',
      url: TOOL,
      position: 2,
    },
    {
      '@type': 'HowToStep',
      name: 'Download your PNG file',
      text: 'Click "Download PNG" to save your converted PNG file. No watermark, no signup, completely free.',
      url: TOOL,
      position: 3,
    },
  ],
}

/* ─── SCHEMA.ORG — BreadcrumbList ──────────────────────── */
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'JPG to PNG Converter', item: TOOL },
  ],
}

/* ══════════════════════════════════════════════════════════
   PAGE COMPONENT
══════════════════════════════════════════════════════════ */
export default function JpgToPngPage() {
  return (
    <>
      {/* Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="image-tools">

        {/* ── TOOL HEADER ── */}
        <ToolHeader
          title="JPG to PNG Converter"
          subtitle="Convert JPG to PNG Online Free — Lossless Quality, Transparent Background Support."
          description="Convert JPEG to PNG instantly in your browser. High quality, no watermark, no signup. 100% free JPG to PNG converter trusted by 1M+ users."
          rating={4.9}
          reviews="22.1K+ Reviews"
          category="Image Tools"
          categorySlug="image-tools"
          slug="jpg-to-png"
          iconBg="#ede9fe"
          iconColor="#7c3aed"
        />

        {/* ── AD TOP ── */}
        <SimpleAdSlots position="top" />

        {/* ── CORE UPLOADER (custom, feature-rich) ── */}
        <JpgToPngUploaderClient />

        {/* ── TRUST STATS BAR ── */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat">
            <span className="j2p-stat-num">22K+</span>
            <span className="j2p-stat-lbl">5-Star Reviews</span>
          </div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat">
            <span className="j2p-stat-num">1M+</span>
            <span className="j2p-stat-lbl">Images Converted</span>
          </div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat">
            <span className="j2p-stat-num">0%</span>
            <span className="j2p-stat-lbl">Quality Loss</span>
          </div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat">
            <span className="j2p-stat-num">&lt;2s</span>
            <span className="j2p-stat-lbl">Avg Conversion Time</span>
          </div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat">
            <span className="j2p-stat-num">100%</span>
            <span className="j2p-stat-lbl">Private & Secure</span>
          </div>
        </div>

        {/* ── AD BETWEEN ── */}
        <SimpleAdSlots position="between" />

        {/* ── RICH SEO CONTENT BLOCK ── */}
        <section className="j2p-seo-section" aria-label="About JPG to PNG Conversion">
          {/* Visual format comparison */}
          <div className="j2p-format-compare">
            <div className="j2p-format-card j2p-jpg-card">
              <div className="j2p-format-badge">JPG / JPEG</div>
              <ul className="j2p-format-list">
                <li><span className="j2p-check j2p-green">✓</span> Smaller file size</li>
                <li><span className="j2p-check j2p-green">✓</span> Great for photos</li>
                <li><span className="j2p-check j2p-red">✗</span> Lossy compression</li>
                <li><span className="j2p-check j2p-red">✗</span> No transparency</li>
                <li><span className="j2p-check j2p-red">✗</span> Quality degrades on save</li>
              </ul>
            </div>
            <div className="j2p-format-arrow" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
              <span>Convert Free</span>
            </div>
            <div className="j2p-format-card j2p-png-card">
              <div className="j2p-format-badge j2p-badge-purple">PNG</div>
              <ul className="j2p-format-list">
                <li><span className="j2p-check j2p-green">✓</span> Lossless quality</li>
                <li><span className="j2p-check j2p-green">✓</span> Transparent background</li>
                <li><span className="j2p-check j2p-green">✓</span> Perfect for logos & icons</li>
                <li><span className="j2p-check j2p-green">✓</span> No quality loss on save</li>
                <li><span className="j2p-check j2p-green">✓</span> Supported everywhere</li>
              </ul>
            </div>
          </div>

          <div className="j2p-seo-content">
            <h2 id="about">JPG to PNG Converter — Convert JPEG to PNG Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free JPG to PNG converter</strong> instantly converts your JPEG images to{' '}
              <strong>lossless PNG format</strong> entirely in your browser. Upload any JPG or JPEG file and download
              your high-quality PNG in under 2 seconds — no signup, no watermark, no hidden charges.
            </p>

            <h3 id="transparent">How to Convert JPG to PNG with Transparent Background</h3>
            <p>
              Want a <strong>JPG to PNG transparent</strong> result? Here&apos;s the 2-step process:
            </p>
            <ol className="j2p-steps-list">
              <li>
                <strong>Step 1:</strong> Convert your JPG to PNG using this tool (PNG supports transparency, JPG does not).
              </li>
              <li>
                <strong>Step 2:</strong> Use our{' '}
                <Link href="/tools/image-background-remover" className="j2p-inline-link">
                  AI Background Remover
                </Link>{' '}
                to remove the background and get a fully transparent PNG.
              </li>
            </ol>

            <h3 id="quality">JPG vs PNG Quality — Why PNG Wins for Design</h3>
            <p>
              JPG uses <strong>lossy compression</strong> — every time you save a JPG it loses a little quality.
              PNG uses <strong>lossless compression</strong> — zero quality loss, every single save. This makes PNG
              the professional choice for <strong>logos, UI assets, screenshots, icons and digital artwork</strong>.
              Converting your JPG to PNG locks in quality permanently.
            </p>

            <h3 id="usecases">When Should You Convert JPG to PNG?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎨', title: 'Logo & Branding', desc: 'Need a transparent logo? Convert JPG → PNG → remove background.' },
                { icon: '💻', title: 'Web Development', desc: 'PNG for UI screenshots, icons and images requiring transparency.' },
                { icon: '📱', title: 'App Design', desc: 'App icons and UI elements need PNG for alpha channel support.' },
                { icon: '🖨️', title: 'Print & Publishing', desc: 'PNG preserves full quality for high-resolution print design.' },
                { icon: '📊', title: 'Presentations', desc: 'PowerPoint & Google Slides work better with PNG transparency.' },
                { icon: '🛍️', title: 'E-commerce', desc: 'Product images on white/transparent background need PNG format.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div>
                    <strong>{uc.title}</strong>
                    <p>{uc.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 id="competitor">Better Than ILoveIMG, CloudConvert & Canva — Here&apos;s Why</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">ILoveIMG</div>
                <div role="columnheader">CloudConvert</div>
                <div role="columnheader">Canva</div>
              </div>
              {[
                ['100% Free Forever', '✅', '⚠️ Limited', '❌ Paid', '⚠️ Limited'],
                ['No Signup Required', '✅', '✅', '❌ Required', '❌ Required'],
                ['Files Stay on Device', '✅ Browser-only', '❌ Uploaded', '❌ Uploaded', '❌ Uploaded'],
                ['No Watermark', '✅', '✅', '✅', '⚠️ Free has limits'],
                ['Unlimited Conversions', '✅', '❌ 30/month', '❌ 10/day free', '⚠️ Limited'],
                ['Conversion Speed', '⚡ &lt;2 sec', '~5 sec', '~10 sec', '~8 sec'],
                ['Privacy (No Upload)', '✅ 100%', '❌', '❌', '❌'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature">{row[0]}</div>
                  <div role="cell" className="j2p-us-col j2p-ct-us" dangerouslySetInnerHTML={{ __html: row[1] }} />
                  <div role="cell" dangerouslySetInnerHTML={{ __html: row[2] }} />
                  <div role="cell" dangerouslySetInnerHTML={{ __html: row[3] }} />
                  <div role="cell" dangerouslySetInnerHTML={{ __html: row[4] }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <HowItWorks
          title="How to Convert JPG to PNG in 3 Steps"
          subtitle="Fastest free JPG to PNG converter — results in under 2 seconds"
          steps={[
            {
              number: '1',
              title: 'Upload JPG File',
              description: 'Drag & drop your JPG or JPEG image, or click to browse. Supports files up to 20MB.',
            },
            {
              number: '2',
              title: 'Instant Conversion',
              description: 'Your JPG is converted to lossless PNG format instantly in your browser — no upload needed.',
            },
            {
              number: '3',
              title: 'Download PNG Free',
              description: 'Download your high-quality PNG instantly. Zero watermark, zero signup, zero cost.',
            },
          ]}
        />

        {/* ── WHY CHOOSE ── */}
        <WhyChoose
          title="Why QuickToolify JPG to PNG Converter is #1"
          features={[
            {
              title: 'Zero Quality Loss — Lossless PNG',
              description: 'Our converter outputs 100% lossless PNG. Your image is visually identical to the original JPG — every pixel preserved.',
            },
            {
              title: 'Transparent Background Ready',
              description: 'PNG supports full alpha transparency. Convert to PNG first, then use our Background Remover to create transparent PNGs.',
            },
            {
              title: 'Conversion in Under 2 Seconds',
              description: 'Browser-based WebAssembly processing ensures lightning-fast conversion — no server round trips, no waiting.',
            },
            {
              title: 'Completely Private — No Upload',
              description: 'Your image never leaves your device. All processing is local in your browser — GDPR compliant, 100% private.',
            },
            {
              title: 'Unlimited Free — No Account',
              description: 'No monthly limits. No signup. No credit card. Convert as many JPG files to PNG as you need, forever free.',
            },
            {
              title: 'Works on All Devices',
              description: 'Desktop, tablet, or mobile — Chrome, Firefox, Safari or Edge. Convert JPG to PNG on any device, any browser.',
            },
          ]}
        />

        {/* ── AD MIDDLE ── */}
        <SimpleAdSlots position="middle" />

        {/* ── RELATED TOOLS ── */}
        <RelatedTools
          title="More Free Image Conversion Tools"
          tools={[
            { name: 'PNG to JPG Converter', description: 'Convert PNG to JPG — 5x smaller file size', slug: 'png-to-jpg' },
            { name: 'Image Background Remover', description: 'AI removes background — transparent PNG', slug: 'image-background-remover' },
            { name: 'Image Compressor', description: 'Compress PNG/JPG without quality loss', slug: 'image-compressor' },
            { name: 'WebP Converter', description: 'Convert WebP ↔ JPG/PNG free', slug: 'webp-converter' },
            { name: 'Image Resizer', description: 'Resize images to any dimension free', slug: 'image-resizer' },
            { name: 'HEIC to JPG', description: 'Convert iPhone HEIC photos to JPG', slug: 'heic-to-jpg' },
          ]}
        />

        {/* ── AD BETWEEN ── */}
        <SimpleAdSlots position="between" />

        {/* ── FAQ ── */}
        <FAQ
          title="Frequently Asked Questions — JPG to PNG Converter"
          subtitle="Everything about converting JPG to PNG online free"
          faqs={[
            {
              question: 'How to convert JPG to PNG for free?',
              answer:
                'Upload your JPG on QuickToolify JPG to PNG Converter. It instantly converts to lossless PNG in your browser. Download free — no signup, no watermark, no limits.',
            },
            {
              question: 'How to convert JPG to PNG with transparent background?',
              answer:
                'Convert JPG to PNG using our tool, then use our Image Background Remover to make the background transparent. PNG supports full alpha transparency — perfect for logos, icons and stickers.',
            },
            {
              question: 'Will converting JPG to PNG reduce quality?',
              answer:
                'No. PNG is lossless. Your converted PNG will be visually identical to the original JPG — zero quality degradation.',
            },
            {
              question: 'What is the difference between JPG and PNG?',
              answer:
                'JPG is lossy (smaller file size, some quality loss). PNG is lossless (larger file, perfect quality, supports transparency). Use PNG for graphics, logos, screenshots and design work.',
            },
            {
              question: 'Can I convert JPEG to PNG with this tool?',
              answer:
                'Yes! JPEG and JPG are identical formats. Both .jpg and .jpeg files are fully supported and converted to PNG instantly.',
            },
            {
              question: 'Why is my converted PNG file larger than the JPG?',
              answer:
                'PNG is lossless so it stores more pixel data than compressed JPG. A PNG is typically 3–5× larger than the equivalent JPG — this is normal and means better quality.',
            },
            {
              question: 'Is my image uploaded to QuickToolify servers?',
              answer:
                'No. All processing runs entirely in your browser using JavaScript. Your image never leaves your device — 100% private and GDPR compliant.',
            },
            {
              question: 'Is there a file size limit for JPG to PNG conversion?',
              answer:
                'You can upload JPG files up to 20MB. There is no limit on the number of files you can convert — unlimited, completely free.',
            },
          ]}
        />

        {/* ── CTA BANNER ── */}
        <CTABanner
          title="Explore 211+ Free AI-Powered Tools"
          subtitle="Image tools, PDF tools, SEO tools, developer tools and more. No account, no hidden charges — just instant results."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
