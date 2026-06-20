import ToolLayout from '@/components/ToolLayout';
import PageTitleExtractorClient from './page-title-extractorClient';

export const metadata = {
  title: 'Page Title Extractor - Free Online Tool | QuickToolify',
  description: 'Extract page titles from URLs.',
  keywords: 'page title extractor',
};

export default function PageTitleExtractorPage() {
  return (
    <ToolLayout>
      <PageTitleExtractorClient />
    </ToolLayout>
  );
}
