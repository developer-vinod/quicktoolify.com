import { Metadata } from 'next';
import VideoDurationReducerClient from './VideoDurationReducerClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Video Duration Reducer | Compress Video Length',
  description: 'Reduce video duration and compress video length. Trim, speed up, or skip frames. Free online video compression tool.',
  keywords: 'video duration reducer, compress video, reduce video length, video trimmer, video compressor',
  openGraph: {
    title: 'Video Duration Reducer',
    description: 'Reduce video length and compress videos instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/video-duration-reducer',
  },
};

const faqs = [
  {
    question: 'How does duration reduction work?',
    answer: 'The tool can trim unnecessary parts, speed up playback, or skip frames to reduce total video length while maintaining quality.',
  },
  {
    question: 'Does speeding up affect audio?',
    answer: 'When using speed-up method, audio pitch is maintained so it sounds natural. Audio speed increases proportionally with video speed.',
  },
  {
    question: 'What reduction percentages are available?',
    answer: 'You can reduce video length by 10% to 90%. Simply set your desired reduction percentage and the tool calculates the new duration.',
  },
  {
    question: 'Can I reduce video while maintaining quality?',
    answer: 'Yes, trimming method preserves quality by removing unnecessary parts. Speed-up method has minimal quality impact.',
  },
  {
    question: 'What about file size?',
    answer: 'Reducing duration usually results in smaller file size, which is helpful for storage and sharing.',
  },
];

export default function VideoDurationReducerPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Video Duration Reducer"
        subtitle="Reduce video length quickly"
        description="Reduce video length and compress video duration. Trim, speed up, or skip frames. Perfect for creating highlights and shorts."
      />
        <SimpleAdSlots position="top" />
      <VideoDurationReducerClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Adjustable reduction percentage</li>
          <li>✓ Multiple compression methods</li>
          <li>✓ Maintains video quality</li>
          <li>✓ Real-time duration preview</li>
          <li>✓ Trim or speed-up options</li>
          <li>✓ Smaller file size output</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
