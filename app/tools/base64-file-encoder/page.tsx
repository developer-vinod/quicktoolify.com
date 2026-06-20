import ToolLayout from '@/components/ToolLayout';
import Base64FileEncoderClient from './base64-file-encoderClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Base64 File Encoder - Free Online Tool | QuickToolify',
  description: 'Encode files to base64 or decode base64 data.',
  keywords: 'base64 file encoder',
};

export default function Base64FileEncoderPage() {
  return (
    <ToolLayout>
      <Base64FileEncoderClient />
    </ToolLayout>
  );
}
