import ToolLayout from '@/components/ToolLayout';
import XmlToJsonClient from './xml-to-jsonClient';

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
