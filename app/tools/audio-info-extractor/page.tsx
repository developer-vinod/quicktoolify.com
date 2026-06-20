import ToolLayout from '@/components/ToolLayout';
import AudioInfoExtractorClient from './audio-info-extractorClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Audio Info Extractor - Free Online Tool | QuickToolify',
  description: 'Extract audio file properties and metadata.',
  keywords: 'audio info extractor',
};

export default function AudioInfoExtractorPage() {
  return (
    <ToolLayout>
      <AudioInfoExtractorClient />
    </ToolLayout>
  );
}
