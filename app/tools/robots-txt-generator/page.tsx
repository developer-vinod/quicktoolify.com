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
import RobotsTxtGeneratorClient from './RobotsTxtGeneratorClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/robots-txt-generator`

export const metadata: Metadata = {
  title: 'Robots.txt Generator — Create robots.txt File Free Online | QuickToolify',
  description: 'Generate robots.txt file free online. Control search engine crawling with custom rules — no signup, no watermark, 100% free. Best free robots.txt generator.',
  keywords: 'robots.txt generator, create robots.txt, generate robots.txt free, robots txt file generator, robots.txt creator online, custom robots.txt generator, seo robots txt tool, disallow crawling free',
  openGraph: {
    title: 'Robots.txt Generator — Create robots.txt File Free Online | QuickToolify',
    description: 'Generate robots.txt file free. Control search engine crawling — no signup, 100% free.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Robots.txt Generator — Free Online | QuickToolify', description: 'Create robots.txt free online. No signup required.', images: ['https://www.quicktoolify.com/api/og?title=Robots.txt%20Generator&category=SEO%20Tools&color=%2310b981&emoji=%F0%9F%93%88'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Robots.txt Generator', url: TOOL,
  description: 'Free online robots.txt generator. Create custom robots.txt files to control search engine crawling for any website.',
  applicationCategory: 'WebApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7320', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is a robots.txt file?', acceptedAnswer: { '@type': 'Answer', text: 'A robots.txt file is a text file placed in your website root that tells search engine crawlers which pages or sections they can or cannot access. It controls how Googlebot, Bingbot, and other crawlers index your site.' } },
    { '@type': 'Question', name: 'How to create a robots.txt file for my website?', acceptedAnswer: { '@type': 'Answer', text: 'Use QuickToolify Robots.txt Generator. Select which bots to allow/disallow, add disallow rules for private directories, set your sitemap URL, and click Generate. Download and upload the file to your website root.' } },
    { '@type': 'Question', name: 'Where do I put the robots.txt file?', acceptedAnswer: { '@type': 'Answer', text: 'Place robots.txt in your website root directory — accessible at yourdomain.com/robots.txt. This is the only location search engines check for it.' } },
    { '@type': 'Question', name: 'Should I block Googlebot in robots.txt?', acceptedAnswer: { '@type': 'Answer', text: 'No, unless you have pages you do not want indexed. Blocking Googlebot prevents your site from appearing in Google search results. Only disallow private, admin, or duplicate pages.' } },
    { '@type': 'Question', name: 'What directories should I disallow in robots.txt?', acceptedAnswer: { '@type': 'Answer', text: 'Common directories to disallow: /admin/, /wp-admin/, /login/, /cart/, /checkout/, /thank-you/, /api/, /private/, /_next/ (Next.js). Never disallow your main content pages.' } },
    { '@type': 'Question', name: 'Can robots.txt block all search engines?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Use "User-agent: *" with "Disallow: /" to block all search engines from crawling your entire site. However, this removes your site from all search results.' } },
    { '@type': 'Question', name: 'Should I include my sitemap in robots.txt?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, always. Add "Sitemap: https://yourdomain.com/sitemap.xml" at the end of your robots.txt. This helps search engines discover all your pages faster.' } },
    { '@type': 'Question', name: 'Does robots.txt affect SEO?', acceptedAnswer: { '@type': 'Answer', text: 'Yes significantly. Incorrect robots.txt rules can block important pages from being indexed, hurting your rankings. Always test your robots.txt with Google Search Console after making changes.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Generate a robots.txt File Free',
  totalTime: 'PT2M',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', name: 'Configure Rules', text: 'Select which bots to allow or disallow. Add directory rules for pages you want to block from crawling.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Add Sitemap URL', text: 'Enter your XML sitemap URL so search engines can discover all your pages automatically.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download & Upload', text: 'Click Generate, download the robots.txt file, and upload it to your website root directory.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE}/category/seo-tools` },
    { '@type': 'ListItem', position: 3, name: 'Robots.txt Generator', item: TOOL },
  ],
}

export default function RobotsTxtGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="Robots.txt Generator"
          subtitle="Create robots.txt File Free Online — Control Search Engine Crawling Instantly"
          description="Generate a perfect robots.txt file for your website. Control Googlebot, Bingbot and all crawlers. Add sitemap, disallow rules. No signup required."
          rating={4.8} reviews="7.3K+ Reviews"
          category="SEO Tools" categorySlug="seo-tools" slug="robots-txt-generator"
          iconBg="#fce7f3" iconColor="#ec4899"
        />
        <SimpleAdSlots position="top" />
        <RobotsTxtGeneratorClient />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">7K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Bots</span><span className="j2p-stat-lbl">Supported</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Generation</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Sitemap</span><span className="j2p-stat-lbl">Auto Include</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Robots.txt Generator — Create robots.txt File Free Online</h2>
            <p>QuickToolify&apos;s <strong>free robots.txt generator</strong> creates a perfectly formatted robots.txt file for your website. Control which pages search engine crawlers can access, add your sitemap, and block unwanted bots — all in seconds.</p>
            <h3>Why Do You Need a robots.txt File?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔍', title: 'Control Crawl Budget', description: 'Tell Google to focus crawling on important pages and skip admin, duplicate, or private sections.' },
                { icon: '🚫', title: 'Block Private Pages', description: 'Prevent search engines from indexing login, cart, checkout, and admin pages.' },
                { icon: '📄', title: 'Declare Your Sitemap', description: 'Include your sitemap URL so crawlers discover all pages on your site automatically.' },
                { icon: '🤖', title: 'Block Bad Bots', description: 'Stop scrapers and malicious bots from crawling and stealing your content.' },
                { icon: '⚡', title: 'Improve Site Speed', description: 'Reducing unnecessary crawling saves server resources and improves response times.' },
                { icon: '📈', title: 'Boost SEO Rankings', description: 'Proper robots.txt configuration ensures your valuable pages get crawled and indexed first.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Other robots.txt Generators</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">SEOptimer</div>
                <div role="columnheader">Yoast SEO</div>
                <div role="columnheader">Screaming Frog</div>
              </div>
              {[
                ['100% Free',           '✅', '⚠️ Limited', '⚠️ Plugin', '❌ Paid'],
                ['No Signup',           '✅', '❌ Required', '❌ WP account', '❌ Required'],
                ['Custom Disallow',     '✅', '✅', '⚠️ Basic', '✅'],
                ['Multiple Bot Rules',  '✅', '✅', '⚠️', '✅'],
                ['Sitemap Field',       '✅', '✅', '✅', '✅'],
                ['Instant Download',    '✅', '✅', '⚠️', '✅'],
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
        <HowItWorks title="How to Generate robots.txt in 3 Steps" subtitle="Create your robots.txt in under 2 minutes"
          steps={[
            { number: '1', title: 'Configure Rules', description: 'Select bots and add disallow rules for pages you want to block from search engines.' },
            { number: '2', title: 'Add Sitemap URL', description: 'Enter your XML sitemap URL to help crawlers discover all your pages.' },
            { number: '3', title: 'Download & Deploy', description: 'Download the generated robots.txt and upload to your website root directory.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Robots.txt Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free SEO Tools"
          tools={[
            { name: 'XML Sitemap Generator', description: 'Generate XML sitemap free online', slug: 'generate-sitemap-online' },
            { name: 'Meta Tag Analyzer', description: 'Analyze meta tags for SEO', slug: 'meta-tag-analyzer' },
            { name: 'Google SERP Preview', description: 'Preview your Google listing', slug: 'serp-preview' },
            { name: 'Schema Markup Generator', description: 'Generate JSON-LD schema free', slug: 'schema-generator' },
            { name: 'Canonical URL Checker', description: 'Find canonical URL issues', slug: 'canonical-url-checker' },
            { name: 'Keyword Density Checker', description: 'Check keyword density free', slug: 'keyword-density-checker' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Robots.txt Generator" subtitle="Everything about creating robots.txt files for SEO"
          faqs={[
            { question: 'What is a robots.txt file?', answer: 'A robots.txt file tells search engine crawlers which pages they can or cannot access. It controls how Googlebot and other bots index your website.' },
            { question: 'Where do I put the robots.txt file?', answer: 'Place robots.txt in your website root directory — accessible at yourdomain.com/robots.txt. This is the only location search engines check.' },
            { question: 'What directories should I disallow?', answer: 'Common directories to disallow: /admin/, /wp-admin/, /login/, /cart/, /checkout/, /api/, /private/. Never disallow your main content pages.' },
            { question: 'Should I include my sitemap in robots.txt?', answer: 'Yes always. Add "Sitemap: https://yourdomain.com/sitemap.xml" to help search engines discover all your pages faster.' },
            { question: 'Can I block all search engines?', answer: 'Yes using "User-agent: *" with "Disallow: /" — but this removes your entire site from all search results. Only do this for staging or private sites.' },
            { question: 'Does robots.txt affect SEO?', answer: 'Yes significantly. Incorrect rules can block important pages from being indexed. Always test with Google Search Console after changes.' },
            { question: 'How do I block only specific bots?', answer: 'Use multiple User-agent entries. For example, add "User-agent: GPTBot" with "Disallow: /" to block AI scrapers while keeping Google access.' },
            { question: 'Can robots.txt prevent content scraping?', answer: 'It can deter polite bots but malicious scrapers ignore robots.txt. For real protection, use rate limiting and bot detection at the server level.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered SEO Tools" subtitle="Robots.txt generator, sitemap generator, meta tag analyzer and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
