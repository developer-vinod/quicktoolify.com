import ToolLayout from '@/components/ToolLayout';
import BarcodeReaderClient from './barcode-readerClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Barcode Reader - Free Online Tool | QuickToolify',
  description: 'Scan and decode various barcode formats.',
  keywords: 'barcode reader',
};

export default function BarcodeReaderPage() {
  return (
    <ToolLayout>
      <BarcodeReaderClient />
    </ToolLayout>
  );
}
