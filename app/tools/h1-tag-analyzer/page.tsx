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
const TOOL = `${SITE}/tools/h1-tag-analyzer`

export const metadata: Metadata = {
  title: 'H1 Tag Analyzer — Check H1 Tags for SEO Free Online | QuickToolify',
  description: 'Analyze H1 tags on any webpage free. Find missing, duplicate or multiple H1 tags instantly. Fix heading structure for better Google rankings. No signup needed.',
  keywords: 'h1 tag analyzer, check h1 tag seo, h1 tag checker free, missing h1 tag, duplicate h1 tag, h1 heading analyzer, seo h1 checker, heading structure analyzer',
  openGraph: {
    title: 'H1 Tag Analyzer — Check H1 Tags for SEO Free Online | QuickToolify',
    description: 'Find missing, duplicate or multiple H1 tags on any page. Fix heading SEO issues. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'H1 Tag Analyzer — Check H1 SEO Free | QuickToolify', description: 'Analyze H1 tags. Find missing and duplicate H1s. Free, instant.', images: ['https://www.quicktoolify.com/api/og?title=H1%20Tag%20Analyzer&category=SEO%20Tools&color=%2310b981&emoji=%F0%9F%93%88'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'H1 Tag Analyzer', url: TOOL,
  description: 'Free H1 tag analyzer. Check any webpage for missing, duplicate or multiple H1 tags. Analyze full heading structure for SEO optimization.',
  applicationCategory: 'WebApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '4320', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is an H1 tag and why is it important for SEO?', acceptedAnswer: { '@type': 'Answer', text: 'The H1 tag is the main heading of a webpage. It signals to Google what the page is about. A properly optimized H1 with your primary keyword is a key on-page SEO factor.' } },
    { '@type': 'Question', name: 'Should a page have only one H1 tag?', acceptedAnswer: { '@type': 'Answer', text: 'Best practice is one H1 per page containing your primary keyword. Multiple H1s can confuse search engines about your page\'s main topic, though Google can handle multiple H1s.' } },
    { '@type': 'Question', name: 'What happens if a page has no H1 tag?', acceptedAnswer: { '@type': 'Answer', text: 'Missing H1 is a missed SEO opportunity. Google uses the H1 to understand your page topic. Without it, you lose keyword relevance signals for your primary keyword.' } },
    { '@type': 'Question', name: 'How do I fix a missing H1 tag?', acceptedAnswer: { '@type': 'Answer', text: 'Add an H1 tag to your page containing your primary keyword. It should be descriptive, unique, and typically appear near the top of the page content.' } },
    { '@type': 'Question', name: 'Can I use my brand name as an H1 tag?', acceptedAnswer: { '@type': 'Answer', text: 'On your homepage, yes. On inner pages, use a keyword-rich H1 that describes the specific page content rather than your brand name for better SEO.' } },
    { '@type': 'Question', name: 'What is the ideal H1 tag length?', acceptedAnswer: { '@type': 'Answer', text: '20-70 characters is optimal. Include your primary keyword naturally. Avoid keyword stuffing — write for users first, then optimize for search.' } },
    { '@type': 'Question', name: 'How does H1 differ from the page title tag?', acceptedAnswer: { '@type': 'Answer', text: 'The title tag appears in browser tabs and search results. The H1 is visible on the page. They can be different but should both target your primary keyword.' } },
    { '@type': 'Question', name: 'Is the H1 tag analyzer free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free. No signup, no limits. Analyze any number of URLs.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Analyze H1 Tags on Any Webpage Free',
  totalTime: 'PT15S',
  step: [
    { '@type': 'HowToStep', name: 'Enter URL', text: 'Enter the URL of the webpage you want to analyze for H1 tag issues.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Analyze H1s', text: 'The tool fetches the page and analyzes all heading tags including H1, H2, H3 structure.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Fix Issues', text: 'Review findings — missing H1, multiple H1s, length issues — and fix on your website.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE}/category/seo-tools` },
    { '@type': 'ListItem', position: 3, name: 'H1 Tag Analyzer', item: TOOL },
  ],
}

export default function H1TagAnalyzerPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="H1 Tag Analyzer"
          subtitle="Check H1 Tags for SEO Free — Find Missing, Duplicate & Multiple H1s."
          description="Analyze any webpage's heading structure. Find missing H1, duplicate H1s, optimize for better Google rankings. No signup needed."
          rating={4.8} reviews="4.3K+ Reviews"
          category="SEO Tools" categorySlug="seo-tools" slug="h1-tag-analyzer"
          iconBg="#fce7f3" iconColor="#ec4899"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="h1-tag-analyzer" toolName="H1 Tag Analyzer"
          outputExt="json" acceptTypes="text/plain" acceptLabel="URL"
          actionLabel="Analyze H1 Tags" accentColor="#ec4899" maxMB={1}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">4.3K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">H1-H6</span><span className="j2p-stat-lbl">Full Heading Check</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Real-time Analysis</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Keyword</span><span className="j2p-stat-lbl">Density Check</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>H1 Tag Analyzer — Check Heading Structure for SEO Free</h2>
            <p>QuickToolify&apos;s <strong>free H1 tag analyzer</strong> checks any webpage for H1 tag issues — missing H1, multiple H1s, heading hierarchy problems, and keyword optimization. Fix these issues to improve your Google rankings immediately.</p>
            <h3>H1 Tag Issues That Hurt SEO</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '❌', title: 'Missing H1 Tag', description: 'No H1 on the page — Google loses your primary keyword signal. Biggest missed opportunity.' },
                { icon: '🔁', title: 'Multiple H1 Tags', description: 'More than one H1 dilutes keyword focus and confuses the topic hierarchy.' },
                { icon: '📏', title: 'H1 Too Long or Short', description: 'Extremely long H1s (150+ chars) or generic short ones miss keyword optimization.' },
                { icon: '🔑', title: 'Missing Primary Keyword', description: 'H1 exists but doesn\'t include the target keyword — losing relevance signal.' },
                { icon: '📊', title: 'Poor Heading Hierarchy', description: 'Skipping from H1 to H3 without H2 disrupts structure Google uses for context.' },
                { icon: '🔄', title: 'H1 Same as Title Tag', description: 'While not wrong, diversifying H1 and title tag targets more keyword variations.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Screaming Frog vs Ahrefs — H1 Analysis</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Screaming Frog</div>
                <div role="columnheader">Ahrefs</div>
                <div role="columnheader">SEMrush</div>
              </div>
              {[
                ['100% Free', '✅', '⚠️ 500 URLs free', '❌ Paid', '❌ Paid'],
                ['No Signup Required', '✅', '❌ Required', '❌ Required', '❌ Required'],
                ['Single URL Analysis', '✅', '✅', '✅', '✅'],
                ['Full Heading Structure', '✅', '✅', '✅', '✅'],
                ['Keyword in H1 Check', '✅', '⚠️', '✅', '✅'],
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
        <HowItWorks title="How to Analyze H1 Tags in 3 Steps" subtitle="Check heading structure for any URL instantly"
          steps={[
            { number: '1', title: 'Enter URL', description: 'Enter the full URL of the webpage you want to analyze.' },
            { number: '2', title: 'Analyze Headings', description: 'All H1-H6 tags extracted and analyzed for SEO issues.' },
            { number: '3', title: 'Fix & Improve', description: 'Review findings and fix heading structure issues on your website.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify H1 Tag Analyzer?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free SEO Tools"
          tools={[
            { name: 'Meta Tag Analyzer', description: 'Analyze meta title and description', slug: 'meta-tag-analyzer' },
            { name: 'Internal Link Analyzer', description: 'Check internal linking structure', slug: 'internal-link-analyzer' },
            { name: 'Keyword Density Checker', description: 'Check keyword density in content', slug: 'keyword-density-checker' },
            { name: 'Schema Markup Generator', description: 'Generate structured data free', slug: 'schema-generator' },
            { name: 'Google SERP Preview', description: 'Preview Google search results', slug: 'serp-preview' },
            { name: 'Canonical URL Checker', description: 'Check canonical URL issues', slug: 'canonical-url-checker' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — H1 Tag Analyzer" subtitle="Everything about H1 tags and heading SEO"
          faqs={[
            { question: 'What is an H1 tag and why does it matter for SEO?', answer: 'The H1 is the main heading on a page. Google uses it as a key signal for what the page is about. A keyword-optimized H1 directly supports your ranking for that keyword.' },
            { question: 'Should a page have only one H1?', answer: 'Best practice is one H1 per page. It should contain your primary keyword and describe the page topic clearly. Multiple H1s can dilute keyword focus.' },
            { question: 'What if a page has no H1 tag?', answer: 'Missing H1 is a missed SEO opportunity. Add an H1 with your primary keyword near the top of your page content.' },
            { question: 'How long should an H1 tag be?', answer: '20-70 characters is optimal. Include your primary keyword naturally. Write for users first, then optimize for search.' },
            { question: 'Should H1 be the same as the title tag?', answer: 'Not necessarily. They can be different — the title tag appears in search results, the H1 on the page. Both should target your primary keyword but can use different wording.' },
            { question: 'Can I have H2 or H3 without an H1?', answer: 'Technically yes but it\'s bad for SEO. You should always have an H1 before using H2 and H3. Skipping H1 removes your strongest keyword relevance signal.' },
            { question: 'Does Google still care about H1 tags?', answer: 'Yes. Google has confirmed H1 tags help understand page structure. While not the only ranking factor, a properly optimized H1 is a consistent on-page SEO element.' },
            { question: 'Is the H1 analyzer free?', answer: 'Yes, 100% free. No signup, no daily limits. Analyze as many URLs as you need.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="SEO tools, image tools, developer tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
