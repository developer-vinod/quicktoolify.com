import ToolLayout from '@/components/ToolLayout';
import TextAnalyticsToolClient from './text-analytics-toolClient';

export const metadata = {
  title: 'Text Analytics Tool - Free Online Tool | QuickToolify',
  description: 'Analyze text for word frequency and statistics.',
  keywords: 'text analytics tool',
};

export default function TextAnalyticsToolPage() {
  return (
    <ToolLayout>
      <TextAnalyticsToolClient />
    </ToolLayout>
  );
}
