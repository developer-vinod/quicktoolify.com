import ToolLayout from '@/components/ToolLayout';
import PdfMetadataEditorClient from './pdf-metadata-editorClient';

export const metadata = {
  title: 'PDF Metadata Editor - Free Online Tool | QuickToolify',
  description: 'View and edit PDF document properties.',
  keywords: 'pdf metadata editor',
};

export default function PdfMetadataEditorPage() {
  return (
    <ToolLayout>
      <PdfMetadataEditorClient />
    </ToolLayout>
  );
}
