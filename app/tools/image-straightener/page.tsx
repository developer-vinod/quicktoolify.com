import ToolLayout from '@/components/ToolLayout';
import ImageStraightenerClient from './image-straightenerClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Image Straightener - Straighten Tilted Photos Online Free | QuickToolify',
  description: 'Straighten tilted or skewed photos automatically. Fix perspective and rotation instantly without quality loss.',
  keywords: 'straighten image, fix tilted photo, image rotation tool',
};

export default function ImageStraightenerPage() {
  return (
    <ToolLayout>
      <ImageStraightenerClient />
    </ToolLayout>
  );
}
