import { Metadata } from 'next';
import VideoTrimClient from './VideoTrimClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Video Trim Tool | Cut & Trim Videos Online Free',
  description: 'Trim and cut videos online for free. Precise video trimming with start and end time controls. Fast and easy video trimmer tool.',
  keywords: 'video trim, cut video, trim video online, video editor, video trimmer',
  openGraph: {
    title: 'Video Trim Tool',
    description: 'Trim and cut your videos instantly with precise controls',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/video-trim',
  },
};

const faqs = [
  {
    question: 'How do I trim a video?',
    answer: 'Upload your video, set the start and end times in seconds, and click Trim Video. The tool will create a trimmed version.',
  },
  {
    question: 'Can I trim videos with precision?',
    answer: 'Yes, you can set start and end times with 0.1 second precision for exact trimming.',
  },
  {
    question: 'What video formats are supported?',
    answer: 'Most common video formats are supported including MP4, WebM, MOV, AVI, and MKV.',
  },
  {
    question: 'Does trimming affect video quality?',
    answer: 'No, trimming only cuts the video at specified points. The quality remains the same.',
  },
  {
    question: 'What is the maximum video duration?',
    answer: 'You can trim videos of any length, limited only by your file size and browser capabilities.',
  },
];

export default function VideoTrimPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Video Trim Tool"
        subtitle="Cut and trim your videos precisely"
        description="Trim videos online with precise start and end time controls. Perfect for editing clips, removing unwanted sections, and creating highlights."
        category="Video Tools"
        categorySlug="video-tools"
      />
        <SimpleAdSlots position="top" />
      <VideoTrimClient />
      <FAQ faqList={faqs} />
    </ToolLayout>
  );
}
