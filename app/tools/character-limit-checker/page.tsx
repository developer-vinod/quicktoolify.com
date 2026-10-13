import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import CharacterLimitCheckerClient from './CharacterLimitCheckerClient';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/character-limit-checker`;

export const metadata: Metadata = {
  title: 'Character Limit Checker   -   Validate Text Length Limits... | QuickToolify',
  description: 'Check character count for Twitter, LinkedIn, email, and more. Validate text against character limits with instant feedback. Free character counter.',
  keywords: 'character counter, character limit checker, text length validator, word counter, character count free online',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Character Limit Checker   -   Validate Text Length | QuickToolify',
    description: 'Instantly check character count and validate against popular platform limits. Free, no signup needed.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Character%20Limit%20Checker&category=Text+Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Character Limit Checker   -   Validate Text Length',
    description: 'Check character count and validate against platform limits like Twitter, LinkedIn, Instagram.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: 'What is character limit validation?',
    answer:
      'Character limit validation ensures your text fits within the maximum character requirements of different platforms and systems.',
  },
  {
    question: 'What are common character limits?',
    answer:
      'Twitter: 280 chars, Instagram: 2200 chars, LinkedIn: 3000 chars, Email subject: 78 chars, Meta description: 160 chars.',
  },
  {
    question: 'Does this count spaces?',
    answer:
      'Yes, this tool counts all characters including spaces. You can also view character count without spaces.',
  },
  {
    question: 'Can I set custom limits?',
    answer: 'Yes, select "Custom..." from the limit dropdown to set your own character limit.',
  },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Character Limit Checker',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Check character count and validate text against platform limits.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
];


const _faqSchema_character_limit_checker = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Character Limit Checker?", acceptedAnswer: { '@type': 'Answer', text: "The Character Limit Checker is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Character Limit Checker free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Character Limit Checker is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Character Limit Checker?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Character Limit Checker?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Character Limit Checker on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Character Limit Checker is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Character Limit Checker add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Character Limit Checker is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_character_limit_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Character Limit Checker Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Character Limit Checker. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/character-limit-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Character Limit Checker requires.", url: 'https://www.quicktoolify.com/tools/character-limit-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/character-limit-checker' }
  ],
};

const _breadcrumbSchema_character_limit_checker = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Text Tools", item: 'https://www.quicktoolify.com/category/text-tools' },
    { '@type': 'ListItem', position: 3, name: "Character Limit Checker", item: 'https://www.quicktoolify.com/tools/character-limit-checker' },
  ],
};

export default function CharacterLimitCheckerPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader
          title="Character Limit Checker"
          subtitle="Validate Text Length & Character Counts"
          description="Check character count and validate against platform limits for Twitter, LinkedIn, Instagram, email, and more."
          rating={4.6}
          reviews="550+ Reviews"
          category="Text Tools"
          categorySlug="text-tools"
          slug="character-limit-checker"
          iconBg="#e0e7ff"
          iconColor="#4f46e5"
        />

        <SimpleAdSlots position="top" />
        <CharacterLimitCheckerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About character-limit-checker">
          <div className="j2p-seo-content">
            <h2 id="about">Character Limit Checker â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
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

                <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Validate Text Against Character Limits</h2>
            <p>
              Our <strong>Character Limit Checker</strong> helps you stay within character limits for different platforms
              and systems. Whether posting on social media, writing email subjects, or crafting meta descriptions, check
              your text length instantly and adjust as needed.
            </p>

            <h3>Built-in platform limits</h3>
            <ul>
              <li>Twitter: 280 characters</li>
              <li>Instagram Caption: 2,200 characters</li>
              <li>LinkedIn: 3,000 characters</li>
              <li>Facebook: 63,206 characters</li>
              <li>Email Subject: 78 characters</li>
              <li>Meta Description: 160 characters</li>
              <li>SEO Title: 60 characters</li>
              <li>SMS: 160 characters</li>
            </ul>

            <h3>Comprehensive text analytics</h3>
            <ul>
              <li>Total character count (with and without spaces)</li>
              <li>Word count and average word length</li>
              <li>Sentence count and average sentence length</li>
              <li>Paragraph and line count</li>
              <li>Digit and special character detection</li>
            </ul>
          </div>
        </section>

        <FAQ faqs={faqs} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
