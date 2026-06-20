import ToolLayout from '@/components/ToolLayout';
import ColorSpaceConverterClient from './color-space-converterClient';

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
