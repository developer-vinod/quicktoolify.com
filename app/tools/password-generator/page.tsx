import { Metadata } from 'next';
import Script from 'next/script';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import PasswordGeneratorClient from './PasswordGeneratorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools'
import RelatedBlogPosts from '@/components/RelatedBlogPosts';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'
import { generateToolMetadata, generateAllSchemas } from '@/lib/seo-schemas';

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/password-generator`;

const toolProps = {
  toolName: 'Password Generator',
  description: 'Generate secure random passwords. Customize length, uppercase, numbers, and symbols.',
  toolSlug: 'password-generator',
  rating: 4.8,
  ratingCount: 18500,
  lastModified: new Date().toISOString().split('T')[0],
  howToSteps: [
    { step: 1, title: 'Set Password Length', description: 'Choose desired password length (8-128 characters)' },
    { step: 2, title: 'Select Character Types', description: 'Toggle uppercase, lowercase, numbers, and symbols' },
    { step: 3, title: 'Generate & Copy', description: 'Click Generate to create a random secure password' },
  ],
  faqs: [
    { question: 'How does the password generator work?', answer: 'It uses the browser\'s cryptographically secure crypto.getRandomValues() API to generate truly random passwords. You choose length and character types.' },
    { question: 'How long should my password be?', answer: 'For most accounts, 16+ characters is recommended. For high-security accounts (banking, email), use 20+ characters with all character types.' },
    { question: 'Is it safe to generate passwords online?', answer: 'Yes. Our tool uses your browser\'s built-in cryptographic random number generator. Passwords are generated locally and never sent to any server.' },
    { question: 'What is the "Exclude Ambiguous" option?', answer: 'This removes characters that look similar (0/O, l/1, I) making passwords easier to read and type manually.' },
    { question: 'Can I generate multiple passwords at once?', answer: 'Yes! Select up to 50 passwords at once and copy them all with one click.' },
    { question: 'What makes a strong password?', answer: 'Length (16+), mix of uppercase, lowercase, numbers, and symbols. Avoid dictionary words and personal information.' },
    { question: 'Do you store generated passwords?', answer: 'Never. Everything happens in your browser. No passwords are ever sent to or stored on our servers.' },
    { question: 'Is this free?', answer: 'Yes, 100% free forever. No signup, no limits.' },
  ],
};

const schemas = generateAllSchemas(toolProps);

export const metadata: Metadata = {
  ...generateToolMetadata(toolProps),
  title: 'Strong Password Generator - Free Secure Passwords | QuickToolify',
  alternates: { canonical: TOOL_URL },
  openGraph: { title: 'Strong Password Generator Free | QuickToolify', description: 'Generate strong random passwords up to 128 chars. Bulk generation. 100% secure, free.', url: TOOL_URL, siteName: 'QuickToolify', type: 'website', images: [{ url: `https://www.quicktoolify.com/api/og?title=Set%20Password%20Length&category=Random+Tools&color=%23a855f7&emoji=%F0%9F%8E%B2`, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Password Generator Free | QuickToolify', description: 'Generate strong secure passwords instantly. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'How does the password generator work?', answer: 'It uses the browser\'s cryptographically secure crypto.getRandomValues() API to generate truly random passwords. You choose length and character types.' },
  { question: 'How long should my password be?', answer: 'For most accounts, 16+ characters is recommended. For high-security accounts (banking, email), use 20+ characters with all character types.' },
  { question: 'Is it safe to generate passwords online?', answer: 'Yes. Our tool uses your browser\'s built-in cryptographic random number generator. Passwords are generated locally and never sent to any server.' },
  { question: 'What is the "Exclude Ambiguous" option?', answer: 'This removes characters that look similar (0/O, l/1, I) making passwords easier to read and type manually.' },
  { question: 'Can I generate multiple passwords at once?', answer: 'Yes! Select up to 50 passwords at once and copy them all with one click.' },
  { question: 'What makes a strong password?', answer: 'Length (16+), mix of uppercase, lowercase, numbers, and symbols. Avoid dictionary words and personal information.' },
  { question: 'Do you store generated passwords?', answer: 'Never. Everything happens in your browser. No passwords are ever sent to or stored on our servers.' },
  { question: 'Is this free?', answer: 'Yes, 100% free forever. No signup, no limits.' },
];

const relatedTools = [
  { name: 'UUID Generator', slug: 'uuid-generator', description: 'Generate unique UUIDs instantly.', icon: 'ðŸ†”', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Hash Generator', slug: 'hash-generator', description: 'Generate MD5, SHA-256 hashes.', icon: '#', iconBg: '#fee2e2', iconColor: '#ef4444' },
  { name: 'Random Number Generator', slug: 'random-number-generator', description: 'Generate random numbers in range.', icon: 'ðŸŽ²', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Base64 Encoder/Decoder', slug: 'base64-encoder', description: 'Encode and decode Base64 strings.', icon: 'ðŸ”', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'JWT Decoder', slug: 'jwt-decoder', description: 'Decode JWT tokens securely.', icon: 'ðŸ”‘', iconBg: '#ede9fe', iconColor: '#7c3aed' },
  { name: 'Word Counter', slug: 'word-counter', description: 'Count words and characters.', icon: 'ðŸ”¢', iconBg: '#dbeafe', iconColor: '#3b82f6' },
];


const _appSchema_password_generator = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Set Password Length',
  url: 'https://www.quicktoolify.com/tools/password-generator',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '184',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_password_generator = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Set Password Length?", acceptedAnswer: { '@type': 'Answer', text: "The Set Password Length is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Set Password Length free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Set Password Length is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Set Password Length?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Set Password Length?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Set Password Length on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Set Password Length is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Set Password Length add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Set Password Length is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_password_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Set Password Length Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Set Password Length. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/password-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Set Password Length requires.", url: 'https://www.quicktoolify.com/tools/password-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/password-generator' }
  ],
};

const _breadcrumbSchema_password_generator = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Random Tools", item: 'https://www.quicktoolify.com/category/random-tools' },
    { '@type': 'ListItem', position: 3, name: "Set Password Length", item: 'https://www.quicktoolify.com/tools/password-generator' },
  ],
};

export default function PasswordGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <Script
        id="software-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.software) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }}
      />
      <Script
        id="howto-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
      />
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.organization) }}
      />
      <ToolLayout activeCategorySlug="random-tools">
        <ToolHeader slug="password-generator" category="Random Tools" categorySlug="random-tools" iconBg="#d1fae5" iconColor="#10b981" title="Strong Password Generator" subtitle="Generate Secure Random Passwords Free   â€“   Up to 128 Characters" description="Generate cryptographically secure random passwords. Custom length 4-128 chars. Include uppercase, lowercase, numbers, symbols. Generate up to 50 passwords at once." rating={4.9} reviews="18.4K+ Reviews" />
        <SimpleAdSlots position="top" />
        <PasswordGeneratorClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Cryptographically</span><span className="j2p-stat-lbl">Secure</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Custom</span><span className="j2p-stat-lbl">Length</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Special</span><span className="j2p-stat-lbl">Chars</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About password-generator">
          <div className="j2p-seo-content">
            <h2 id="about">Password Generator â€” Generate Strong Secure Passwords Free Online</h2>
            <p>Generate cryptographically secure random passwords with custom length and character sets. No passwords stored â€” 100% private.</p>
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

                <HowItWorks steps={[{ number: '1', title: 'Set Length', description: 'Use the slider to choose password length from 4 to 128 characters.' }, { number: '2', title: 'Choose Characters', description: 'Select uppercase, lowercase, numbers, and symbols to include.' }, { number: '3', title: 'Generate & Copy', description: 'Click Generate and copy your strong password instantly.' }]} />
        <WhyChoose title="Why Use QuickToolify Password Generator?" features={[{ title: 'Crypto-Secure', description: "Uses browser's crypto.getRandomValues()   â€“   truly unpredictable passwords." }, { title: 'Up to 128 Chars', description: 'Generate passwords from 4 to 128 characters long.' }, { title: 'Bulk Generate', description: 'Generate up to 50 passwords simultaneously.' }, { title: 'Strength Meter', description: 'Visual indicator shows how strong your generated password is.' }, { title: 'Never Stored', description: 'Passwords never leave your browser. Zero server involvement.' }, { title: 'Free Forever', description: 'No signup, no account, unlimited generations.' }]} />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />
        <RelatedBlogPosts toolSlug="password-generator" toolCategory="security-tools" />


        <CTABanner />
      </ToolLayout>
    </>
  );
}
