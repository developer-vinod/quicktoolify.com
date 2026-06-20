import ToolLayout from '@/components/ToolLayout';
import ImageInfoExtractorClient from './image-info-extractorClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Image Info Extractor - Free Online Tool | QuickToolify',
  description: 'Extract EXIF and image metadata.',
  keywords: 'image info extractor',
};

export default function ImageInfoExtractorPage() {
  return (
    <ToolLayout>
      <ImageInfoExtractorClient />
    </ToolLayout>
  );
}
