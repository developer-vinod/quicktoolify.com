import type { Metadata } from 'next';
import FAQ from '@/components/FAQ';
import GlobalAds from '@/components/GlobalAds';
import HowItWorks from '@/components/HowItWorks';
import RelatedTools from '@/components/RelatedTools';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import ToolHeader from '@/components/ToolHeader';
import ToolLayout from '@/components/ToolLayout';
import M4aToMp3Client from './M4aToMp3Client';
import styles from './M4aToMp3.module.css';

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/m4a-to-mp3-converter`;

export const metadata: Metadata = {
  title: 'M4A to MP3 Converter Free Online | QuickToolify',
  description: 'Convert M4A audio to MP3 in your browser for free. Choose 128, 192 or 320 kbps. No signup and your audio file is never uploaded.',
  keywords: ['m4a to mp3 converter', 'convert m4a to mp3 online', 'iphone m4a to mp3', 'm4a audio converter'],
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'M4A to MP3 Converter Free Online | QuickToolify',
    description: 'Convert M4A audio files to MP3 locally in your browser. Free, private and no signup required.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  { question: 'How do I convert M4A to MP3?', answer: 'Choose an M4A file, select an MP3 bitrate, and press Convert. When conversion finishes, download the MP3 file.' },
  { question: 'Does this M4A converter upload my audio?', answer: 'No. The conversion runs in your browser on your device. The audio file is not sent to QuickToolify.' },
  { question: 'Which MP3 bitrate should I choose?', answer: '192 kbps is a good balance for most listening. Choose 128 kbps for a smaller file or 320 kbps when you prefer a higher MP3 bitrate.' },
  { question: 'Can I convert a large M4A file?', answer: 'Files up to 50 MB are supported. Audio conversion uses browser memory, so smaller files may work better on phones and older devices.' },
  { question: 'Is M4A to MP3 conversion free?', answer: 'Yes. The tool is free to use and does not require an account. The first conversion downloads the browser conversion engine.' },
];

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'M4A to MP3 Converter',
  description: 'Convert an M4A audio file to MP3 in your browser with selectable bitrate.',
  url: TOOL_URL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

export default function M4aToMp3ConverterPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ToolLayout activeCategorySlug="audio-tools">
        <ToolHeader
          title="M4A to MP3 Converter"
          subtitle="Convert M4A audio to MP3 in your browser — free and private"
          description="Choose an M4A file, select MP3 quality, and download the converted audio. Your file stays on your device."
          category="Audio Tools"
          categorySlug="audio-tools"
          slug="m4a-to-mp3-converter"
          iconBg="#fce7f3"
          iconColor="#db2777"
        />
        <SimpleAdSlots position="top" />
        <M4aToMp3Client />
        <section className={`j2p-seo-section ${styles.about}`} aria-labelledby="m4a-about-heading">
          <div className="j2p-seo-content">
            <h2 id="m4a-about-heading">Convert M4A audio to MP3</h2>
            <p>M4A is commonly used for audio recordings and music on Apple devices. Convert an M4A file to MP3 when you need a format that works with more players, apps, and devices. Choose 128, 192, or 320 kbps, then download the result.</p>
            <h3>Private, browser-based conversion</h3>
            <p>The conversion engine runs in your browser after you start the tool. Your audio file stays on your device; only the converter files are downloaded from the CDN when needed.</p>
          </div>
        </section>
        <SimpleAdSlots position="middle" />
        <HowItWorks
          title="How to convert M4A to MP3"
          subtitle="Three steps, with conversion on your device"
          steps={[
            { number: '1', title: 'Choose an M4A file', description: 'Select an M4A audio file up to 50 MB from your device.' },
            { number: '2', title: 'Choose MP3 quality', description: 'Pick 128, 192, or 320 kbps for the output file.' },
            { number: '3', title: 'Convert and download', description: 'Start conversion, then save the finished MP3 file.' },
          ]}
        />
        <FAQ title="M4A to MP3 Converter FAQ" faqs={faqs} />
        <RelatedTools
          title="Related Audio Tools"
          tools={[
            { name: 'Audio Converter', description: 'Convert between common audio formats.', slug: 'audio-converter' },
            { name: 'Audio Batch Converter', description: 'Convert multiple audio files in one batch.', slug: 'audio-batch-converter' },
            { name: 'Audio Trimmer', description: 'Trim an audio clip to the part you need.', slug: 'audio-trimmer' },
          ]}
        />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  );
}
