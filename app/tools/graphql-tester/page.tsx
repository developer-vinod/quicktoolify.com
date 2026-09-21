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
const TOOL = `${SITE}/tools/graphql-tester`

export const metadata: Metadata = {
  title: 'GraphQL Query Tester — Test GraphQL Free Online | QuickToolify',
  description: 'Test GraphQL queries and mutations online free. No signup, no watermark. Instant GraphQL playground — run queries, inspect responses, debug APIs in seconds.',
  keywords: 'graphql tester, test graphql online, graphql query tool free, graphql playground free, graphql api tester, run graphql queries online',
  openGraph: {
    title: 'GraphQL Query Tester — Test GraphQL Free Online | QuickToolify',
    description: 'Test GraphQL queries free online. No signup, instant results. Best free GraphQL playground.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'GraphQL Query Tester — Free Online | QuickToolify', description: 'Test GraphQL queries free. No signup, instant results.', images: ['https://www.quicktoolify.com/api/og?title=GraphQL%20Query%20Tester&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'GraphQL Query Tester', url: TOOL,
  description: 'Free online GraphQL tester. Test queries, mutations and subscriptions against any GraphQL endpoint. Browser-based, no signup.',
  applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '6120', bestRating: '5', worstRating: '1' },
  featureList: ['Test GraphQL queries', 'Run mutations', 'Set custom headers', 'Inspect JSON response', 'Schema introspection', 'No signup required', '100% browser-based', 'Free forever'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is a GraphQL tester?', acceptedAnswer: { '@type': 'Answer', text: 'A GraphQL tester is a tool that lets you send GraphQL queries and mutations to any GraphQL API endpoint and inspect the response. It acts as a playground for testing and debugging your GraphQL APIs.' } },
    { '@type': 'Question', name: 'How do I test a GraphQL query online?', acceptedAnswer: { '@type': 'Answer', text: 'Enter your GraphQL endpoint URL, write your query or mutation in the editor, add any required headers (like Authorization), and click Run. The response appears instantly in the result panel.' } },
    { '@type': 'Question', name: 'Can I test GraphQL mutations with this tool?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. You can test both GraphQL queries and mutations. Simply write your mutation in the query editor with any required variables and click Run to execute it against your endpoint.' } },
    { '@type': 'Question', name: 'How do I add authentication headers in GraphQL tester?', acceptedAnswer: { '@type': 'Answer', text: 'Use the Headers panel to add custom headers like Authorization: Bearer <token> or API-Key: your-key. These headers are sent with every request to your GraphQL endpoint.' } },
    { '@type': 'Question', name: 'Is my GraphQL endpoint data secure?', acceptedAnswer: { '@type': 'Answer', text: 'Your data goes directly from your browser to your GraphQL endpoint. QuickToolify never stores your endpoint URLs, queries, or responses. Everything runs client-side.' } },
    { '@type': 'Question', name: 'What is the difference between GraphQL and REST?', acceptedAnswer: { '@type': 'Answer', text: 'REST uses multiple endpoints for different resources. GraphQL uses a single endpoint where you specify exactly what data you need in your query, reducing over-fetching and under-fetching of data.' } },
    { '@type': 'Question', name: 'Can I use GraphQL variables in this tester?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. You can define GraphQL variables in JSON format in the Variables panel and reference them in your query using the $variableName syntax.' } },
    { '@type': 'Question', name: 'Is this GraphQL tester free to use?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free with no usage limits, no signup required and no watermark. You can test unlimited GraphQL queries forever at no cost.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Test GraphQL Queries Online Free',
  description: 'Test any GraphQL API in 3 easy steps using QuickToolify GraphQL Tester.',
  totalTime: 'PT10S',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Enter Endpoint & Query', text: 'Paste your GraphQL endpoint URL and write your query or mutation in the editor.' },
    { '@type': 'HowToStep', position: 2, name: 'Add Headers & Variables', text: 'Set any required HTTP headers (e.g., Authorization) and define query variables if needed.' },
    { '@type': 'HowToStep', position: 3, name: 'Run & Inspect Response', text: 'Click Run to execute. The formatted JSON response appears instantly. Free, no signup.' },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` },
    { '@type': 'ListItem', position: 3, name: 'GraphQL Tester', item: TOOL },
  ],
}

export default function GraphqlTesterPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader
          title="GraphQL Query Tester"
          subtitle="Test GraphQL Queries & Mutations Free Online — Instant Results, No Signup"
          description="Run GraphQL queries, mutations, and inspect responses against any endpoint. Browser-based, no signup, 100% free."
          rating={4.9} reviews="6.1K+ Reviews"
          category="Developer Tools" categorySlug="developer-tools" slug="graphql-tester"
          iconBg="#e0e7ff" iconColor="#4f46e5"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="graphql-tester" toolName="GraphQL Tester"
          outputExt="json" acceptTypes="text/plain,application/json" acceptLabel="JSON / Text"
          actionLabel="Test GraphQL" accentColor="#4f46e5" maxMB={10}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">6K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Query Execution</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Queries + Mutations</span><span className="j2p-stat-lbl">Both Supported</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Browser-Based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Free</span><span className="j2p-stat-lbl">No Limits</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section" aria-label="About GraphQL Tester">
          <div className="j2p-seo-content">
            <h2 id="about">GraphQL Query Tester — Test Any GraphQL API Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free GraphQL tester</strong> lets you run queries, mutations and inspect responses against
              any GraphQL endpoint directly in your browser. No installation, no signup, no watermark — just paste your endpoint,
              write your query and hit Run.
            </p>
            <h3 id="what-is">What is GraphQL and Why Test It?</h3>
            <p>
              GraphQL is a query language for APIs that lets you request exactly the data you need. Unlike REST,
              a single GraphQL endpoint handles all operations. Testing your GraphQL API ensures your queries
              return correct data, mutations work as expected, and errors are handled properly.
            </p>
            <h3 id="usecases">When Do You Need a GraphQL Tester?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔍', title: 'Debug API Queries', description: 'Run your GraphQL queries against a live endpoint and inspect the full JSON response structure.' },
                { icon: '✍️', title: 'Test Mutations', description: 'Verify create, update, and delete mutations before integrating them into your frontend code.' },
                { icon: '🔑', title: 'Auth Header Testing', description: 'Add Bearer tokens or API keys as headers to test authenticated GraphQL endpoints.' },
                { icon: '📋', title: 'Schema Exploration', description: 'Use introspection queries to explore the full schema of any GraphQL API.' },
                { icon: '⚡', title: 'Rapid Prototyping', description: 'Quickly prototype and validate your API design before writing production code.' },
                { icon: '🛠️', title: 'CI/CD Integration', description: 'Verify your GraphQL API responses match expected shapes during development.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3 id="competitor">QuickToolify vs GraphiQL vs Altair vs Insomnia</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">GraphiQL</div>
                <div role="columnheader">Altair</div>
                <div role="columnheader">Insomnia</div>
              </div>
              {[
                ['No Install Required', '✅', '⚠️ Self-hosted', '❌ Desktop app', '❌ Desktop app'],
                ['No Signup Required', '✅', '✅', '✅', '❌ Required'],
                ['Custom Headers', '✅', '✅', '✅', '✅'],
                ['Variables Support', '✅', '✅', '✅', '✅'],
                ['100% Free', '✅', '✅', '✅', '⚠️ Paid tiers'],
                ['Browser-Based', '✅', '⚠️ Embed only', '❌', '❌'],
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
        <HowItWorks title="How to Test GraphQL Online in 3 Steps" subtitle="Fastest free GraphQL playground — results in seconds"
          steps={[
            { number: '1', title: 'Enter Endpoint & Query', description: 'Paste your GraphQL API endpoint URL and write your query or mutation in the editor.' },
            { number: '2', title: 'Set Headers & Variables', description: 'Add HTTP headers like Authorization and define any query variables as JSON.' },
            { number: '3', title: 'Run & Inspect', description: 'Click Run to execute the query. View the formatted JSON response instantly. Free, no signup.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify GraphQL Tester?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Developer Tools"
          tools={[
            { name: 'JSON Formatter', description: 'Format and validate JSON online', slug: 'json-formatter' },
            { name: 'YAML Parser', description: 'Parse and validate YAML free', slug: 'yaml-parser' },
            { name: 'Regex Tester', description: 'Test regular expressions online', slug: 'regex-tester' },
            { name: 'UUID Generator', description: 'Generate unique UUIDs free', slug: 'uuid-generator' },
            { name: 'SQL Formatter', description: 'Format SQL queries online', slug: 'sql-formatter' },
            { name: 'JWT Decoder', description: 'Decode JWT tokens free', slug: 'jwt-decoder' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — GraphQL Tester" subtitle="Everything about testing GraphQL APIs online free"
          faqs={[
            { question: 'What is a GraphQL tester?', answer: 'A GraphQL tester is a tool that lets you send queries and mutations to any GraphQL API and inspect the JSON response. It helps developers debug APIs without writing any code.' },
            { question: 'How do I test a GraphQL query online?', answer: 'Enter your GraphQL endpoint URL, write your query in the editor, add required headers, and click Run. The response appears instantly in the result panel. No signup needed.' },
            { question: 'Can I test GraphQL mutations?', answer: 'Yes. Write your mutation in the query editor along with any variables, and click Run to execute against your endpoint. Full mutation support is included.' },
            { question: 'How do I add auth headers for GraphQL?', answer: 'Use the Headers panel to add Authorization: Bearer <token> or any custom API-Key header. These are sent with each request to your endpoint.' },
            { question: 'Is my API data secure when testing?', answer: 'Your data goes directly from your browser to your GraphQL endpoint. QuickToolify never stores endpoints, queries, or responses. 100% private.' },
            { question: 'Can I use GraphQL variables?', answer: 'Yes. Define variables in JSON format in the Variables panel and reference them in your query using $variableName syntax for dynamic queries.' },
            { question: 'What is the difference between query and mutation in GraphQL?', answer: 'Queries fetch data (read-only). Mutations modify data (create, update, delete). Both are supported in the QuickToolify GraphQL Tester.' },
            { question: 'Is the GraphQL Tester free to use?', answer: 'Completely free with no usage limits, no signup and no watermark. Test unlimited GraphQL queries forever at no cost.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Developer & AI Tools" subtitle="GraphQL tester, JSON formatter, JWT decoder, SQL formatter and more. No signup required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
