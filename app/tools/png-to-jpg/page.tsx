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
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/png-to-jpg`

export const metadata: Metadata = {
  title: 'PNG to JPG Converter — Convert PNG to JPG Free Online | QuickToolify',
  description: 'Convert PNG to JPG online FREE instantly. Reduce PNG file size by converting to JPEG. High quality PNG to JPG converter — no signup, no watermark, 100% free. Up to 5x smaller file size.',
  keywords: 'png to jpg, convert png to jpg, png to jpeg, png to jpg converter, png to jpg free, png to jpg online, convert png to jpeg free, png converter online, change png to jpg, png jpg converter, png to jpg high quality, reduce png file size, png to jpg without losing quality, png to jpg 100kb, png to jpg 50kb, png to jpg for whatsapp',
  openGraph: {
    title: 'PNG to JPG Converter — Convert PNG to JPG Free Online',
    description: 'Convert PNG to JPG instantly. Up to 5x smaller file size, universal compatibility. No signup, no watermark, 100% free.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify PNG to JPG Converter' }],
  },
  twitter: { card: 'summary_large_image', title: 'PNG to JPG Converter — Free Online | QuickToolify', description: 'Convert PNG to JPG free. Up to 5x smaller file. No signup, no watermark.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'PNG to JPG Converter',
  description: 'Free online PNG to JPG converter. Convert PNG images to smaller JPEG format instantly. Browser-based — no upload, no signup, no watermark.',
  url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '19412', bestRating: '5', worstRating: '1' },
  featureList: ['PNG to JPG conversion', 'Up to 5x smaller file size', 'White background fill for transparent PNGs', 'High quality 92% JPEG encoding', 'Browser-based — 100% private', 'No signup required', 'No watermark', 'Unlimited free conversions'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert PNG to JPG for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PNG image on QuickToolify PNG to JPG Converter. The tool instantly converts it to JPG format. Download free — no signup, no watermark, no limits.' } },
    { '@type': 'Question', name: 'Will converting PNG to JPG reduce quality?', acceptedAnswer: { '@type': 'Answer', text: 'Minimal quality loss may occur since JPG uses lossy compression, but our converter uses high quality 92% JPEG settings to keep your image looking virtually identical to the original.' } },
    { '@type': 'Question', name: 'What happens to PNG transparency when converting to JPG?', acceptedAnswer: { '@type': 'Answer', text: 'JPG does not support transparency. Transparent areas in your PNG are automatically filled with a clean white background in the JPG output.' } },
    { '@type': 'Question', name: 'Why should I convert PNG to JPG?', acceptedAnswer: { '@type': 'Answer', text: 'JPG files are 3-5x smaller than PNG. This makes them load faster on websites, easier to send via email and WhatsApp, and compatible with all platforms.' } },
    { '@type': 'Question', name: 'Is my image uploaded to QuickToolify servers?', acceptedAnswer: { '@type': 'Answer', text: 'No. All conversion runs entirely in your browser. Your images never leave your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'How to convert PNG to JPG for WhatsApp?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PNG on QuickToolify, convert to JPG. JPG files are much smaller than PNG so they upload faster on WhatsApp and consume less data.' } },
    { '@type': 'Question', name: 'Can I convert PNG to JPEG?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! JPEG and JPG are identical formats. Our tool outputs a .jpg file which is exactly the same as .jpeg.' } },
    { '@type': 'Question', name: 'What is the file size limit?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload PNG files up to 20MB. There is no limit on the number of files you can convert — unlimited, completely free.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Convert PNG to JPG Online Free',
  description: 'Convert your PNG image to smaller JPG format in 3 simple steps using QuickToolify — no signup, no watermark.',
  totalTime: 'PT10S',
  supply: [{ '@type': 'HowToSupply', name: 'A PNG image file (up to 20MB)' }],
  tool: [{ '@type': 'HowToTool', name: 'QuickToolify PNG to JPG Converter', url: TOOL }],
  step: [
    { '@type': 'HowToStep', name: 'Upload PNG file', text: 'Drag & drop your PNG image onto the uploader, or click to browse. Supports PNG files up to 20MB.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Instant conversion', text: 'Your PNG is instantly converted to high-quality JPG format in your browser. Transparent areas are filled with white background.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download JPG file', text: 'Download your smaller JPG file instantly. No watermark, no signup, completely free.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'PNG to JPG Converter', item: TOOL },
  ],
}

export default function PngToJpgPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="PNG to JPG Converter"
          subtitle="Convert PNG to JPG Online Free — Up to 5x Smaller File Size."
          description="Convert PNG to JPEG instantly. Smaller file for web, email & social media. No signup, no watermark, 100% free."
          rating={4.8} reviews="19.4K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="png-to-jpg"
          iconBg="#fef3c7" iconColor="#d97706"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="png-to-jpg" toolName="PNG to JPG Converter"
          outputExt="jpg" acceptTypes="image/png" acceptLabel="PNG"
          actionLabel="Convert to JPG" accentColor="#d97706"
        />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">19K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Up to 5x</span><span className="j2p-stat-lbl">Smaller File Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">92%</span><span className="j2p-stat-lbl">JPEG Quality</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">&lt;2s</span><span className="j2p-stat-lbl">Conversion Time</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About PNG to JPG Conversion">
          <div className="j2p-seo-content">
            <h2 id="about">PNG to JPG Converter — Convert PNG to JPEG Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free PNG to JPG converter</strong> converts your PNG images to smaller JPEG format instantly in your browser.
              Get a <strong>high quality JPG</strong> from any PNG file in under 2 seconds — no signup, no watermark, completely free.
            </p>

            <h3 id="why">Why Convert PNG to JPG? The File Size Difference</h3>
            <p>
              PNG uses lossless compression which results in large file sizes. JPG uses smart lossy compression that reduces file size by <strong>60-80%</strong> with minimal visual difference.
              A 2MB PNG typically becomes 400-600KB as JPG — <strong>3-5x smaller</strong> — making it perfect for web, email and social sharing.
            </p>

            <h3 id="usecases">When Should You Convert PNG to JPG?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🌐', title: 'Website Images', desc: 'JPG loads faster on websites. Better PageSpeed scores and lower bandwidth costs.' },
                { icon: '📧', title: 'Email Attachments', desc: 'Smaller JPG files fit within email attachment limits (25MB for Gmail).' },
                { icon: '📱', title: 'WhatsApp & Social', desc: 'JPG uploads faster on WhatsApp, Instagram, Facebook and Twitter.' },
                { icon: '💼', title: 'Presentations', desc: 'Smaller images make PowerPoint/Google Slides files much lighter.' },
                { icon: '🛍️', title: 'E-commerce', desc: 'Product images load faster, improving conversion rate and SEO.' },
                { icon: '📂', title: 'Storage Saving', desc: 'Convert photo libraries from PNG to JPG to save disk space.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">QuickToolify vs Other PNG to JPG Converters</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">ILoveIMG</div>
                <div role="columnheader">CloudConvert</div>
                <div role="columnheader">Convertio</div>
              </div>
              {[
                ['100% Free Forever', '✅', '⚠️ Limited', '❌ Paid limits', '⚠️ 10/day free'],
                ['No Signup Required', '✅', '✅', '❌ Required', '✅'],
                ['Files Stay on Device', '✅ Browser-only', '❌ Uploaded', '❌ Uploaded', '❌ Uploaded'],
                ['No Watermark', '✅', '✅', '✅', '✅'],
                ['Conversion Speed', '⚡ Instant', '~5 sec', '~15 sec', '~10 sec'],
                ['Unlimited Conversions', '✅', '❌ Limited', '❌ 10/day free', '❌ 10/day free'],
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

            <h3 id="transparency">What Happens to PNG Transparency?</h3>
            <p>
              JPG format does not support transparency (alpha channel). When you convert a transparent PNG to JPG,
              our tool automatically fills transparent areas with a clean <strong>white background</strong>.
              If you need a <strong>transparent PNG</strong> instead, use our{' '}
              <Link href="/tools/image-background-remover" className="j2p-inline-link">Background Remover</Link> or{' '}
              <Link href="/tools/jpg-to-png" className="j2p-inline-link">JPG to PNG converter</Link>.
            </p>
          </div>
        </section>

        <HowItWorks
          title="How to Convert PNG to JPG in 3 Steps"
          subtitle="Fastest free PNG to JPG converter online — under 2 seconds"
          steps={[
            { number: '1', title: 'Upload PNG', description: 'Upload your PNG image. Drag & drop or click to browse. Up to 20MB.' },
            { number: '2', title: 'Auto Convert', description: 'PNG is instantly converted to high quality JPG format in your browser.' },
            { number: '3', title: 'Download JPG', description: 'Download your smaller JPG file free. No watermark, no signup.' },
          ]}
        />
        <WhyChoose
          title="Why QuickToolify is the Best PNG to JPG Converter"
          features={[
            { title: 'Up to 5x Smaller File', description: 'JPG is much smaller than PNG — faster uploads, email sharing & website loading.' },
            { title: '92% Quality JPEG Output', description: 'Our encoder uses 92% JPEG quality — visually identical to the original PNG.' },
            { title: 'White Background Fill', description: 'Transparent PNG areas are cleanly filled with white background in the JPG output.' },
            { title: 'Instant — Under 2 Seconds', description: 'All conversion runs in your browser locally — no upload wait, instant result.' },
            { title: 'Unlimited Free Conversions', description: 'No monthly limits (unlike Convertio 10/day). Convert as many PNGs as you need.' },
            { title: 'GDPR Compliant — Zero Upload', description: 'Your images never leave your device. Browser-based processing — 100% private.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Image Conversion Tools"
          tools={[
            { name: 'JPG to PNG Converter', description: 'Convert JPG to PNG format free', slug: 'jpg-to-png' },
            { name: 'Image Compressor', description: 'Compress PNG/JPG without quality loss', slug: 'image-compressor' },
            { name: 'Image Background Remover', description: 'Remove image background with AI', slug: 'image-background-remover' },
            { name: 'WebP Converter', description: 'Convert WebP to JPG/PNG free', slug: 'webp-converter' },
            { name: 'Image Resizer', description: 'Resize images to any dimension', slug: 'image-resizer' },
            { name: 'HEIC to JPG', description: 'Convert iPhone HEIC photos to JPG', slug: 'heic-to-jpg' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ
          title="Frequently Asked Questions — PNG to JPG Converter"
          subtitle="Everything about converting PNG to JPG online free"
          faqs={[
            { question: 'How to convert PNG to JPG for free?', answer: 'Upload your PNG on QuickToolify PNG to JPG Converter. It instantly converts to JPG. Download free — no signup, no watermark, no limits.' },
            { question: 'Will converting PNG to JPG reduce quality?', answer: 'Minimal. Our converter uses 92% JPEG quality which looks virtually identical to the original PNG while being 3-5x smaller.' },
            { question: 'What happens to PNG transparency when converting to JPG?', answer: 'JPG does not support transparency. Transparent areas are automatically filled with a clean white background in the JPG output.' },
            { question: 'Why convert PNG to JPG?', answer: 'JPG files are 60-80% smaller than PNG. Ideal for websites (faster loading), email attachments, WhatsApp sharing and social media uploads.' },
            { question: 'How to convert PNG to JPG for WhatsApp?', answer: 'Upload your PNG and convert to JPG. The smaller JPG file uploads faster on WhatsApp and consumes less mobile data.' },
            { question: 'Can I convert PNG to JPEG?', answer: 'Yes! JPEG and JPG are identical formats. Our tool outputs a .jpg file which is exactly the same as .jpeg.' },
            { question: 'Is there a file size limit?', answer: 'You can upload PNG files up to 20MB. No limit on how many files you convert — unlimited, completely free.' },
            { question: 'Are my images uploaded to your servers?', answer: 'No. All processing runs in your browser. Your images never leave your device — 100% private, GDPR compliant.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="Image tools, PDF tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
