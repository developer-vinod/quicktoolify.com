import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import RegexTesterClient from './RegexTesterClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/regex-tester`

export const metadata: Metadata = {
  title: 'Regex Tester — Test Regular Expressions Online Free | QuickToolify',
  description: 'Test regular expressions online free. Real-time match highlighting, replace mode, quick patterns. JavaScript regex tester with flags support. No signup, 100% free.',
  keywords: 'regex tester, regular expression tester, test regex online, regex validator, regex checker free, javascript regex tester, regex match online, regex replace online, regex playground',
  openGraph: {
    title: 'Regex Tester — Test Regular Expressions Free Online',
    description: 'Test regex patterns with real-time match highlighting. Match and replace modes. Quick patterns for email, URL, phone. No signup, 100% free.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify Regex Tester' }],
  },
  twitter: { card: 'summary_large_image', title: 'Regex Tester — Test Regex Free | QuickToolify', description: 'Real-time regex testing with match highlighting. Free, no signup.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Regex Tester', description: 'Free online regular expression tester. Test regex patterns with real-time match highlighting and replace mode.', url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '7120', bestRating: '5', worstRating: '1' }, creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How to test a regular expression online?', acceptedAnswer: { '@type': 'Answer', text: 'Enter your regex pattern in the pattern field, paste your test string, and matches are highlighted in real-time. Free, no signup required.' } },
    { '@type': 'Question', name: 'What are regex flags?', acceptedAnswer: { '@type': 'Answer', text: 'Regex flags modify matching behavior: g (global - find all matches), i (case-insensitive), m (multiline - ^ and $ match line boundaries), s (dotAll - . matches newline), u (unicode), y (sticky).' } },
    { '@type': 'Question', name: 'How to match email addresses with regex?', acceptedAnswer: { '@type': 'Answer', text: 'Use the pattern: [a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,} with flag gi. Click the Email quick pattern button to load it automatically.' } },
    { '@type': 'Question', name: 'How to use regex replace?', acceptedAnswer: { '@type': 'Answer', text: 'Switch to Replace mode, enter your replacement string. Use $1, $2 etc. for captured groups. The replaced text shows in real-time.' } },
    { '@type': 'Question', name: 'What is the difference between .* and .+?', acceptedAnswer: { '@type': 'Answer', text: '.* matches zero or more of any character. .+ matches one or more. So .* can match an empty string but .+ requires at least one character.' } },
    { '@type': 'Question', name: 'How to make regex case-insensitive?', acceptedAnswer: { '@type': 'Answer', text: 'Add the i flag. For example, /hello/i matches "hello", "Hello", "HELLO" and all case variations.' } },
    { '@type': 'Question', name: 'What does the g flag do in regex?', acceptedAnswer: { '@type': 'Answer', text: 'The g (global) flag finds all matches in the string, not just the first one. Without g, regex stops after the first match.' } },
    { '@type': 'Question', name: 'How to match a URL with regex?', acceptedAnswer: { '@type': 'Answer', text: 'Use the URL quick pattern in our tester. The standard pattern is: https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b' } },
  ] },
  { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Test Regex Online Free', totalTime: 'PT5S', step: [
    { '@type': 'HowToStep', position: 1, name: 'Enter regex pattern', text: 'Type your regex pattern in the pattern field, or choose a quick pattern like Email, URL, Phone.' },
    { '@type': 'HowToStep', position: 2, name: 'Paste test string', text: 'Enter the text you want to test your regex against in the test string area.' },
    { '@type': 'HowToStep', position: 3, name: 'View matches', text: 'Matches are highlighted in real-time with a count. Switch to Replace mode to test substitutions.' },
  ] },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` },
    { '@type': 'ListItem', position: 3, name: 'Regex Tester', item: TOOL },
  ] },
]

export default function RegexTesterPage() {
  return (
    <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader title="Regex Tester" subtitle="Test Regular Expressions Online Free — Real-time Match Highlighting" description="Test regex patterns with real-time highlighting. Match + Replace modes. Quick patterns for email, URL, phone, IP. No signup." rating={4.9} reviews="7.1K+ Reviews" category="Developer Tools" categorySlug="developer-tools" slug="regex-tester" iconBg="#e0e7ff" iconColor="#4f46e5" />
        <SimpleAdSlots position="top" />
        <RegexTesterClient />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">7.1K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Real-time</span><span className="j2p-stat-lbl">Match Highlighting</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Match + Replace</span><span className="j2p-stat-lbl">Both Modes</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">6 Quick</span><span className="j2p-stat-lbl">Pattern Templates</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Regex Tester — Test Regular Expressions Online Free</h2>
            <p>QuickToolify&apos;s <strong>free regex tester</strong> lets you test regular expressions with real-time match highlighting. Write your pattern, paste test text, and see all matches highlighted instantly. Supports match count, replace mode, and 6 ready-to-use quick patterns for email, URL, phone, IPv4, dates and hex colors.</p>
            <h3>Common Regex Patterns You Can Test</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📧', title: 'Email Validation', desc: 'Test email address regex patterns to validate user input in forms and APIs.' },
                { icon: '🔗', title: 'URL Matching', desc: 'Match HTTP and HTTPS URLs from text content, log files or user input.' },
                { icon: '📞', title: 'Phone Numbers', desc: 'Validate US/international phone number formats in contact forms.' },
                { icon: '🌐', title: 'IP Addresses', desc: 'Match IPv4 addresses in server logs, config files or network data.' },
                { icon: '📅', title: 'Date Formats', desc: 'Parse MM/DD/YYYY, YYYY-MM-DD and other date formats from text.' },
                { icon: '🎨', title: 'Hex Colors', desc: 'Extract hex color codes like #FF5733 from CSS or design files.' },
              ].map((uc, i) => <div key={i} className="j2p-usecase-card"><span className="j2p-uc-icon">{uc.icon}</span><div><strong>{uc.title}</strong><p>{uc.desc}</p></div></div>)}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Test Regex in 3 Steps" subtitle="Free regex tester — real-time results" steps={[
          { number: '1', title: 'Enter Your Pattern', description: 'Type your regex pattern and flags, or click a quick pattern like Email, URL, Phone.' },
          { number: '2', title: 'Paste Test String', description: 'Enter the text to test. Matches are highlighted in yellow in real-time as you type.' },
          { number: '3', title: 'View Results', description: 'See match count and all matched values. Switch to Replace mode to test substitutions.' },
        ]} />
        <WhyChoose title="Why Use QuickToolify Regex Tester?" features={[
          { title: 'Real-time Highlighting', description: 'Matches are highlighted in your test string as you type — no button needed.' },
          { title: 'Match & Replace Modes', description: 'Test both match and replace regex operations with captured group support ($1, $2).' },
          { title: '6 Quick Patterns', description: 'One-click patterns for email, URL, phone, IPv4, date and hex color — common developer needs.' },
          { title: 'All Regex Flags', description: 'g, i, m, s, u, y flags all supported. Combine multiple flags for complex patterns.' },
          { title: '100% Private', description: 'All regex processing runs in your browser. Your test strings never leave your device.' },
          { title: 'Error Detection', description: 'Invalid regex patterns show a clear error message instead of crashing silently.' },
        ]} />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Developer Tools" tools={[
          { name: 'JSON Formatter', description: 'Format & validate JSON free', slug: 'json-formatter' },
          { name: 'SQL Formatter', description: 'Beautify SQL queries', slug: 'sql-formatter' },
          { name: 'JWT Decoder', description: 'Decode JWT tokens online', slug: 'jwt-decoder' },
          { name: 'UUID Generator', description: 'Generate unique UUIDs', slug: 'uuid-generator' },
          { name: 'Hash Generator', description: 'Generate MD5, SHA-256', slug: 'hash-generator' },
          { name: 'URL Encoder/Decoder', description: 'Encode & decode URLs', slug: 'url-encoder' },
        ]} />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Regex Tester" subtitle="Everything about testing regular expressions" faqs={[
          { question: 'How to test a regular expression online?', answer: 'Enter your regex in the pattern field, paste test text, and matches highlight in real-time. Free, no signup on QuickToolify.' },
          { question: 'What are regex flags?', answer: 'g: global (all matches), i: case-insensitive, m: multiline, s: dotAll, u: unicode, y: sticky. Combine them like gi for global case-insensitive.' },
          { question: 'How to match email with regex?', answer: 'Pattern: [a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,} with flag gi. Use the Email quick pattern button to load it automatically.' },
          { question: 'How to use regex replace?', answer: 'Switch to Replace mode, enter replacement string. Use $1, $2 for captured groups. Example: replace (\\w+) (\\w+) with $2 $1 swaps two words.' },
          { question: 'What is the difference between .* and .+?', answer: '.* matches zero or more characters (can be empty). .+ matches one or more (requires at least one character).' },
          { question: 'How to make regex case-insensitive?', answer: 'Add the i flag. /hello/i matches "hello", "Hello", "HELLO" and all case combinations.' },
          { question: 'What does the g flag do?', answer: 'g (global) finds all matches in the string. Without g, regex stops after the first match.' },
          { question: 'What is a capture group in regex?', answer: 'Parentheses () create capture groups. Example: (\\d{4})-(\\d{2})-(\\d{2}) captures year, month, day separately. Access them as $1, $2, $3 in replace.' },
        ]} />
        <CTABanner title="Explore 211+ Free Developer & AI Tools" subtitle="Regex tester, JSON formatter, hash generator and 200+ more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
