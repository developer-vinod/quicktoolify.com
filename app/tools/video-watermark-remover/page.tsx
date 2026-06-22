import { Metadata } from 'next';
import VideoWatermarkRemoverClient from './VideoWatermarkRemoverClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Video Watermark Remover | Remove Logos & Text',
  description: 'Remove watermarks, logos, and text overlays from videos. AI-powered watermark removal tool. Create clean video files instantly.',
  keywords: 'watermark remover, remove watermark, video watermark, logo remover, text remover',
  openGraph: {
    title: 'Video Watermark Remover',
    description: 'Remove watermarks and logos from videos instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/video-watermark-remover',
  },
};

const faqs = [
  {
    question: 'How does watermark removal work?',
    answer: 'Using advanced inpainting technology, the tool detects and removes watermarks, filling the gaps with intelligently reconstructed content.',
  },
  {
    question: 'What types of watermarks can be removed?',
    answer: 'Static logos, text overlays, channel branding, and corner watermarks. Moving watermarks are also supported in most cases.',
  },
  {
    question: 'Does removal affect video quality?',
    answer: 'Quality is preserved as much as possible. The inpainting process maintains frame consistency and natural appearance.',
  },
  {
    question: 'Can I remove multiple watermarks?',
    answer: 'Yes, the tool can detect and remove multiple watermarks from the same video.',
  },
  {
    question: 'Is this tool legal to use?',
    answer: 'Watermark removal for personal or fair use is generally legal. Always respect copyright and licensing terms when removing watermarks.',
  },
];

export default function VideoWatermarkRemoverPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Video Watermark Remover"
        subtitle="Remove watermarks from videos"
        description="Remove watermarks, logos, and text overlays from videos. AI-powered removal with inpainting technology. Create watermark-free videos."
      />
        <SimpleAdSlots position="top" />
      <VideoWatermarkRemoverClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Detect and remove watermarks automatically</li>
          <li>✓ Static and moving watermark support</li>
          <li>✓ Multiple watermark removal</li>
          <li>✓ AI-powered inpainting</li>
          <li>✓ Quality preservation</li>
          <li>✓ Works with most video types</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
