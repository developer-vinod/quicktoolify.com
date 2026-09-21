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
import CanonicalCheckerClient from './CanonicalCheckerClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/canonical-url-checker`

export const metadata: Metadata = {
  title: 'Canonical URL Checker Free Online — Check Canonical Tags | QuickToolify',
  description: 'Check canonical URL tags free online. Find canonical tag issues, duplicate content signals instantly — no signup, no watermark, 100% free. SEO canonical checker.',
  keywords: 'canonical url checker free online, canonical tag checker, check canonical tag, canonical url finder, seo canonical checker, canonical link checker, duplicate content seo, canonical url analyzer',
  openGraph: {
    title: 'Canonical URL Checker Free Online — Check Canonical Tags | QuickToolify',
    description: 'Check canonical URL tags free. Find canonical issues instantly — no signup, 100% free.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Canonical URL Checker Free | QuickToolify', description: 'Check canonical tags free. No signup required.', images: ['https://www.quicktoolify.com/api/og?title=Canonical%20URL%20Checker%20Free%20Online&category=SEO%20Tools&color=%2310b981&emoji=%F0%9F%93%88'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Canonical URL Checker', url: TOOL,
  description: 'Free online canonical URL checker. Verify canonical tags on any webpage to prevent duplicate content issues and improve SEO rankings.',
  applicationCategory: 'WebApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '6150', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is a canonical URL tag?', acceptedAnswer: { '@type': 'Answer', text: 'A canonical URL tag (rel="canonical") is an HTML element that tells search engines which version of a page is the preferred, original version. It prevents duplicate content issues when multiple URLs serve the same content.' } },
    { '@type': 'Question', name: 'How do I check if my page has a canonical tag?', acceptedAnswer: { '@type': 'Answer', text: 'Enter the page URL in the QuickToolify Canonical URL Checker and click Analyze. The tool will fetch the page and show you whether a canonical tag exists and what URL it points to.' } },
    { '@type': 'Question', name: 'What happens if a page has no canonical tag?', acceptedAnswer: { '@type': 'Answer', text: 'Without a canonical tag, Google may select any version of a duplicate URL as canonical, which could dilute your SEO authority. It is best practice to explicitly set canonical tags on all pages.' } },
    { '@type': 'Question', name: 'Can a canonical tag point to a different domain?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Cross-domain canonicals tell Google that the original version of the content lives on another domain. This is used when syndicating content or migrating sites.' } },
    { '@type': 'Question', name: 'What is a self-referencing canonical?', acceptedAnswer: { '@type': 'Answer', text: 'A self-referencing canonical means the canonical tag on a page points to that same page itself. This is recommended best practice for all unique pages, even without duplicates.' } },
    { '@type': 'Question', name: 'How do I fix a wrong canonical tag?', acceptedAnswer: { '@type': 'Answer', text: 'Find the canonical tag in your page\'s <head> section and update the href attribute to the correct URL. In WordPress, use a plugin like Yoast SEO or Rank Math to manage canonicals.' } },
    { '@type': 'Question', name: 'Does canonical affect PageRank?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Canonical tags consolidate link equity (PageRank). Backlinks pointing to non-canonical URLs pass their value to the canonical page, concentrating authority where it matters.' } },
    { '@type': 'Question', name: 'Should I use canonical or 301 redirect for duplicate content?', acceptedAnswer: { '@type': 'Answer', text: 'Use a 301 redirect when you permanently want to redirect users. Use a canonical tag when the page should still be accessible at the original URL but you want search engines to prefer the canonical version.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Check Canonical URL Tag Free Online',
  totalTime: 'PT1M',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', name: 'Enter Page URL', text: 'Paste the full URL of the web page you want to check the canonical tag for.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Click Analyze', text: 'Click the Analyze button. The tool fetches the page and extracts the canonical tag from the HTML head.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Review Results', text: 'See whether a canonical tag exists, what URL it points to, and whether it is self-referencing or pointing elsewhere.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE}/category/seo-tools` },
    { '@type': 'ListItem', position: 3, name: 'Canonical URL Checker', item: TOOL },
  ],
}

export default function CanonicalUrlCheckerPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="Canonical URL Checker"
          subtitle="Check Canonical URL Tags Free Online — Find Duplicate Content Issues Instantly"
          description="Check canonical tags on any webpage. Verify rel=canonical, spot duplicate content issues, and fix SEO problems. No signup, no watermark, 100% free."
          rating={4.8} reviews="6.1K+ Reviews"
          category="SEO Tools" categorySlug="seo-tools" slug="canonical-url-checker"
          iconBg="#fce7f3" iconColor="#ec4899"
        />
        <SimpleAdSlots position="top" />
        <CanonicalCheckerClient />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">6K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Any URL</span><span className="j2p-stat-lbl">Supported</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Analysis</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Canonical</span><span className="j2p-stat-lbl">Tag Detected</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Canonical URL Checker — Verify Canonical Tags Free Online</h2>
            <p>QuickToolify&apos;s <strong>free canonical URL checker</strong> analyzes any webpage to detect its canonical tag, check for duplicate content signals, and help you fix SEO issues fast.</p>
            <h3>Why Canonical Tags Matter for SEO</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔍', title: 'Prevent Duplicate Content', description: 'Canonical tags tell Google which version of a page is the original, preventing duplicate content penalties.' },
                { icon: '🔗', title: 'Consolidate Link Equity', description: 'All backlinks pointing to duplicate URLs pass their PageRank to the canonical version.' },
                { icon: '🌐', title: 'URL Parameter Issues', description: 'E-commerce sites with filter/sort URL parameters need canonicals to avoid fragmenting authority.' },
                { icon: '🏪', title: 'Product Page Variants', description: 'Product pages with size/color variants need canonical tags to consolidate SEO value.' },
                { icon: '📄', title: 'Syndicated Content', description: 'When publishing content on multiple sites, canonical tags credit the original source.' },
                { icon: '📈', title: 'Improve Crawl Efficiency', description: 'Proper canonicals help Google focus crawl budget on unique, valuable pages.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Other Canonical URL Checkers</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Ahrefs</div>
                <div role="columnheader">SEMrush</div>
                <div role="columnheader">Screaming Frog</div>
              </div>
              {[
                ['100% Free',          '✅', '❌ Paid plan', '❌ Paid plan', '⚠️ 500 URL limit'],
                ['No Signup',          '✅', '❌ Required', '❌ Required', '❌ Required'],
                ['Instant Result',     '✅', '✅', '✅', '⚠️ Crawl needed'],
                ['Single URL Check',   '✅', '✅', '✅', '⚠️ Bulk only'],
                ['Shows Canonical URL','✅', '✅', '✅', '✅'],
                ['No Installation',    '✅', '✅', '✅', '❌ Desktop app'],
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
        <HowItWorks title="How to Check Canonical URL in 3 Steps" subtitle="Verify canonical tags on any page in seconds"
          steps={[
            { number: '1', title: 'Enter Page URL', description: 'Paste the full URL of the page you want to check the canonical tag for.' },
            { number: '2', title: 'Click Analyze', description: 'The tool fetches the page and extracts the canonical tag from the HTML head section.' },
            { number: '3', title: 'Review Results', description: 'See whether a canonical tag exists, what URL it points to, and any recommendations.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Canonical URL Checker?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free SEO Tools"
          tools={[
            { name: 'Robots.txt Generator', description: 'Create robots.txt file free', slug: 'robots-txt-generator' },
            { name: 'XML Sitemap Generator', description: 'Generate sitemap.xml free', slug: 'generate-sitemap-online' },
            { name: 'Meta Tag Analyzer', description: 'Analyze meta tags for SEO', slug: 'meta-tag-analyzer' },
            { name: 'Schema Markup Generator', description: 'Generate JSON-LD schema free', slug: 'schema-generator' },
            { name: 'H1 Tag Analyzer', description: 'Check H1 tags on any page', slug: 'h1-tag-analyzer' },
            { name: 'Internal Link Analyzer', description: 'Analyze internal links free', slug: 'internal-link-analyzer' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Canonical URL Checker" subtitle="Everything about canonical tags and duplicate content"
          faqs={[
            { question: 'What is a canonical URL tag?', answer: 'A canonical tag (rel="canonical") tells search engines which version of a duplicate URL is the preferred, original version, preventing duplicate content issues.' },
            { question: 'How do I check if my page has a canonical tag?', answer: 'Enter the page URL in the Canonical URL Checker and click Analyze. The tool will show whether a canonical tag exists and where it points.' },
            { question: 'What happens if a page has no canonical tag?', answer: 'Google may select any duplicate URL as canonical, diluting SEO authority. Always explicitly set canonical tags on all pages.' },
            { question: 'Can a canonical tag point to a different domain?', answer: 'Yes. Cross-domain canonicals tell Google the original content lives on another domain. Used for content syndication and site migrations.' },
            { question: 'What is a self-referencing canonical?', answer: 'A self-referencing canonical means the tag points to the same page. This is recommended best practice for all unique pages.' },
            { question: 'How do I fix a wrong canonical tag?', answer: 'Update the href attribute in your <head> section. In WordPress, use Yoast SEO or Rank Math to manage canonical URLs easily.' },
            { question: 'Does canonical affect PageRank?', answer: 'Yes. Canonical tags consolidate link equity. Backlinks to non-canonical URLs pass their value to the canonical page.' },
            { question: 'Should I use canonical or 301 redirect?', answer: 'Use 301 redirect when permanently redirecting users. Use canonical when the original URL should remain accessible but search engines should prefer the canonical version.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered SEO Tools" subtitle="Canonical checker, sitemap generator, meta tag analyzer and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
