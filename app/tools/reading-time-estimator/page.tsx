import ToolLayout from '@/components/ToolLayout';
import ReadingTimeEstimatorClient from './reading-time-estimatorClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Reading Time Estimator - Free Online Tool | QuickToolify',
  description: 'Calculate estimated reading time for content.',
  keywords: 'reading time estimator',
};

export default function ReadingTimeEstimatorPage() {
  return (
    <ToolLayout>
      <ReadingTimeEstimatorClient />
    </ToolLayout>
  );
}
