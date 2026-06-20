import ToolLayout from '@/components/ToolLayout';
import ColorShadesGeneratorClient from './color-shades-generatorClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Color Shades Generator - Free Online Tool | QuickToolify',
  description: 'Generate color shades, tints, and variations from a base color.',
  keywords: 'color shades generator',
};

export default function ColorShadesGeneratorPage() {
  return (
    <ToolLayout>
      <ColorShadesGeneratorClient />
    </ToolLayout>
  );
}
