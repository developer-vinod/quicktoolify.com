import ToolLayout from '@/components/ToolLayout';
import QrCodeReaderClient from './qr-code-readerClient';

export const metadata = {
  title: 'QR Code Reader - Free Online Tool | QuickToolify',
  description: 'Scan and decode QR codes from images.',
  keywords: 'qr code reader',
};

export default function QrCodeReaderPage() {
  return (
    <ToolLayout>
      <QrCodeReaderClient />
    </ToolLayout>
  );
}
