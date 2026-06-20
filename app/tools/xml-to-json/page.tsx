import ToolLayout from '@/components/ToolLayout';
import XmlToJsonClient from './xml-to-jsonClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'XML to JSON Converter - Free Online Tool | QuickToolify',
  description: 'Convert XML data to JSON format.',
  keywords: 'xml to json',
};

export default function XmlToJsonPage() {
  return (
    <ToolLayout>
      <XmlToJsonClient />
    </ToolLayout>
  );
}
