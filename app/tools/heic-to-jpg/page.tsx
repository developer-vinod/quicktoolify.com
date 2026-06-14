import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import HeicToJpgClient from './HeicToJpgClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/heic-to-jpg`

export const metadata: Metadata = {
  title: 'HEIC to JPG Converter — Convert iPhone Photos Free, Fast, High Quality | QuickToolify',
  description: 'Convert HEIC to JPG online FREE instantly. Best free HEIC to JPG converter — no software, no signup, no watermark. Also converts HEIF to JPG, PNG, WebP. Works on Windows 10/11, Android & Mac. Upload & download in seconds.',
  keywords: 'heic to jpg, heic to jpg free, heic to jpg converter, convert heic to jpg, heic converter, heic to jpg online, heic to jpg windows 10, heic to jpg android, heic to jpg without software, heic to jpg free download, heic to jpeg, heif to jpg, heic to jpg converter free download, open heic file online, heic file opener, convert iphone photos to jpg, heic to jpg high quality, heic to jpg on mac, heic to jpg iphone',
  openGraph: {
    title: 'HEIC to JPG Converter — Convert iPhone Photos Free Online',
    description: 'Convert iPhone HEIC photos to JPG instantly. No software needed. Free, no signup. Works on Windows, Android & Mac.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify HEIC to JPG Converter' }],
  },
  twitter: { card: 'summary_large_image', title: 'HEIC to JPG Converter — Free, Fast, High Quality | QuickToolify', description: 'Convert iPhone HEIC to JPG, PNG or WebP free. No software, no signup. Works on Windows, Android, Mac. Instant results.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'HEIC to JPG Converter',
  description: 'Free online HEIC to JPG converter. Convert iPhone HEIC and HEIF photos to universally compatible JPG format instantly. No software needed. Browser-based.',
  url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '28537', bestRating: '5', worstRating: '1' },
  featureList: ['HEIC to JPG conversion', 'HEIF to JPG conversion', 'No software installation needed', 'Works on Windows, Mac, Android', 'Full quality preserved', 'Browser-based — 100% private', 'No signup required', 'No watermark', 'Unlimited free conversions'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert HEIC to JPG on Windows?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your HEIC file on QuickToolify HEIC to JPG Converter. It works in any browser on Windows — no software needed. Download JPG instantly for free.' } },
    { '@type': 'Question', name: 'How to convert HEIC to JPG on Android?', acceptedAnswer: { '@type': 'Answer', text: 'Open QuickToolify in Chrome on Android. Upload your HEIC file and download the JPG directly on your phone — no app installation needed.' } },
    { '@type': 'Question', name: 'What is HEIC and why does iPhone use it?', acceptedAnswer: { '@type': 'Answer', text: 'HEIC (High Efficiency Image Container) is Apple\'s photo format since iOS 11. It stores photos at half the file size of JPG while maintaining quality. However it\'s not universally supported, which is why converting to JPG is needed.' } },
    { '@type': 'Question', name: 'How to open HEIC files on Windows 10/11?', acceptedAnswer: { '@type': 'Answer', text: 'Convert HEIC to JPG using QuickToolify. Upload your HEIC file and download JPG — then you can open it in Windows Photo Viewer, Paint, or any Windows app.' } },
    { '@type': 'Question', name: 'What is the difference between HEIC and HEIF?', acceptedAnswer: { '@type': 'Answer', text: 'HEIF is the format standard and HEIC is Apple\'s container for HEIF images. They are essentially the same thing. Our tool converts both HEIC and HEIF files to JPG.' } },
    { '@type': 'Question', name: 'Will quality be lost when converting HEIC to JPG?', acceptedAnswer: { '@type': 'Answer', text: 'Minimal quality loss. Our converter uses high quality JPEG settings to keep your iPhone photos looking sharp.' } },
    { '@type': 'Question', name: 'Are my iPhone photos uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All conversion happens locally in your browser. Your photos never leave your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'How to change iPhone to save photos as JPG instead of HEIC?', acceptedAnswer: { '@type': 'Answer', text: 'Go to iPhone Settings → Camera → Formats → select "Most Compatible". This saves new photos as JPG instead of HEIC. For existing HEIC photos, use QuickToolify to convert them.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Convert HEIC to JPG Online Free',
  description: 'Convert iPhone HEIC photos to JPG in 3 simple steps using QuickToolify — no software, no signup, no watermark.',
  totalTime: 'PT10S',
  supply: [{ '@type': 'HowToSupply', name: 'A HEIC or HEIF image file from iPhone' }],
  tool: [{ '@type': 'HowToTool', name: 'QuickToolify HEIC to JPG Converter', url: TOOL }],
  step: [
    { '@type': 'HowToStep', name: 'Upload HEIC file', text: 'Drag & drop your iPhone HEIC or HEIF photo file onto the uploader, or click to browse.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Instant conversion', text: 'Your HEIC is instantly converted to universally compatible JPG format in your browser.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download JPG', text: 'Download your JPG file instantly. Open it on any Windows PC, Android, Mac or share anywhere. Free, no watermark.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'HEIC to JPG Converter', item: TOOL },
  ],
}

export default function HeicToJpgPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="HEIC to JPG Converter"
          subtitle="Convert iPhone HEIC to JPG Free — Fast, High Quality, No Software Needed."
          description="Convert HEIC/HEIF to JPG, PNG or WebP instantly. Works on Windows 10/11, Android & Mac. No installation, no signup, 100% free."
          rating={4.9} reviews="28.5K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="heic-to-jpg"
          iconBg="#fce7f3" iconColor="#db2777"
        />
        <SimpleAdSlots position="top" />
        <HeicToJpgClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">28K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">JPG/PNG/WebP</span><span className="j2p-stat-lbl">Output Formats</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Win/Mac/Android</span><span className="j2p-stat-lbl">Works Everywhere</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No Install</span><span className="j2p-stat-lbl">100% Browser-Based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About HEIC to JPG Conversion">
          <div className="j2p-seo-content">
            <h2 id="about">HEIC to JPG Converter — Convert iPhone Photos to JPG Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free HEIC to JPG converter</strong> instantly converts your iPhone HEIC and HEIF photos to
              JPG, PNG or WebP — no software to install, works on any device including <strong>Windows 10/11, Android, and Mac</strong>.
              No signup, no watermark, completely free. Just upload and download in seconds.
            </p>

            <h3 id="windows">How to Convert HEIC to JPG on Windows 10 / Windows 11</h3>
            <p>
              Windows Photo Viewer and Paint <strong>cannot open HEIC files</strong> natively. The easiest fix:
            </p>
            <ol className="j2p-steps-list">
              <li>Open QuickToolify HEIC to JPG Converter in <strong>Chrome, Edge or Firefox</strong> on Windows</li>
              <li>Upload your HEIC file — drag & drop or click to browse</li>
              <li>Choose output format (JPG recommended for Windows compatibility)</li>
              <li>Download your JPG — open it in <strong>Windows Photos, Paint or any Windows app</strong></li>
            </ol>
            <p>No Microsoft Store HEIC extension needed. No Codecs installation needed. Works instantly in browser.</p>

            <h3 id="android">How to Convert HEIC to JPG on Android</h3>
            <p>
              Got HEIC photos from an iPhone and can&apos;t open them on Android? Open <strong>Chrome on your Android phone</strong>,
              visit QuickToolify, upload your HEIC file and download JPG directly. Works on Samsung, OnePlus, Xiaomi and all Android devices.
            </p>

            <h3 id="usecases">Common HEIC to JPG Use Cases</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '💻', title: 'Open on Windows', desc: 'Windows Photo Viewer & Paint cannot open HEIC. Convert to JPG to open on any Windows PC.' },
                { icon: '🤖', title: 'Share on Android', desc: 'Android apps may not support HEIC. Convert to JPG for sharing via WhatsApp, Gmail on Android.' },
                { icon: '📧', title: 'Email Photos', desc: 'Gmail, Outlook and most email clients prefer JPG attachments over HEIC.' },
                { icon: '🌐', title: 'Upload to Websites', desc: 'Most CMS platforms (WordPress, Shopify) prefer JPG over HEIC for images.' },
                { icon: '🖨️', title: 'Print Photos', desc: 'Photo printing labs and apps universally support JPG but not always HEIC.' },
                { icon: '💾', title: 'Backup to PC', desc: 'Back up iPhone photos to Windows PC in JPG format for universal access.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">Best Free HEIC to JPG Converter — Comparison</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">HEICtoJPG.com</div>
                <div role="columnheader">CloudConvert</div>
                <div role="columnheader">iMazing (Desktop)</div>
              </div>
              {[
                ['100% Free Forever', '✅', '✅', '❌ Paid limits', '❌ Paid app'],
                ['No Software Install', '✅ Browser-based', '✅', '✅', '❌ Must install'],
                ['Files Stay on Device', '✅ Browser-only', '❌ Uploaded', '❌ Uploaded', '✅'],
                ['No Signup Required', '✅', '✅', '❌ Required', '❌ Required'],
                ['Works on Android', '✅', '✅', '✅', '❌ Desktop only'],
                ['Unlimited Conversions', '✅', '⚠️ Limited', '❌ 10/day free', '❌ Paid limits'],
                ['100% Private', '✅ No upload', '❌', '❌', '✅'],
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

            <h3 id="iphone-setting">Tip: Set iPhone to Save as JPG Instead of HEIC</h3>
            <p>
              To prevent future HEIC files, change your iPhone camera setting:
            </p>
            <ol className="j2p-steps-list">
              <li>Go to iPhone <strong>Settings</strong></li>
              <li>Tap <strong>Camera</strong></li>
              <li>Tap <strong>Formats</strong></li>
              <li>Select <strong>&quot;Most Compatible&quot;</strong> — iPhone will now save photos as JPG</li>
            </ol>
            <p>For existing HEIC photos, use QuickToolify to <Link href="/tools/heic-to-jpg" className="j2p-inline-link">convert them to JPG</Link> and then compress with our <Link href="/tools/image-compressor" className="j2p-inline-link">Image Compressor</Link> to save space.</p>
          </div>
        </section>

        <HowItWorks
          title="How to Convert HEIC to JPG in 3 Steps"
          subtitle="Fastest free HEIC converter — no software installation needed"
          steps={[
            { number: '1', title: 'Upload HEIC File', description: 'Upload your iPhone HEIC or HEIF photo. Drag & drop or click to browse.' },
            { number: '2', title: 'Instant Conversion', description: 'Converted to high-quality JPG format instantly in your browser — no upload needed.' },
            { number: '3', title: 'Download JPG', description: 'Download your JPG and share anywhere — Windows, Android, Mac, email, WhatsApp.' },
          ]}
        />
        <WhyChoose
          title="Why QuickToolify is the Best Free HEIC to JPG Converter"
          features={[
            { title: 'No Software Installation', description: 'Works in any browser on Windows, Mac, Android or iPhone. No app to download or install.' },
            { title: 'Universal JPG Compatibility', description: 'JPG works on all devices, apps, websites and email clients — zero compatibility issues.' },
            { title: 'Also Converts HEIF', description: 'Both HEIC and HEIF file formats are supported for JPG conversion.' },
            { title: 'Full Quality Preserved', description: 'High quality JPEG output settings ensure your iPhone photos look sharp after conversion.' },
            { title: '100% Free — Unlimited', description: 'No monthly limits, no signup, no watermark. Convert unlimited HEIC photos to JPG for free.' },
            { title: 'GDPR Compliant — Zero Upload', description: 'Your photos never leave your device. Browser-based conversion — 100% private and secure.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Image Conversion Tools"
          tools={[
            { name: 'Image Compressor', description: 'Compress JPG/PNG without quality loss', slug: 'image-compressor' },
            { name: 'PNG to JPG Converter', description: 'Convert PNG to smaller JPG', slug: 'png-to-jpg' },
            { name: 'JPG to PNG Converter', description: 'Convert JPG to lossless PNG', slug: 'jpg-to-png' },
            { name: 'WebP Converter', description: 'Convert WebP to JPG/PNG free', slug: 'webp-converter' },
            { name: 'Image Resizer', description: 'Resize images to any dimension', slug: 'image-resizer' },
            { name: 'Image Background Remover', description: 'Remove background with AI', slug: 'image-background-remover' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ
          title="Frequently Asked Questions — HEIC to JPG Converter"
          subtitle="Everything about converting iPhone HEIC photos to JPG"
          faqs={[
            { question: 'How to convert HEIC to JPG on Windows?', answer: 'Upload your HEIC file on QuickToolify. It works in any browser on Windows — Chrome, Edge, Firefox. No software needed. Download JPG instantly.' },
            { question: 'How to convert HEIC to JPG on Android?', answer: 'Open QuickToolify in Chrome on Android. Upload your HEIC file and download the JPG directly on your phone — no app installation needed.' },
            { question: 'What is HEIC and why does iPhone use it?', answer: 'HEIC stores iPhone photos at half the JPG file size with equal quality. iOS 11+ uses HEIC by default. The downside: not universally supported by Windows, Android apps or websites.' },
            { question: 'How to open HEIC files on Windows 10/11?', answer: 'Use QuickToolify to convert HEIC to JPG online. Upload your HEIC and download JPG — then open it in Windows Photo Viewer, Paint or any Windows application.' },
            { question: 'What is the difference between HEIC and HEIF?', answer: 'HEIF is the format standard, HEIC is Apple\'s container for HEIF images. They are essentially the same. QuickToolify converts both HEIC and HEIF to JPG.' },
            { question: 'How to stop iPhone saving photos as HEIC?', answer: 'Go to Settings → Camera → Formats → select "Most Compatible". iPhone will then save new photos as JPG instead of HEIC.' },
            { question: 'Will quality be lost converting HEIC to JPG?', answer: 'Minimal quality loss. Our converter uses high quality JPEG settings so your photos look sharp and nearly identical to the original HEIC.' },
            { question: 'Are my iPhone photos uploaded to a server?', answer: 'No. All conversion happens locally in your browser. Your photos never leave your device — 100% private, GDPR compliant.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="Image tools, PDF tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
