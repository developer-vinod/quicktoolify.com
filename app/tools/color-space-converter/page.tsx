import ToolLayout from '@/components/ToolLayout';
import ColorSpaceConverterClient from './color-space-converterClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Color Space Converter - Free Online Tool | QuickToolify',
  description: 'Convert colors between RGB, HSL, HSV, CMYK.',
  keywords: 'color space converter',
};

export default function ColorSpaceConverterPage() {
  return (
    <ToolLayout>
      <ColorSpaceConverterClient />
    </ToolLayout>
  );
}
