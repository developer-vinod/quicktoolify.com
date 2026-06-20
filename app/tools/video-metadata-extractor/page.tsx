import ToolLayout from '@/components/ToolLayout';
import VideoMetadataExtractorClient from './video-metadata-extractorClient';

export const metadata = {
  title: 'Video Metadata Extractor - Free Online Tool | QuickToolify',
  description: 'Extract video properties, duration, codec info.',
  keywords: 'video metadata extractor',
};

export default function VideoMetadataExtractorPage() {
  return (
    <ToolLayout>
      <VideoMetadataExtractorClient />
    </ToolLayout>
  );
}
