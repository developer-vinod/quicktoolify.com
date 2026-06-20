import ToolLayout from '@/components/ToolLayout';
import HtmlMinifierClient from './html-minifierClient';

export const metadata = {
  title: 'HTML Minifier - Free Online Tool | QuickToolify',
  description: 'Minify HTML code to reduce file size and improve performance.',
  keywords: 'html minifier',
};

export default function HtmlMinifierPage() {
  return (
    <ToolLayout>
      <HtmlMinifierClient />
    </ToolLayout>
  );
}
