import { Metadata } from 'next';
import MP4ConverterClient from './MP4ConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'MP4 Converter | Convert Video Formats Online',
  description: 'Convert between MP4, WebM, MOV, AVI, MKV, and FLV formats. Fast video format conversion online. Free MP4 converter tool.',
  keywords: 'mp4 converter, video format converter, convert video, format conversion',
  openGraph: {
    title: 'MP4 Converter',
    description: 'Convert videos between multiple formats instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/mp4-converter',
  },
};

const faqs = [
  {
    question: 'What formats can I convert?',
    answer: 'You can convert between MP4, WebM, MOV, AVI, MKV, and FLV. All combinations are supported.',
  },
  {
    question: 'Does conversion affect video quality?',
    answer: 'Conversion maintains video quality as much as possible. Some formats may compress slightly depending on codec used.',
  },
  {
    question: 'What about audio tracks?',
    answer: 'Audio tracks are preserved during conversion. If the source has multiple audio tracks, they are maintained in the output.',
  },
  {
    question: 'How long does conversion take?',
    answer: 'Time depends on video length and file size. Usually 2-10 minutes. Larger files take proportionally longer.',
  },
  {
    question: 'Can I convert subtitles?',
    answer: 'Yes, if the video contains embedded subtitles, they are preserved during format conversion.',
  },
];

export default function MP4ConverterPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="MP4 Converter"
        subtitle="Video format conversion"
        description="Convert video between multiple formats including MP4, WebM, MOV, AVI, MKV, and FLV. Instant format conversion online."
      />
        <SimpleAdSlots position="top" />
      <MP4ConverterClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Support for 6+ video formats</li>
          <li>✓ High-quality conversion</li>
          <li>✓ Preserves audio and subtitles</li>
          <li>✓ Batch processing capable</li>
          <li>✓ Fast conversion</li>
          <li>✓ No quality loss</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
