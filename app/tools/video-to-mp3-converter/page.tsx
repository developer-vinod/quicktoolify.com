import { Metadata } from 'next';
import VideoToMP3ConverterClient from './VideoToMP3ConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 

export const metadata: Metadata = {
  title: 'Video to MP3 Converter | Extract Audio from Video',
  description: 'Convert video to MP3 audio instantly. Extract audio from MP4, WebM, MOV videos. Free online video to MP3 converter tool.',
  keywords: 'video to mp3, extract audio, audio converter, mp3 converter, video converter',
  openGraph: {
    title: 'Video to MP3 Converter',
    description: 'Extract audio from any video file instantly',
    type: 'website',
    url: 'https://quicktoolify.com/tools/video-to-mp3-converter',
  },
};

const faqs = [
  {
    question: 'What video formats are supported?',
    answer: 'MP4, WebM, MOV, AVI, MKV, and many other common video formats. The tool also supports YouTube video links and Vimeo URLs.',
  },
  {
    question: 'What is the output audio quality?',
    answer: 'You can choose from 64 kbps (low) to 320 kbps (high). Higher bitrate means better quality but larger file size. 128-192 kbps is recommended for most uses.',
  },
  {
    question: 'Is there a file size limit?',
    answer: 'The tool works with videos up to a certain size. For very large videos, consider using desktop software. Files are processed on our secure servers.',
  },
  {
    question: 'Can I convert YouTube videos?',
    answer: 'You can paste YouTube video links directly. The tool will extract the audio and convert it to MP3 format.',
  },
  {
    question: 'How long does conversion take?',
    answer: 'Conversion speed depends on video length and file size. Typically 1-5 minutes. Large files may take longer.',
  },
];

export default function VideoToMP3ConverterPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Video to MP3 Converter"
        subtitle="Extract audio from video"
        description="Extract audio from any video and convert to MP3 format. Perfect for creating music files, podcasts, and audio extraction."
      />
        <SimpleAdSlots position="top" />
      <VideoToMP3ConverterClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Support for multiple video formats</li>
          <li>✓ Adjustable audio quality (64-320 kbps)</li>
          <li>✓ YouTube and Vimeo support</li>
          <li>✓ Direct download</li>
          <li>✓ No watermarks added</li>
          <li>✓ 100% free conversion</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
