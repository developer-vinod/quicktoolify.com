import ToolLayout from '@/components/ToolLayout';
import AudioSplitterClient from './audio-splitterClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Audio Splitter - Free Online Tool | QuickToolify',
  description: 'Split audio files into multiple parts by time.',
  keywords: 'audio splitter',
};

export default function AudioSplitterPage() {
  return (
    <ToolLayout>
      <AudioSplitterClient />
    </ToolLayout>
  );
}
