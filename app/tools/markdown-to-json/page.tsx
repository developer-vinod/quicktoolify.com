import ToolLayout from '@/components/ToolLayout';
import MarkdownToJsonClient from './markdown-to-jsonClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Markdown to JSON - Free Online Tool | QuickToolify',
  description: 'Convert markdown content to JSON format.',
  keywords: 'markdown to json',
};

export default function MarkdownToJsonPage() {
  return (
    <ToolLayout>
      <MarkdownToJsonClient />
    </ToolLayout>
  );
}
