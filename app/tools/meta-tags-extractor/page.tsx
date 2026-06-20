import ToolLayout from '@/components/ToolLayout';
import MetaTagsExtractorClient from './meta-tags-extractorClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Meta Tags Extractor - Free Online Tool | QuickToolify',
  description: 'Extract all meta tags and meta data from any webpage.',
  keywords: 'meta tags extractor',
};

export default function MetaTagsExtractorPage() {
  return (
    <ToolLayout>
      <MetaTagsExtractorClient />
    </ToolLayout>
  );
}
