import ToolLayout from '@/components/ToolLayout';
import JsonPathExtractorClient from './json-path-extractorClient';

export const metadata = {
  title: 'JSON Path Extractor - Free Online Tool | QuickToolify',
  description: 'Extract values from JSON using JSONPath.',
  keywords: 'json path extractor',
};

export default function JsonPathExtractorPage() {
  return (
    <ToolLayout>
      <JsonPathExtractorClient />
    </ToolLayout>
  );
}
