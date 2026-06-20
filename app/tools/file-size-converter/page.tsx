import ToolLayout from '@/components/ToolLayout';
import FileSizeConverterClient from './file-size-converterClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'File Size Converter - Free Online Tool | QuickToolify',
  description: 'Convert between different file size units.',
  keywords: 'file size converter',
};

export default function FileSizeConverterPage() {
  return (
    <ToolLayout>
      <FileSizeConverterClient />
    </ToolLayout>
  );
}
