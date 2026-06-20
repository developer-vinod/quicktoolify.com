import ToolLayout from '@/components/ToolLayout';
import AsciiTextConverterClient from './ascii-text-converterClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'ASCII Text Converter - Free Online Tool | QuickToolify',
  description: 'Convert text to ASCII art and codes.',
  keywords: 'ascii text converter',
};

export default function AsciiTextConverterPage() {
  return (
    <ToolLayout>
      <AsciiTextConverterClient />
    </ToolLayout>
  );
}
