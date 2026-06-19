import ToolLayout from '@/components/ToolLayout';
import ColorPaletteExtractorClient from './color-palette-extractorClient';

export const metadata = {
  title: 'Color Palette Extractor - Free Online Tool | QuickToolify',
  description: 'Extract dominant color palette from images.',
  keywords: 'color palette extractor',
};

export default function ColorPaletteExtractorPage() {
  return (
    <ToolLayout>
      <ColorPaletteExtractorClient />
    </ToolLayout>
  );
}
