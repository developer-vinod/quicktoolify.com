import ToolLayout from '@/components/ToolLayout';
import VideoAspectRatioConverterClient from './video-aspect-ratio-converterClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Video Aspect Ratio Converter - Free Online Tool | QuickToolify',
  description: 'Change video dimensions and aspect ratio.',
  keywords: 'video aspect ratio converter',
};

export default function VideoAspectRatioConverterPage() {
  return (
    <ToolLayout>
      <VideoAspectRatioConverterClient />
    </ToolLayout>
  );
}
