import ToolLayout from '@/components/ToolLayout';
import LinkExtractorClient from './link-extractorClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Link Extractor - Free Online Tool | QuickToolify',
  description: 'Extract all links from text or HTML.',
  keywords: 'link extractor',
};

export default function LinkExtractorPage() {
  return (
    <ToolLayout>
      <LinkExtractorClient />
    </ToolLayout>
  );
}
