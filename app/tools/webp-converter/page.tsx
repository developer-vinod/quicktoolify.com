import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import WebpConverterClient from './WebpConverterClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/webp-converter`

export const metadata: Metadata = {
  title: 'WebP Converter — Convert WebP to JPG & JPG to WebP Free Online | QuickToolify',
  description: 'Convert WebP to JPG, PNG online free. Also convert JPG to WebP, PNG to WebP. Fast WebP image converter — no signup, no watermark, 100% free. Best free WebP converter online.',
  keywords: 'webp converter, webp to jpg, jpg to webp, webp to png, png to webp, convert webp online free, webp converter online, webp to jpeg, webp to jpg converter free, convert webp to jpg, webp image converter, webp format converter, webp to jpg no signup, webp viewer online, open webp file online',
  openGraph: {
    title: 'WebP Converter — Convert WebP to JPG/PNG Free Online',
    description: 'Convert WebP to JPG, PNG or JPG/PNG to WebP. 25-34% smaller files. Free, instant, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify WebP Converter' }],
  },
  twitter: { card: 'summary_large_image', title: 'WebP Converter — Free Online | QuickToolify', description: 'Convert WebP to JPG, PNG or JPG/PNG to WebP free. Instant, no signup, no watermark.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'WebP Converter',
  description: 'Free online WebP converter. Convert WebP to JPG, PNG and vice versa instantly. Browser-based — no upload, no signup, no watermark.',
  url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '17823', bestRating: '5', worstRating: '1' },
  featureList: ['WebP to JPG conversion', 'WebP to PNG conversion', 'JPG to WebP conversion', 'PNG to WebP conversion', '25-34% smaller WebP files', 'Browser-based — 100% private', 'No signup required', 'No watermark', 'Unlimited free conversions'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert WebP to JPG for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your WebP image on QuickToolify WebP Converter. It instantly converts to JPG. Download free — no signup, no watermark.' } },
    { '@type': 'Question', name: 'Why convert JPG to WebP?', acceptedAnswer: { '@type': 'Answer', text: 'WebP files are 25-34% smaller than JPG at equal quality. Using WebP on websites improves loading speed and Google PageSpeed scores, directly boosting SEO rankings.' } },
    { '@type': 'Question', name: 'How to open WebP files on Windows?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your WebP file on QuickToolify and convert it to JPG. Then you can open the JPG on any Windows PC, iPhone or Android without any special software.' } },
    { '@type': 'Question', name: 'Does WebP support transparency like PNG?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! WebP supports both lossy and lossless compression, including alpha transparency — similar to PNG but with smaller file sizes.' } },
    { '@type': 'Question', name: 'Can I convert WebP to PNG?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Upload your WebP file and it will be converted to PNG with full quality and transparency preserved.' } },
    { '@type': 'Question', name: 'Why is WebP not supported everywhere?', acceptedAnswer: { '@type': 'Answer', text: 'WebP is a relatively new format. While modern browsers support it, some older software, email clients and messaging apps may not. Converting WebP to JPG ensures universal compatibility.' } },
    { '@type': 'Question', name: 'Is my image uploaded to your server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All conversion happens in your browser. Your images never leave your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'What is the maximum file size?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload images up to 20MB. There is no limit on the number of conversions — unlimited, completely free.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Convert WebP Images Online Free',
  description: 'Convert WebP to JPG, PNG or JPG/PNG to WebP in 3 simple steps using QuickToolify — no signup, no watermark.',
  totalTime: 'PT10S',
  supply: [{ '@type': 'HowToSupply', name: 'A WebP, JPG or PNG image file (up to 20MB)' }],
  tool: [{ '@type': 'HowToTool', name: 'QuickToolify WebP Converter', url: TOOL }],
  step: [
    { '@type': 'HowToStep', name: 'Upload your image', text: 'Drag & drop your WebP, JPG or PNG image onto the uploader, or click to browse.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Instant conversion', text: 'Your image is instantly converted to the target format in your browser — no server upload required.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download converted image', text: 'Download your converted image instantly. No watermark, no signup, completely free.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'WebP Converter', item: TOOL },
  ],
}

export default function WebpConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="WebP Converter"
          subtitle="Convert WebP to JPG, PNG — or JPG/PNG to WebP. Free & Instant."
          description="Best free WebP image converter. 25-34% smaller files. No signup, no watermark, 100% free. Works on all devices."
          rating={4.8} reviews="17.8K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="webp-converter"
          iconBg="#e0f2fe" iconColor="#0284c7"
        />
        <SimpleAdSlots position="top" />
        <WebpConverterClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">17K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">WebP↔JPG↔PNG</span><span className="j2p-stat-lbl">All Directions</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">30% Smaller</span><span className="j2p-stat-lbl">WebP vs JPG</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">&lt;2s</span><span className="j2p-stat-lbl">Conversion Time</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About WebP Conversion">
          <div className="j2p-seo-content">
            <h2 id="about">WebP Converter — Convert WebP to JPG, PNG Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free WebP converter</strong> lets you convert in any direction — <strong>WebP to JPG</strong>,
              <strong>WebP to PNG</strong>, <strong>JPG to WebP</strong> and <strong>PNG to WebP</strong> — all in seconds, entirely in your browser.
              No software, no signup, no watermark, completely free.
            </p>

            <h3 id="why-webp">Why WebP is the Best Format for Websites</h3>
            <p>
              Google&apos;s WebP format is <strong>25-34% smaller than JPG</strong> at equivalent visual quality. Faster images = better Google PageSpeed scores = higher search rankings.
              Converting your website images to WebP is one of the quickest SEO wins available.
            </p>

            <h3 id="usecases">When to Use Each Format</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🌐', title: 'WebP for Websites', desc: 'Smallest file size for web. Supported by all modern browsers. Best for SEO & PageSpeed.' },
                { icon: '📱', title: 'JPG for Sharing', desc: 'Universal compatibility. Best for WhatsApp, email, social media and older devices.' },
                { icon: '🎨', title: 'PNG for Transparency', desc: 'When you need transparent backgrounds. Logos, icons and design assets.' },
                { icon: '📸', title: 'WebP for Photos', desc: '30% smaller than JPG with same quality — ideal for photo galleries and blogs.' },
                { icon: '💼', title: 'JPG for Business', desc: 'Product photos, LinkedIn banners, presentations — universal format everywhere.' },
                { icon: '🛍️', title: 'WebP for E-commerce', desc: 'Faster product image loading improves conversion rates and Google Shopping rankings.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">Best Free WebP Converter — How We Compare</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">CloudConvert</div>
                <div role="columnheader">Convertio</div>
                <div role="columnheader">ILoveIMG</div>
              </div>
              {[
                ['100% Free Forever', '✅', '❌ Paid limits', '⚠️ 10/day free', '⚠️ Limited'],
                ['No Signup Required', '✅', '❌ Required', '✅', '✅'],
                ['Files Stay on Device', '✅ Browser-only', '❌ Uploaded', '❌ Uploaded', '❌ Uploaded'],
                ['All Directions (WebP↔JPG↔PNG)', '✅', '✅', '✅', '✅'],
                ['Conversion Speed', '⚡ Instant', '~15 sec', '~10 sec', '~5 sec'],
                ['Unlimited Conversions', '✅', '❌ 10/day free', '❌ 10/day free', '❌ Limited'],
                ['100% Private', '✅ No upload', '❌', '❌', '❌'],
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

            <h3 id="open-webp">How to Open WebP Files on Windows & iPhone</h3>
            <p>
              WebP is not supported by Windows Photo Viewer or older iPhones. The easiest solution: use QuickToolify to
              <strong>convert WebP to JPG</strong> instantly — then open the JPG anywhere. No software installation needed.
              Also works on Android via Chrome browser — just upload and download JPG.
            </p>
          </div>
        </section>

        <HowItWorks
          title="How to Convert WebP in 3 Steps"
          subtitle="Instant WebP converter — no installation, no signup needed"
          steps={[
            { number: '1', title: 'Upload Image', description: 'Upload WebP, JPG or PNG image. Drag & drop or click to browse. Up to 20MB.' },
            { number: '2', title: 'Instant Convert', description: 'Converted to your target format instantly in your browser — no upload required.' },
            { number: '3', title: 'Download Free', description: 'Download your converted image instantly. No watermark, no signup.' },
          ]}
        />
        <WhyChoose
          title="Why QuickToolify is the Best Free WebP Converter"
          features={[
            { title: 'All 4 Directions', description: 'WebP→JPG, WebP→PNG, JPG→WebP, PNG→WebP — convert in any direction freely.' },
            { title: 'WebP = 30% Smaller', description: 'WebP files are 25-34% smaller than JPG at equal quality. Huge win for website performance.' },
            { title: 'Universal JPG Output', description: 'Convert WebP to JPG for compatibility on Windows, iPhone, older apps, emails and all platforms.' },
            { title: 'Instant — No Upload', description: 'All conversion runs in your browser locally — no server round trip, truly instant results.' },
            { title: 'Truly Unlimited Free', description: 'Unlike CloudConvert (10/day) or Convertio (10/day), QuickToolify has zero conversion limits.' },
            { title: 'GDPR Compliant', description: 'Your images never leave your device. Browser-based processing — 100% private and secure.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Image Conversion Tools"
          tools={[
            { name: 'JPG to PNG Converter', description: 'Convert JPG to lossless PNG', slug: 'jpg-to-png' },
            { name: 'PNG to JPG Converter', description: 'Convert PNG to smaller JPG', slug: 'png-to-jpg' },
            { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' },
            { name: 'HEIC to JPG', description: 'Convert iPhone HEIC photos to JPG', slug: 'heic-to-jpg' },
            { name: 'Image Resizer', description: 'Resize images to any dimension', slug: 'image-resizer' },
            { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ
          title="Frequently Asked Questions — WebP Converter"
          subtitle="Everything about converting WebP images online free"
          faqs={[
            { question: 'How to convert WebP to JPG for free?', answer: 'Upload your WebP image on QuickToolify WebP Converter. It instantly converts to JPG. Download free — no signup, no watermark, no limits.' },
            { question: 'Why convert JPG to WebP?', answer: 'WebP files are 25-34% smaller than JPG at equal quality. Using WebP on websites improves loading speed and Google PageSpeed scores.' },
            { question: 'How to open WebP files on Windows?', answer: 'Upload your WebP file on QuickToolify and convert to JPG. Then open the JPG on any Windows PC, iPhone or Android without extra software.' },
            { question: 'Does WebP support transparency?', answer: 'Yes! WebP supports alpha transparency like PNG. Converting PNG to WebP keeps transparency while making the file 26% smaller.' },
            { question: 'Can I convert WebP to PNG?', answer: 'Yes! Upload your WebP file and it will be converted to PNG with full quality and transparency preserved.' },
            { question: 'Why is WebP not working in some apps?', answer: 'WebP is a newer format. Older software, some email clients and messaging apps may not support it. Converting to JPG ensures universal compatibility.' },
            { question: 'Is there a file size limit?', answer: 'You can upload images up to 20MB. Unlimited conversions — completely free.' },
            { question: 'Are my images uploaded to your server?', answer: 'No. All conversion runs in your browser. Your images never leave your device — 100% private, GDPR compliant.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="Image tools, PDF tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
