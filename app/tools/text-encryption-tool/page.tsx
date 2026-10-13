import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import TextEncryptionToolClient from './TextEncryptionToolClient';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/text-encryption-tool`;

export const metadata: Metadata = {
  title: 'Text Encryption Tool   -   Encrypt & Decrypt Text Free',
  description: 'Encrypt and decrypt text with Base64 and XOR cipher. Secure text encryption online with no signup needed. Free encryption tool.',
  keywords: 'text encryption, encrypt decrypt text, base64 encoder, xor encryption, text cipher free online',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Text Encryption Tool   -   Encrypt & Decrypt Text | QuickToolify',
    description: 'Instantly encrypt and decrypt text with multiple encryption methods. Secure, fast, easy to use.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Text%20Encryption%20Tool&category=Text+Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Text Encryption Tool   -   Encrypt & Decrypt Text',
    description: 'Encrypt and decrypt text online with Base64 and XOR cipher. Free, no signup.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: 'What is Base64 encoding?',
    answer:
      'Base64 is a text encoding method that converts binary data into text format. It is not encryption, but obfuscation. Perfect for sending data safely across text-based systems.',
  },
  {
    question: 'What is XOR encryption?',
    answer:
      'XOR (Exclusive OR) cipher is a symmetric encryption method. It uses a password key to encrypt and decrypt text. Requires the same password for both operations.',
  },
  {
    question: 'Is this encryption secure?',
    answer:
      'Base64 is not secure   â€“   just encoding. XOR cipher provides basic encryption suitable for simple obfuscation. For sensitive data, use professional encryption like AES-256.',
  },
  {
    question: 'Can I encrypt any text?',
    answer: 'Yes, you can encrypt and decrypt any text up to reasonable limits. Remember the encryption password for decryption.',
  },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Text Encryption Tool',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Encrypt and decrypt text with Base64 and XOR cipher.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
];


const _faqSchema_text_encryption_tool = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Text Encryption Tool?", acceptedAnswer: { '@type': 'Answer', text: "The Text Encryption Tool is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Text Encryption Tool free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Text Encryption Tool is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Text Encryption Tool?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Text Encryption Tool?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Text Encryption Tool on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Text Encryption Tool is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Text Encryption Tool add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Text Encryption Tool is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_text_encryption_tool = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Text Encryption Tool Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Text Encryption Tool. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/text-encryption-tool' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Text Encryption Tool requires.", url: 'https://www.quicktoolify.com/tools/text-encryption-tool' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/text-encryption-tool' }
  ],
};

const _breadcrumbSchema_text_encryption_tool = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Text Tools", item: 'https://www.quicktoolify.com/category/text-tools' },
    { '@type': 'ListItem', position: 3, name: "Text Encryption Tool", item: 'https://www.quicktoolify.com/tools/text-encryption-tool' },
  ],
};

export default function TextEncryptionToolPage() {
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
          title="Text Encryption Tool"
          subtitle="Encrypt & Decrypt Text Instantly"
          description="Encrypt and decrypt text with Base64 and XOR cipher. Secure your text with multiple encryption methods for safe transmission."
          rating={4.5}
          reviews="310+ Reviews"
          category="Text Tools"
          categorySlug="text-tools"
          slug="text-encryption-tool"
          iconBg="#fee2e2"
          iconColor="#ef4444"
        />

        <SimpleAdSlots position="top" />
        <TextEncryptionToolClient />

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

        <section className="j2p-seo-section" aria-label="About text-encryption-tool">
          <div className="j2p-seo-content">
            <h2 id="about">Text Encryption Tool â€” Free Online Tool</h2>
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
            <h2>Encrypt & Decrypt Text Securely</h2>
            <p>
              Our <strong>Text Encryption Tool</strong> lets you secure your text with multiple encryption methods.
              Choose between Base64 encoding for safe data transmission or XOR cipher for basic encryption. Perfect for
              protecting sensitive information and sharing encrypted messages.
            </p>

            <h3>Encryption methods available</h3>
            <ul>
              <li>
                <strong>Base64 Encoding:</strong> Converts text to base64 format (not encryption, just encoding)
              </li>
              <li>
                <strong>XOR Cipher:</strong> Symmetric encryption using a password key
              </li>
            </ul>

            <h3>Use cases</h3>
            <ul>
              <li>Obfuscate text for safe transmission</li>
              <li>Encode sensitive data</li>
              <li>Share encrypted messages with others (using XOR with shared password)</li>
              <li>Prepare text for APIs and systems</li>
              <li>Quick text encoding for development</li>
            </ul>

            <h3>Important notes</h3>
            <p>
              Base64 is encoding, not encryption. For serious security needs, use professional encryption standards
              like AES-256. XOR cipher provides basic protection but is not suitable for highly sensitive data.
            </p>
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
