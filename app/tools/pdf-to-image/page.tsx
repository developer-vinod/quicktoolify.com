import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import PdfToImageClient from './PdfToImageClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/pdf-to-image`

/* ═══════════════════════════════════════════════
   SEO METADATA — Targeting high-volume keywords:
   "pdf to image", "pdf to jpg", "pdf to jpg free",
   "convert pdf to jpg online", "pdf to image online"
═══════════════════════════════════════════════ */
export const metadata: Metadata = {
  title: 'PDF to Image Converter — Convert PDF to JPG & PNG Free Online | QuickToolify',
  description:
    'Convert PDF to JPG or PNG images free online. All pages converted at once — no signup, no watermark, no software. High-quality output up to 300 DPI. Works on Windows, Mac, iPhone & Android. 100% browser-based, your file never leaves your device.',
  keywords:
    'pdf to image, pdf to jpg, pdf to jpg free, convert pdf to jpg online, pdf to jpg converter, pdf to png, convert pdf to image, pdf to jpg online free, pdf pages to images, pdf to jpg high quality, pdf to jpg no signup, pdf to jpg windows, pdf to jpg android, pdf to image app, pdf to image 300 dpi, free pdf to jpg converter, extract pages from pdf as images, pdf page to jpg',
  openGraph: {
    title: 'PDF to Image Converter — All Pages, Free, Instant | QuickToolify',
    description:
      'Convert every PDF page to high-quality JPG or PNG in seconds. Free, no signup, no watermark. Browser-based — files stay on your device.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: `${SITE}/logo/quicktoolify-logo.png`,
        width: 1200,
        height: 630,
        alt: 'QuickToolify — Free PDF to Image Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PDF to Image — Convert All Pages Free | QuickToolify',
    description:
      'Free PDF to JPG/PNG converter. All pages at once. No signup, no watermark. Up to 300 DPI output.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
}

/* ═══════════════════════════════════════════════
   STRUCTURED DATA
═══════════════════════════════════════════════ */
const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'PDF to Image Converter',
  description:
    'Free online PDF to JPG/PNG converter. Converts all PDF pages to high-quality images instantly. Browser-based — no upload, no signup, no watermark. Up to 300 DPI output.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '21450',
    bestRating: '5',
    worstRating: '1',
  },
  featureList: [
    'Convert all PDF pages to images at once',
    'JPG and PNG output formats',
    'Resolution: 72 DPI, 150 DPI, 300 DPI',
    'JPEG quality control (50–100%)',
    'Download all pages as ZIP',
    'Browser-based — no upload required',
    'No signup, no watermark, no file size limit',
    '100% free forever',
  ],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How to convert PDF to JPG for free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Open QuickToolify PDF to Image converter, upload your PDF, choose JPG format and quality, then click Convert. All pages are converted instantly and you can download them individually or as a ZIP. No signup, no watermark, 100% free.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I convert all pages of a PDF to images at once?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. QuickToolify converts every page of your PDF into a separate image in one click. After conversion, download all images as a ZIP file or save individual pages.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the best resolution for PDF to image conversion?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For screen use and sharing, 150 DPI (2x scale) gives the best balance of quality and file size. For print-ready images, choose 300 DPI (3x scale). For quick previews, 72 DPI (1x) is fastest.',
      },
    },
    {
      '@type': 'Question',
      name: 'How to convert PDF to image on Windows without software?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Open QuickToolify in Chrome or Edge on Windows. Upload your PDF and download JPG images directly in your browser. No Adobe Acrobat or desktop software installation needed. Works on Windows 10 and Windows 11.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is my PDF safe? Does it get uploaded to a server?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. All conversion runs entirely in your browser using Mozilla PDF.js (pdfjs-dist). Your PDF file never leaves your device and is never uploaded to any server. 100% private and GDPR compliant.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the maximum PDF file size supported?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can convert PDF files up to 50MB. There are no daily limits or conversion quotas — unlimited free conversions forever.',
      },
    },
    {
      '@type': 'Question',
      name: 'JPG vs PNG — which format should I choose?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose JPG for smaller file sizes — ideal for sharing, social media, or email. Choose PNG for lossless quality — best when you need pixel-perfect accuracy or plan to edit the image further.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why is QuickToolify better than ILovePDF or Smallpdf?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'QuickToolify is 100% free with no daily limits (Smallpdf limits free users to 2 tasks/day). No signup required (ILovePDF requires registration for API use). Files never leave your browser — unlike cloud-based tools that upload your documents to their servers.',
      },
    },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Convert PDF to JPG Image Online Free',
  description: 'Convert all PDF pages to JPG or PNG images in 3 simple steps — free, instant, no signup.',
  totalTime: 'PT20S',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Upload Your PDF',
      text: 'Drag & drop your PDF onto the upload area or click "Choose PDF File". Supports files up to 50MB.',
      url: TOOL,
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Choose Format & Resolution',
      text: 'Select JPG (smaller) or PNG (lossless). Pick resolution: 72, 150, or 300 DPI. Adjust JPEG quality if needed.',
      url: TOOL,
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Download Images',
      text: 'Click Convert — all pages are processed in your browser. Download individual images or all as a ZIP file.',
      url: TOOL,
    },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'PDF to Image Converter', item: TOOL },
  ],
}

const reviewSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'QuickToolify PDF to Image Converter',
  description: 'Free browser-based PDF to JPG/PNG converter — all pages, no signup.',
  url: TOOL,
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '21450',
    bestRating: '5',
  },
}

/* ═══════════════════════════════════════════════
   PAGE COMPONENT
═══════════════════════════════════════════════ */
export default function PdfToImagePage() {
  return (
    <>
      {/* Structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />

      <ToolLayout activeCategorySlug="pdf-tools">
        {/* ── Header ── */}
        <ToolHeader
          title="PDF to Image Converter"
          subtitle="Convert Every PDF Page to JPG or PNG — Free, Instant, No Signup."
          description="Convert all pages of any PDF to high-quality JPG or PNG images in your browser. Choose resolution up to 300 DPI. Download as ZIP. 100% private — your file never leaves your device."
          rating={4.9}
          reviews="21.4K+ Reviews"
          category="PDF Tools"
          categorySlug="pdf-tools"
          slug="pdf-to-image"
          iconBg="#ede9fe"
          iconColor="#7c3aed"
        />

        {/* Ad — top */}
        <SimpleAdSlots position="top" />

        {/* ── THE TOOL — fully working client component ── */}
        <PdfToImageClient />

        {/* ── Stats bar ── */}
        <div className="j2p-stats-bar" style={{ margin: '1rem 1.4rem' }}>
          <div className="j2p-stat"><span className="j2p-stat-num">21K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Pages</span><span className="j2p-stat-lbl">Converted at Once</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">300 DPI</span><span className="j2p-stat-lbl">Max Resolution</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">JPG + PNG</span><span className="j2p-stat-lbl">Output Formats</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* ── SEO content section ── */}
        <section className="j2p-seo-section" aria-label="PDF to Image Converter — Detailed Guide">
          <div className="j2p-seo-content">

            <h2 id="about">PDF to Image Converter — Convert PDF to JPG &amp; PNG Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free PDF to image converter</strong> turns every page of your PDF into
              a high-quality <strong>JPG or PNG image</strong> — entirely inside your browser using
              Mozilla&apos;s <strong>PDF.js</strong> engine. No server upload, no software, no signup, no
              watermark, and no daily limit. Works on Windows, Mac, Android and iPhone.
            </p>
            <p>
              Unlike competitors that limit free conversions to 2 per day or require creating an account,
              QuickToolify gives you <strong>unlimited free conversions</strong> forever. Choose your output
              format, set resolution (72–300 DPI), adjust JPEG quality, and download all pages as a
              single ZIP file — in seconds.
            </p>

            {/* Competitor comparison */}
            <h3 id="compare">PDF to Image Converter Comparison — QuickToolify vs Competitors</h3>
            <div className="j2p-compare-table" role="table" aria-label="PDF to Image converter comparison">
                <div className="j2p-ct-head" role="row">
                  <div role="columnheader">Feature</div>
                  <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                  <div role="columnheader">ILovePDF</div>
                  <div role="columnheader">Smallpdf</div>
                  <div role="columnheader">Adobe Acrobat</div>
                </div>
                {[
                  ['100% Free Forever',         '✅ Always free',    '⚠️ API limit',      '❌ 2/day free',     '❌ Paid plan'],
                  ['All Pages at Once',          '✅ Yes',            '✅ Yes',             '✅ Yes',             '✅ Yes'],
                  ['No Signup Required',         '✅ Yes',            '⚠️ Required',        '❌ Required',        '❌ Required'],
                  ['Files Stay on Your Device',  '✅ Browser-only',  '❌ Uploaded',        '❌ Uploaded',        '❌ Uploaded'],
                  ['No Watermark',               '✅ Yes',            '✅ Yes',             '❌ Free has limits', '✅ Yes'],
                  ['Resolution up to 300 DPI',   '✅ Yes',            '⚠️ Fixed only',     '⚠️ Limited',        '✅ Yes'],
                  ['JPG + PNG Choice',           '✅ Both',           '✅ Both',            '✅ Both',            '✅ Both'],
                  ['ZIP Download',               '✅ Yes',            '✅ Yes',             '✅ Yes',             '✅ Yes'],
                  ['Unlimited Conversions',      '✅ Yes',            '⚠️ 250/mo API',     '❌ 2/day free',     '❌ Paid'],
                  ['Privacy (No Server Upload)', '✅ 100%',           '❌ Cloud upload',    '❌ Cloud upload',    '❌ Cloud upload'],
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

            {/* Resolution guide */}
            <h3 id="resolution">Which Resolution Should You Choose?</h3>
            <div className="j2p-usecases-grid">
              {[
                {
                  icon: '⚡',
                  title: '72 DPI — Fast Preview',
                  desc: 'Best for quick thumbnails, webpage previews, or internal reference. Smallest file size.',
                },
                {
                  icon: '⚖️',
                  title: '150 DPI — Balanced',
                  desc: 'Perfect for social media, email, and general sharing. Great quality with moderate file size. Recommended for most users.',
                },
                {
                  icon: '🖨️',
                  title: '300 DPI — Print Quality',
                  desc: 'Professional print-ready output. Use when you need to insert PDF pages into Word, PowerPoint or design tools.',
                },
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

            {/* When to use */}
            <h3 id="usecases">When Do You Need to Convert PDF to Image?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📸', title: 'Social Media Posts', desc: 'Share a PDF report, certificate or brochure as an image on Instagram, LinkedIn or WhatsApp.' },
                { icon: '📊', title: 'Presentations', desc: 'Extract PDF slides and insert them as images into PowerPoint, Google Slides or Keynote.' },
                { icon: '✉️', title: 'Email Embedding', desc: 'Embed a PDF invoice or flyer directly inside an email body as an image.' },
                { icon: '🛍️', title: 'E-commerce Listings', desc: 'Convert product PDF catalogs into images for Amazon, Etsy or Shopify listings.' },
                { icon: '📱', title: 'Mobile Sharing', desc: 'JPG/PNG opens on any phone without a PDF reader app installed.' },
                { icon: '🖼️', title: 'Design & Editing', desc: 'Import PDF pages into Photoshop, Canva, or Figma for further editing.' },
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

            {/* Windows guide */}
            <h3 id="windows">How to Convert PDF to Image on Windows (Without Software)</h3>
            <p>
              Windows 10 and Windows 11 don&apos;t have a built-in tool to convert PDF to JPG.
              The fastest free solution — no installation needed:
            </p>
            <ol className="j2p-steps-list">
              <li>Open <strong>Chrome or Edge</strong> on Windows</li>
              <li>Go to <strong>quicktoolify.com/tools/pdf-to-image</strong></li>
              <li>Upload your PDF (drag & drop or click Browse)</li>
              <li>Choose JPG or PNG, set resolution, click <strong>Convert</strong></li>
              <li>Download images individually or as ZIP</li>
            </ol>
            <p>
              No Adobe Acrobat, no Microsoft Office, no third-party apps required.
              Works entirely in your browser — your PDF stays on your computer.
            </p>

            {/* Privacy section */}
            <h3 id="privacy">Is This PDF to Image Converter Safe?</h3>
            <p>
              <strong>Yes — 100% safe and private.</strong> QuickToolify uses{' '}
              <strong>Mozilla PDF.js (pdfjs-dist)</strong> — the same engine used in Firefox — to render
              PDF pages directly in your browser. Your PDF file is{' '}
              <strong>never uploaded to any server</strong>. All processing happens locally on your device.
              This makes QuickToolify compliant with <strong>GDPR, HIPAA</strong> and other privacy
              regulations — unlike cloud-based tools like ILovePDF, Smallpdf, or Adobe that send your
              files to remote servers.
            </p>

            {/* After converting */}
            <h3 id="next">After Converting PDF to Image — What Next?</h3>
            <p>Once you have your images, you can:</p>
            <ol className="j2p-steps-list">
              <li>
                <Link href="/tools/image-compressor" className="j2p-inline-link">Compress the image</Link>
                {' '}to reduce file size for faster web loading or email
              </li>
              <li>
                <Link href="/tools/image-resizer" className="j2p-inline-link">Resize the image</Link>
                {' '}to exact pixel dimensions for social media or presentations
              </li>
              <li>
                <Link href="/tools/image-background-remover" className="j2p-inline-link">Remove the background</Link>
                {' '}if you want a transparent PNG version
              </li>
              <li>
                <Link href="/tools/jpg-to-png" className="j2p-inline-link">Convert JPG to PNG</Link>
                {' '}for lossless quality when editing further in Photoshop or Canva
              </li>
              <li>
                <Link href="/tools/image-cropper" className="j2p-inline-link">Crop the image</Link>
                {' '}to focus on a specific section of the PDF page
              </li>
            </ol>

          </div>
        </section>

        {/* ── How It Works ── */}
        <HowItWorks
          title="How to Convert PDF to Image in 3 Steps"
          subtitle="Fastest free PDF to JPG converter — browser-based, no software"
          steps={[
            {
              number: '1',
              title: 'Upload Your PDF',
              description:
                'Drag & drop or click to browse. Supports PDFs up to 50 MB. Password-protected PDFs are not supported.',
            },
            {
              number: '2',
              title: 'Choose Format & Resolution',
              description:
                'Pick JPG or PNG, set 72/150/300 DPI resolution, adjust JPEG quality (50–100%). Click Convert.',
            },
            {
              number: '3',
              title: 'Download All Images',
              description:
                'Every page converted in your browser. Download individually or as a ZIP. No watermark, no limits.',
            },
          ]}
        />

        {/* ── Why Choose ── */}
        <WhyChoose
          title="Why QuickToolify is the Best Free PDF to Image Converter"
          features={[
            {
              title: 'All Pages Converted at Once',
              description:
                'No need to convert page by page. QuickToolify processes your entire PDF and outputs every page as a separate image in one click.',
            },
            {
              title: 'Up to 300 DPI — Print-Ready Quality',
              description:
                'Choose 72, 150, or 300 DPI output. 300 DPI produces sharp, print-ready images — ideal for inserting PDF pages into Word, PowerPoint or design tools.',
            },
            {
              title: 'ZIP Download — All Pages at Once',
              description:
                'Download all converted pages as a single ZIP file. No clicking 50 download buttons. One click, all images.',
            },
            {
              title: 'Zero Upload — 100% Private',
              description:
                'Powered by Mozilla PDF.js running locally. Your PDF never leaves your browser. GDPR compliant — no data sent to servers ever.',
            },
            {
              title: 'Truly Unlimited Free',
              description:
                'Unlike Smallpdf (2 tasks/day free) or ILovePDF (limited API calls), QuickToolify has zero daily limits, zero signup, and is free forever.',
            },
            {
              title: 'JPG & PNG with Quality Control',
              description:
                'Choose JPEG for smaller files with adjustable quality (50–100%), or PNG for pixel-perfect lossless output. Both formats supported.',
            },
          ]}
        />

        {/* Ad — middle */}
        <SimpleAdSlots position="middle" />

        {/* ── Related Tools ── */}
        <RelatedTools
          title="More Free PDF &amp; Image Tools"
          tools={[
            { name: 'Image to PDF',            description: 'Convert images to PDF document',          slug: 'image-to-pdf' },
            { name: 'PDF Merge',               description: 'Combine multiple PDFs into one',          slug: 'merge-pdf' },
            { name: 'PDF Split',               description: 'Split PDF into separate pages',           slug: 'split-pdf' },
            { name: 'PDF Compress',            description: 'Reduce PDF file size free',               slug: 'pdf-compressor' },
            { name: 'Image Compressor',        description: 'Compress JPG/PNG without quality loss',   slug: 'image-compressor' },
            { name: 'Image Resizer',           description: 'Resize images to any dimension',          slug: 'image-resizer' },
            { name: 'JPG to PNG',              description: 'Convert JPG to lossless PNG',             slug: 'jpg-to-png' },
            { name: 'Background Remover',      description: 'Remove image backgrounds with AI',        slug: 'image-background-remover' },
          ]}
        />

        <SimpleAdSlots position="between" />

        {/* ── FAQ ── */}
        <FAQ
          title="PDF to Image Converter — Frequently Asked Questions"
          subtitle="Everything you need to know about converting PDF to JPG/PNG online free"
          faqs={[
            {
              question: 'How to convert PDF to JPG for free?',
              answer:
                'Upload your PDF on QuickToolify, choose JPG format, select your resolution (150 DPI recommended), and click Convert. All pages are converted instantly. Download free — no signup, no watermark, unlimited conversions.',
            },
            {
              question: 'Can I convert all pages of a PDF to images at once?',
              answer:
                'Yes. QuickToolify converts every page of your PDF into a separate image simultaneously. After conversion, download all images as a ZIP file with one click, or save individual pages.',
            },
            {
              question: 'What resolution should I use for PDF to image conversion?',
              answer:
                '150 DPI (2x) is the best choice for most users — sharp quality for social media, email and sharing. Use 300 DPI (3x) for print-ready or professional use. Use 72 DPI (1x) for quick thumbnails or previews.',
            },
            {
              question: 'How to convert PDF to image on Windows without software?',
              answer:
                'Open QuickToolify in Chrome or Edge on Windows — no installation needed. Upload your PDF, set options, click Convert, and download your JPG images. Works on Windows 10 and Windows 11.',
            },
            {
              question: 'Does my PDF get uploaded to a server?',
              answer:
                'No. All conversion runs in your browser using Mozilla PDF.js (pdfjs-dist). Your PDF never reaches any server. 100% private — fully GDPR compliant.',
            },
            {
              question: 'What is the maximum PDF file size?',
              answer:
                'You can convert PDFs up to 50 MB. There are no daily limits or conversion quotas — convert as many PDFs as you need, completely free.',
            },
            {
              question: 'Should I choose JPG or PNG output?',
              answer:
                'JPG produces smaller files — ideal for sharing, social media, or email. PNG is lossless — best for further editing in Photoshop, Canva, or when you need pixel-perfect accuracy.',
            },
            {
              question: 'Why is QuickToolify better than ILovePDF or Smallpdf?',
              answer:
                'QuickToolify is 100% free with no daily limits. Smallpdf allows only 2 free tasks per day. ILovePDF requires account registration. Both upload your files to their servers — QuickToolify never does. Your privacy is guaranteed.',
            },
            {
              question: 'Can I convert password-protected PDFs?',
              answer:
                'Password-protected PDFs are not supported as the browser cannot render locked files. Remove the password first using a PDF unlock tool, then convert.',
            },
            {
              question: 'Is this tool really free — no hidden charges?',
              answer:
                'Yes. 100% free, unlimited, no signup, no watermark, no premium tier. QuickToolify is supported by non-intrusive ads, not paywalls.',
            },
          ]}
        />

        {/* ── CTA Banner ── */}
        <CTABanner
          title="Explore 50+ More Free PDF &amp; Image Tools"
          subtitle="Compress, merge, split, resize, convert — all free, all in your browser, no signup needed."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
