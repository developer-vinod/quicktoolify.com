import ToolLayout from '@/components/ToolLayout';
import TextSummarizerProClient from './text-summarizer-proClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Text Summarizer Pro - Summarize Text with Compression Ratio | QuickToolify',
  description: 'Summarize text with adjustable compression ratio. Create concise summaries from long content.',
  keywords: 'text summarizer, summarize text online, abstract generator',
};

export default function TextSummarizerProPage() {
  return (
    <ToolLayout>
      <TextSummarizerProClient />
    </ToolLayout>
  );
}
