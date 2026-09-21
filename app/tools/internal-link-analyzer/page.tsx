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
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/internal-link-analyzer`

export const metadata: Metadata = {
  title: 'Internal Link Analyzer — Check Internal Links Free | QuickToolify',
  description: 'Analyze internal linking structure of any website free. Find broken links, orphan pages and link equity distribution. Improve SEO rankings. No signup needed.',
  keywords: 'internal link analyzer, internal link checker free, check internal links seo, broken internal links, internal linking seo tool, orphan pages checker, link equity analyzer',
  openGraph: {
    title: 'Internal Link Analyzer — Check Internal Links Free | QuickToolify',
    description: 'Analyze internal link structure. Find broken links and improve site navigation SEO. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Internal Link Analyzer — Check Links Free | QuickToolify', description: 'Check internal links structure. Find broken links. Free, instant.', images: ['https://www.quicktoolify.com/api/og?title=Internal%20Link%20Analyzer&category=SEO%20Tools&color=%2310b981&emoji=%F0%9F%93%88'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Internal Link Analyzer', url: TOOL,
  description: 'Free internal link analyzer. Check internal linking structure, find broken links, analyze anchor text distribution and identify linking opportunities.',
  applicationCategory: 'WebApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '3840', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Why is internal linking important for SEO?', acceptedAnswer: { '@type': 'Answer', text: 'Internal links pass PageRank (link equity) between pages, help Google discover and crawl content, establish topic clusters, and improve user navigation — all key SEO ranking factors.' } },
    { '@type': 'Question', name: 'How to check internal links on a website?', acceptedAnswer: { '@type': 'Answer', text: 'Enter any URL in QuickToolify Internal Link Analyzer. The tool extracts and analyzes all internal links on that page — anchor text, destinations, nofollow status, and broken links.' } },
    { '@type': 'Question', name: 'What are broken internal links?', acceptedAnswer: { '@type': 'Answer', text: 'Internal links pointing to pages that return 404 errors. They waste PageRank, frustrate users, and signal poor site quality to Google.' } },
    { '@type': 'Question', name: 'What are orphan pages?', acceptedAnswer: { '@type': 'Answer', text: 'Orphan pages have no internal links pointing to them. Google may not find or index them. Add internal links to important pages to ensure they get crawled and ranked.' } },
    { '@type': 'Question', name: 'How many internal links should a page have?', acceptedAnswer: { '@type': 'Answer', text: 'There\'s no exact limit. Focus on quality over quantity. Link to relevant pages with descriptive anchor text. 3-10 contextual internal links per page is a good baseline.' } },
    { '@type': 'Question', name: 'What is anchor text and why does it matter?', acceptedAnswer: { '@type': 'Answer', text: 'Anchor text is the clickable text of a link. Using keyword-rich anchor text for internal links helps Google understand what the destination page is about and can boost its ranking.' } },
    { '@type': 'Question', name: 'Should internal links use nofollow?', acceptedAnswer: { '@type': 'Answer', text: 'Generally no. Internal links should be dofollow to pass PageRank between your pages. Use nofollow only for specific pages you don\'t want Google to rank (login, cart, etc.).' } },
    { '@type': 'Question', name: 'Is the internal link analyzer free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free. No signup, no limits. Analyze any URL instantly.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Analyze Internal Links Free',
  totalTime: 'PT20S',
  step: [
    { '@type': 'HowToStep', name: 'Enter URL', text: 'Enter the URL of the webpage you want to analyze internal links for.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Analyze Links', text: 'All internal links extracted with anchor text, destination URLs and status codes.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Fix & Optimize', text: 'Fix broken links, add missing links to orphan pages, optimize anchor text.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE}/category/seo-tools` },
    { '@type': 'ListItem', position: 3, name: 'Internal Link Analyzer', item: TOOL },
  ],
}

export default function InternalLinkAnalyzerPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="Internal Link Analyzer"
          subtitle="Check Internal Linking Structure Free — Find Broken Links & Optimize SEO."
          description="Analyze internal links on any webpage. Find broken links, check anchor text, identify orphan pages. Improve site navigation and rankings."
          rating={4.8} reviews="3.8K+ Reviews"
          category="SEO Tools" categorySlug="seo-tools" slug="internal-link-analyzer"
          iconBg="#fce7f3" iconColor="#ec4899"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="internal-link-analyzer" toolName="Internal Link Analyzer"
          outputExt="json" acceptTypes="text/plain" acceptLabel="URL"
          actionLabel="Analyze Links" accentColor="#ec4899" maxMB={1}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">3.8K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Links</span><span className="j2p-stat-lbl">Full Extraction</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Anchor Text</span><span className="j2p-stat-lbl">Distribution Check</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Broken Links</span><span className="j2p-stat-lbl">404 Detection</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Internal Link Analyzer — Check Internal Linking for SEO Free</h2>
            <p>QuickToolify&apos;s <strong>free internal link analyzer</strong> extracts all internal links from any webpage and analyzes them for SEO — anchor text quality, broken links (404s), nofollow status, and link distribution. A strong internal linking strategy is one of the highest-impact on-page SEO improvements you can make.</p>
            <h3>Why Internal Linking Matters for SEO</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔗', title: 'PageRank Distribution', description: 'Internal links pass link equity to important pages, boosting their rankings.' },
                { icon: '🕷️', title: 'Crawl Discovery', description: 'Google discovers pages through links. Well-linked pages get crawled and indexed faster.' },
                { icon: '🏗️', title: 'Topic Clusters', description: 'Linking related content builds topical authority clusters that Google rewards.' },
                { icon: '👤', title: 'User Navigation', description: 'Good internal links improve UX — users stay longer, reducing bounce rate.' },
                { icon: '🔑', title: 'Keyword Signals', description: 'Anchor text of internal links tells Google what the destination page is about.' },
                { icon: '📈', title: 'Orphan Page Recovery', description: 'Link to orphan pages to get them crawled, indexed and ranked by Google.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Screaming Frog vs Ahrefs — Internal Links</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Screaming Frog</div>
                <div role="columnheader">Ahrefs</div>
                <div role="columnheader">Moz</div>
              </div>
              {[
                ['100% Free', '✅', '⚠️ 500 URLs free', '❌ Paid', '❌ Paid'],
                ['No Signup Required', '✅', '❌', '❌', '❌'],
                ['Single URL Analysis', '✅', '✅', '✅', '✅'],
                ['Anchor Text Check', '✅', '✅', '✅', '✅'],
                ['Broken Link Detection', '✅', '✅', '✅', '✅'],
                ['Instant Results', '✅', '⚠️ Crawl time', '⚠️', '⚠️'],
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
        <HowItWorks title="How to Analyze Internal Links in 3 Steps" subtitle="Check link structure for any page instantly"
          steps={[
            { number: '1', title: 'Enter URL', description: 'Enter the full URL of the webpage you want to analyze.' },
            { number: '2', title: 'Analyze Links', description: 'All internal links extracted with anchor text, URLs and HTTP status.' },
            { number: '3', title: 'Fix & Optimize', description: 'Fix broken links, add links to orphan pages, improve anchor text keywords.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Internal Link Analyzer?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free SEO Tools"
          tools={[
            { name: 'H1 Tag Analyzer', description: 'Check H1 tags for SEO compliance', slug: 'h1-tag-analyzer' },
            { name: 'Meta Tag Analyzer', description: 'Analyze meta tags and SEO score', slug: 'meta-tag-analyzer' },
            { name: 'Backlink Checker', description: 'Check backlinks to any website', slug: 'backlink-checker' },
            { name: 'Keyword Density Checker', description: 'Check keyword density', slug: 'keyword-density-checker' },
            { name: 'Canonical URL Checker', description: 'Check canonical URL issues', slug: 'canonical-url-checker' },
            { name: 'Google SERP Preview', description: 'Preview Google search appearance', slug: 'serp-preview' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Internal Link Analyzer" subtitle="Everything about internal linking for SEO"
          faqs={[
            { question: 'Why is internal linking important for SEO?', answer: 'Internal links pass PageRank between pages, help Google crawl and discover content, establish topic clusters, and improve user navigation — all key ranking factors.' },
            { question: 'How to find broken internal links?', answer: 'Enter your page URL in the analyzer. Broken links (404s) are highlighted in red so you can fix or remove them quickly.' },
            { question: 'What are orphan pages and how to fix them?', answer: 'Orphan pages have no internal links pointing to them — Google may not find them. Fix by adding internal links from related pages to your orphan pages.' },
            { question: 'How many internal links should a page have?', answer: '3-10 contextual internal links per page is a good baseline. Focus on relevance and natural placement over quantity.' },
            { question: 'What anchor text should I use for internal links?', answer: 'Use keyword-rich descriptive anchor text that tells Google and users what the destination page is about. Avoid generic text like "click here".' },
            { question: 'Should I use nofollow on internal links?', answer: 'Generally no. Use dofollow internal links to pass PageRank. Only use nofollow on pages you don\'t want Google to rank (login, checkout, etc.).' },
            { question: 'How does internal linking affect PageRank?', answer: 'Pages with more internal links pointing to them receive more PageRank. Strategically link to your most important pages to boost their rankings.' },
            { question: 'Is the internal link analyzer free?', answer: 'Yes, 100% free. No signup, no daily limits. Analyze any URL.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="SEO tools, image tools, developer tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
