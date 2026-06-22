import { Metadata } from 'next';
import GIFToVideoConverterClient from './GIFToVideoConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'GIF to Video Converter | Convert GIF to MP4',
  description: 'Convert animated GIF to MP4, WebM, or MOV video format. Reduce file size and improve compatibility. Free online GIF converter.',
  keywords: 'gif to video, gif converter, gif to mp4, animation converter, video converter',
  openGraph: {
    title: 'GIF to Video Converter',
    description: 'Convert animated GIFs to video format instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/gif-to-video-converter',
  },
};

const faqs = [
  {
    question: 'Why convert GIF to video?',
    answer: 'Video formats are 80-90% smaller than GIF files, play smoother, and have better browser compatibility. Perfect for websites and messaging apps.',
  },
  {
    question: 'What video formats are supported?',
    answer: 'MP4 (H.264) - Most compatible, WebM (VP9) - Better compression, MOV (QuickTime) - For Apple devices.',
  },
  {
    question: 'What is frame rate?',
    answer: 'Frame rate (fps) controls animation smoothness. 12-24 fps works for most animations, higher fps (60) for smooth motion. Speed depends on original GIF.',
  },
  {
    question: 'Does conversion lose animation?',
    answer: 'No, all animation frames are preserved. The tool maintains the exact animation from the GIF in video format.',
  },
  {
    question: 'How much smaller will the file be?',
    answer: 'Typically 80-90% smaller than the original GIF. Exact reduction depends on GIF complexity and chosen video format.',
  },
];

export default function GIFToVideoConverterPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="GIF to Video Converter"
        subtitle="Convert GIFs to video"
        description="Convert animated GIFs to MP4, WebM, or MOV video format. Reduce file size up to 90% while preserving animation quality."
      />
        <SimpleAdSlots position="top" />
      <GIFToVideoConverterClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Convert to multiple formats</li>
          <li>✓ Adjustable frame rate</li>
          <li>✓ 80-90% file size reduction</li>
          <li>✓ Preserve all animation frames</li>
          <li>✓ Better browser compatibility</li>
          <li>✓ High-quality output</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
