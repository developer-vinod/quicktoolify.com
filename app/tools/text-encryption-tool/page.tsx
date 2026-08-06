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
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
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
      'Base64 is not secure   –   just encoding. XOR cipher provides basic encryption suitable for simple obfuscation. For sensitive data, use professional encryption like AES-256.',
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
