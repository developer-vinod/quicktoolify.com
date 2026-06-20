import ToolLayout from '@/components/ToolLayout';
import MarkdownToHtmlClient from './markdown-to-htmlClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Markdown to HTML - Free Online Tool | QuickToolify',
  description: 'Convert markdown to HTML code instantly. Perfect for documentation.',
  keywords: 'markdown to html',
};

export default function MarkdownToHtmlPage() {
  return (
    <ToolLayout>
      <MarkdownToHtmlClient />
    </ToolLayout>
  );
}
