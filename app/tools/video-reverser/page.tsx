import { Metadata } from 'next';
import VideoReverserClient from './VideoReverserClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Video Reverser | Reverse Video Online Free',
  description: 'Reverse your video online for free. Play videos backwards with optional audio reversal. Easy video reverser tool with fast processing.',
  keywords: 'reverse video, video reverser, play video backwards, video editor',
  openGraph: {
    title: 'Video Reverser',
    description: 'Reverse your videos instantly with optional audio reversal',
    type: 'website',
    url: 'https://quicktoolify.com/tools/video-reverser',
  },
};

const faqs = [
  {
    question: 'How does the video reverser work?',
    answer: 'Upload your video, choose if you want to reverse audio as well, and the tool will create a reversed version of your video.',
  },
  {
    question: 'What video formats are supported?',
    answer: 'Most common video formats are supported including MP4, WebM, MOV, AVI, and MKV.',
  },
  {
    question: 'Can I reverse only the audio?',
    answer: 'This tool reverses the video. You can choose to reverse the audio as well by checking the option.',
  },
  {
    question: 'What is the file size limit?',
    answer: 'The file size limit depends on your browser and connection. Typically up to 1GB files are supported.',
  },
  {
    question: 'How long does the process take?',
    answer: 'Processing time depends on video length and file size. Shorter videos process faster.',
  },
];

export default function VideoReverserPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Video Reverser"
        subtitle="Play your videos backwards"
        description="Reverse videos online for free. Play videos backwards with optional audio reversal. Perfect for creative content, tutorials, and special effects."
        category="Video Tools"
        categorySlug="video-tools"
      />
        <SimpleAdSlots position="top" />
      <VideoReverserClient />
      <FAQ faqList={faqs} />
    </ToolLayout>
  );
}
