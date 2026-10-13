import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SvgPngClient from './SvgPngClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/svg-to-png`

export const metadata: Metadata = {
  title: 'SVG to PNG & PNG to SVG Converter   -   Free Vector to Ra... | QuickToolify',
  description:
    'Convert SVG to PNG or PNG to SVG online free. High-quality vector â†” raster conversion. No upload, browser-based, instant results. Perfect for web design...',
  keywords: 'svg to png, png to svg, convert svg to png, vector to raster, svg to png converter, png to svg converter, free svg converter',
  openGraph: {
    title: 'SVG to PNG & PNG to SVG Converter   -   Free Online',
    description: 'Bidirectional SVG â†” PNG conversion. No uploads, instant browser-based conversion for web designers.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=SVG%20to%20PNG%20%26%20PNG%20to%20SVG%20Converter&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'SVG to PNG & PNG to SVG Converter â€” Free Online Tool at QuickToolify' }],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'SVG to PNG & PNG to SVG Converter',
  description: 'Free bidirectional converter for SVG and PNG files. Convert vector graphics to raster or vice versa instantly in your browser.',
  url: TOOL,
  applicationCategory: 'GraphicsApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  featureList: ['SVG to PNG conversion', 'PNG to SVG conversion', 'High-quality output', 'No upload required', 'Browser-based'],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I convert SVG to PNG?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Upload your SVG file using our free converter. Set your desired scale/resolution and click Convert. Your PNG downloads instantly   â€“   no signup needed.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I convert PNG to SVG?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! Switch to PNG to SVG mode in the converter, upload your PNG, and click Convert. The tool traces the image and outputs a vector SVG file.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between SVG and PNG?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'SVG is vector (scalable, perfect for logos). PNG is raster (fixed size, better for photos). Use SVG for design assets, PNG for web imagery.',
      },
    },
  ],
}


const _howToSchema_svg_to_png = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use SVG to PNG & PNG to SVG Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the SVG to PNG & PNG to SVG Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/svg-to-png' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the SVG to PNG & PNG to SVG Converter requires.", url: 'https://www.quicktoolify.com/tools/svg-to-png' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/svg-to-png' }
  ],
};

const _breadcrumbSchema_svg_to_png = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Online Tools", item: 'https://www.quicktoolify.com/category/design-tools' },
    { '@type': 'ListItem', position: 3, name: "SVG to PNG & PNG to SVG Converter", item: 'https://www.quicktoolify.com/tools/svg-to-png' },
  ],
};

export default function SvgToPngPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ToolLayout activeCategorySlug="design-tools">
        <ToolHeader
          title="SVG to PNG & PNG to SVG Converter"
          subtitle="Bidirectional Vector â†” Raster Conversion   â€“   Free & Instant"
          description="Convert SVG to PNG or PNG to SVG directly in your browser. No uploads, no signup, 100% private and fast."
          rating={4.9}
          reviews="3.2K+ Reviews"
          category="Design Tools"
          categorySlug="design-tools"
          slug="svg-to-png"
          iconBg="#ede9fe"
          iconColor="#8b5cf6"
        />

        <SimpleAdSlots position="top" />

        <SvgPngClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">SVG</span><span className="j2p-stat-lbl">â†’ PNG</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Custom</span><span className="j2p-stat-lbl">Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Transparent</span><span className="j2p-stat-lbl">BG</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About svg-to-png">
          <div className="j2p-seo-content">
            <h2 id="about">SVG to PNG Converter â€” Convert SVG to PNG Free Online in Browser</h2>
            <p>Convert SVG vector files to PNG images in your browser. Set custom dimensions. Preserves transparency. No upload to server.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'âš¡', title: 'Instant Results', description: 'Get results in seconds â€” no waiting, no processing queue, no delays.' },
                { icon: 'ðŸ”’', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: 'ðŸš«', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: 'ðŸ’¯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: 'ðŸ“±', title: 'All Devices', description: 'Works on desktop, tablet and mobile â€” iPhone, Android, any browser.' },
                { icon: 'ðŸŒ', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks />

        <HowItWorks
          title="Convert SVG â†” PNG in 3 Steps"
          subtitle="Instant vector and raster conversion"
          steps={[
            { number: '1', title: 'Upload File', description: 'Choose SVG or PNG file from your computer.' },
            { number: '2', title: 'Set Options', description: 'For SVGâ†’PNG, adjust scale resolution. For PNGâ†’SVG, select tracing quality.' },
            { number: '3', title: 'Download', description: 'Your converted file downloads instantly   â€“   no signup or watermark.' },
          ]}
        />

        <SimpleAdSlots position="middle" />


        <WhyChoose title="Why QuickToolify SVG PNG Converter is #1" />
        <RelatedTools title="More Design Tools" tools={[{ name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' }, { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' }]} />
        <FAQ title="SVG PNG Converter FAQ" subtitle="Common questions about SVG and PNG conversion" faqs={[
          { question: 'How do I convert SVG to PNG?', answer: 'Upload your SVG, choose the scale/resolution, and click Convert. Your PNG downloads instantly in your browser.' },
          { question: 'What is the difference between SVG and PNG?', answer: 'SVG is vector (scalable, smaller file). PNG is raster (fixed size, better for photos). Use SVG for logos, PNG for web images.' },
          { question: 'Can I convert PNG back to SVG?', answer: 'Yes! Switch to PNG to SVG mode, upload your PNG, and the tool traces it to create a vector SVG file.' },
        ]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  )
}
