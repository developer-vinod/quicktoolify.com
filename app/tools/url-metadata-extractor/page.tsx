import ToolLayout from '@/components/ToolLayout';
import UrlMetadataExtractorClient from './url-metadata-extractorClient';

export const metadata = {
  title: 'URL Metadata Extractor - Free Online Tool | QuickToolify',
  description: 'Extract metadata from any URL.',
  keywords: 'url metadata extractor',
};

export default function UrlMetadataExtractorPage() {
  return (
    <ToolLayout>
      <UrlMetadataExtractorClient />
    </ToolLayout>
  );
}
