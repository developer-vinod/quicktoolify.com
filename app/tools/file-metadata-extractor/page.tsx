import ToolLayout from '@/components/ToolLayout';
import FileMetadataExtractorClient from './file-metadata-extractorClient';

export const metadata = {
  title: 'File Metadata Extractor - Free Online Tool | QuickToolify',
  description: 'Extract metadata from uploaded files.',
  keywords: 'file metadata extractor',
};

export default function FileMetadataExtractorPage() {
  return (
    <ToolLayout>
      <FileMetadataExtractorClient />
    </ToolLayout>
  );
}
