import ToolLayout from '@/components/ToolLayout';
import BlurImageClient from './blur-imageClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Blur Image - Blur or Pixelate Images Online Free | QuickToolify',
  description: 'Blur or pixelate images for privacy. Adjust blur intensity instantly. Perfect for hiding sensitive information.',
  keywords: 'blur image online, pixelate image, image blur tool, hide sensitive info',
};

export default function BlurImagePage() {
  return (
    <ToolLayout>
      <BlurImageClient />
    </ToolLayout>
  );
}
