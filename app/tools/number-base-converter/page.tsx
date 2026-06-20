import ToolLayout from '@/components/ToolLayout';
import NumberBaseConverterClient from './number-base-converterClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Number Base Converter - Free Online Tool | QuickToolify',
  description: 'Convert between decimal, binary, octal, and hexadecimal.',
  keywords: 'number base converter',
};

export default function NumberBaseConverterPage() {
  return (
    <ToolLayout>
      <NumberBaseConverterClient />
    </ToolLayout>
  );
}
