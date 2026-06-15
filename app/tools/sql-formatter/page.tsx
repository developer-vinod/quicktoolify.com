import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SqlFormatterClient from './SqlFormatterClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/sql-formatter`

export const metadata: Metadata = {
  title: 'SQL Formatter & Beautifier — Format SQL Queries Online Free | QuickToolify',
  description: 'Format, beautify and prettify SQL queries online free. Supports MySQL, PostgreSQL, SQLite, MSSQL. Clean indentation, keyword highlighting. No signup needed.',
  keywords: 'sql formatter, sql beautifier, format sql online, sql query formatter, sql prettifier, sql formatter online free, mysql formatter, postgresql formatter, sql indentation, sql syntax highlighter',
  openGraph: {
    title: 'SQL Formatter & Beautifier — Format SQL Queries Free Online',
    description: 'Format and beautify SQL queries instantly. MySQL, PostgreSQL, SQLite support. No signup, 100% free.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify SQL Formatter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SQL Formatter — Format SQL Online Free | QuickToolify',
    description: 'Format SQL queries with proper indentation and keyword highlighting. Free, no signup.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'SQL Formatter & Beautifier',
  description: 'Free online SQL formatter. Format, beautify and prettify SQL queries with proper indentation and syntax highlighting. Supports MySQL, PostgreSQL, SQLite.',
  url: TOOL,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7320', bestRating: '5', worstRating: '1' },
  featureList: ['Format SQL queries', 'Keyword uppercasing', 'Syntax highlighting', 'MySQL/PostgreSQL/SQLite support', 'Minify SQL', 'Copy to clipboard', 'No signup required'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to format SQL query online?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your SQL query into QuickToolify SQL Formatter and click Format SQL. Your query gets proper indentation, keyword uppercasing and line breaks — instantly, free, no signup.' } },
    { '@type': 'Question', name: 'Does it support MySQL and PostgreSQL?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. QuickToolify SQL Formatter supports standard SQL syntax used in MySQL, PostgreSQL, SQLite, MSSQL and most other relational databases.' } },
    { '@type': 'Question', name: 'What is SQL beautifying?', acceptedAnswer: { '@type': 'Answer', text: 'SQL beautifying adds proper indentation, line breaks, and uppercases SQL keywords (SELECT, FROM, WHERE, JOIN, etc.) making complex queries easy to read and maintain.' } },
    { '@type': 'Question', name: 'Can I minify SQL queries?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Click Minify SQL to remove all extra whitespace and line breaks, creating the most compact version for use in production code or APIs.' } },
    { '@type': 'Question', name: 'Is my SQL data secure?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. All SQL formatting runs in your browser. Your query is never sent to any server — 100% private.' } },
    { '@type': 'Question', name: 'What is the difference between SQL formatter and SQL validator?', acceptedAnswer: { '@type': 'Answer', text: 'A SQL formatter beautifies and indents your SQL. A SQL validator checks syntax correctness. Our tool focuses on formatting with basic syntax structure support.' } },
    { '@type': 'Question', name: 'Does it uppercase SQL keywords?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. SQL keywords like SELECT, FROM, WHERE, JOIN, ORDER BY, GROUP BY are automatically uppercased for standard convention and readability.' } },
    { '@type': 'Question', name: 'Can I use it for stored procedures?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Paste your stored procedure or complex multi-statement SQL and it will format the whole query with proper indentation.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Format SQL Query Online Free',
  totalTime: 'PT5S',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Paste your SQL', text: 'Paste your raw or minified SQL query into the input editor.' },
    { '@type': 'HowToStep', position: 2, name: 'Click Format SQL', text: 'Click Format SQL to get properly indented, keyword-uppercased output.' },
    { '@type': 'HowToStep', position: 3, name: 'Copy the result', text: 'Copy the formatted SQL to clipboard and use it in your code or documentation.' },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` },
    { '@type': 'ListItem', position: 3, name: 'SQL Formatter', item: TOOL },
  ],
}

export default function SqlFormatterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader
          title="SQL Formatter & Beautifier"
          subtitle="Format, Beautify & Prettify SQL Queries Online Free — Instant Results"
          description="Format SQL with proper indentation and keyword uppercasing. MySQL, PostgreSQL, SQLite supported. No signup, 100% free."
          rating={4.8}
          reviews="7.3K+ Reviews"
          category="Developer Tools"
          categorySlug="developer-tools"
          slug="sql-formatter"
          iconBg="#e0e7ff"
          iconColor="#4f46e5"
        />

        <SimpleAdSlots position="top" />
        <SqlFormatterClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">7K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">MySQL/PG/SQLite</span><span className="j2p-stat-lbl">All Dialects</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Real-time Format</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Browser-Based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Free</span><span className="j2p-stat-lbl">No Limits</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About SQL Formatter">
          <div className="j2p-seo-content">
            <h2 id="about">SQL Formatter — Format & Beautify SQL Queries Online Free</h2>
            <p>
              QuickToolify&apos;s <strong>free SQL formatter</strong> instantly formats raw or minified SQL queries with proper indentation,
              line breaks and keyword uppercasing. Works with MySQL, PostgreSQL, SQLite, MSSQL and standard SQL.
              All processing is done in your browser — no server upload, no signup, completely free.
            </p>

            <h3 id="usecases">Why Format SQL Queries?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📖', title: 'Better Readability', desc: 'Properly indented SQL is much easier to read, review and maintain by your whole team.' },
                { icon: '🐛', title: 'Debug SQL Faster', desc: 'Find JOIN issues, missing WHERE conditions and subquery errors much faster in formatted SQL.' },
                { icon: '📋', title: 'Code Reviews', desc: 'Submit readable SQL in pull requests and documentation without messy one-liners.' },
                { icon: '🛠️', title: 'Database Design', desc: 'Format CREATE TABLE, ALTER TABLE and stored procedures for clean database schemas.' },
                { icon: '📚', title: 'Documentation', desc: 'Include clean, readable SQL examples in API docs, README files and wikis.' },
                { icon: '⚡', title: 'Query Optimization', desc: 'Understand complex JOINs and subqueries better when they are properly indented.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">QuickToolify vs SQLFormat.org vs FreeFormatter vs Prettier</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">SQLFormat.org</div>
                <div role="columnheader">FreeFormatter</div>
                <div role="columnheader">Prettier CLI</div>
              </div>
              {[
                ['100% Free, No Limits', '✅', '✅', '✅', '✅'],
                ['No Signup Required', '✅', '✅', '✅', '✅'],
                ['Browser-based (Private)', '✅', '❌ Server-side', '❌ Server-side', '✅ Local CLI'],
                ['MySQL/PostgreSQL Support', '✅', '✅', '⚠️', '✅'],
                ['Keyword Uppercasing', '✅', '✅', '⚠️', '✅'],
                ['Minify SQL', '✅', '✅', '❌', '❌'],
                ['No Installation Needed', '✅', '✅', '✅', '❌ npm install'],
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

        <HowItWorks
          title="How to Format SQL Online in 3 Steps"
          subtitle="Free SQL formatter with real-time preview"
          steps={[
            { number: '1', title: 'Paste Your SQL', description: 'Paste raw, minified or messy SQL into the input editor.' },
            { number: '2', title: 'Click Format SQL', description: 'Get properly indented SQL with uppercase keywords and aligned columns instantly.' },
            { number: '3', title: 'Copy & Use', description: 'Copy the clean SQL to clipboard and use in your codebase, docs or IDE.' },
          ]}
        />

        <WhyChoose
          title="Why Use QuickToolify SQL Formatter?"
          features={[
            { title: 'All SQL Dialects', description: 'MySQL, PostgreSQL, SQLite, MSSQL, Oracle SQL — all standard SQL syntax is supported.' },
            { title: 'Keyword Uppercasing', description: 'SELECT, FROM, WHERE, JOIN, GROUP BY, ORDER BY are automatically capitalized for convention.' },
            { title: 'Real-time Formatting', description: 'See the formatted result as you type — no need to click a button every time.' },
            { title: 'Minify SQL', description: 'Remove all whitespace to create compact SQL for production use in APIs and apps.' },
            { title: '100% Private', description: 'All formatting runs in your browser. Your SQL queries never leave your device.' },
            { title: 'No Installation', description: 'No npm install, no IDE plugin, no account — just open and use instantly, completely free.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Developer Tools"
          tools={[
            { name: 'JSON Formatter', description: 'Format & validate JSON free', slug: 'json-formatter' },
            { name: 'URL Encoder/Decoder', description: 'Encode & decode URLs instantly', slug: 'url-encoder' },
            { name: 'JWT Decoder', description: 'Decode JWT tokens online free', slug: 'jwt-decoder' },
            { name: 'Regex Tester', description: 'Test regular expressions online', slug: 'regex-tester' },
            { name: 'UUID Generator', description: 'Generate unique UUIDs free', slug: 'uuid-generator' },
            { name: 'Hash Generator', description: 'Generate MD5, SHA-256 hashes', slug: 'hash-generator' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions — SQL Formatter"
          subtitle="Everything about formatting SQL queries online"
          faqs={[
            { question: 'How to format SQL query online?', answer: 'Paste your SQL into the input editor on QuickToolify SQL Formatter and click Format SQL. Your query gets proper indentation and uppercased keywords — free, no signup.' },
            { question: 'Does it support MySQL and PostgreSQL?', answer: 'Yes. Standard SQL syntax used in MySQL, PostgreSQL, SQLite, MSSQL and other relational databases is fully supported.' },
            { question: 'What is SQL beautifying?', answer: 'SQL beautifying adds indentation, line breaks and uppercases SQL keywords (SELECT, FROM, WHERE, JOIN, etc.) to make complex queries readable and maintainable.' },
            { question: 'Can I minify SQL queries?', answer: 'Yes. Click Minify SQL to remove all whitespace, creating compact SQL for production use in APIs and application code.' },
            { question: 'Is my SQL data secure?', answer: 'Yes. All formatting runs in your browser. Your SQL queries are never sent to any server — 100% private and secure.' },
            { question: 'Does it uppercase SQL keywords automatically?', answer: 'Yes. Keywords like SELECT, FROM, WHERE, JOIN, ORDER BY, GROUP BY, HAVING, LIMIT are all automatically uppercased.' },
            { question: 'Can I format stored procedures?', answer: 'Yes. Paste any stored procedure, function or multi-statement SQL and it formats the entire block with proper indentation.' },
            { question: 'What indentation style is used?', answer: 'The formatter uses 2-space indentation by default, aligning clauses for maximum readability. You can adjust the indent size in the settings.' },
          ]}
        />

        <CTABanner
          title="Explore 211+ Free Developer & AI Tools"
          subtitle="JSON formatter, JWT decoder, image tools, PDF tools and more. No account, instant results."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
