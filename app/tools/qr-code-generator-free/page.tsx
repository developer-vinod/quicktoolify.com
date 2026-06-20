import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import QRCodeGeneratorClient from './qrcodegeneratorclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'QR Code Generator - Create Free QR Codes Online',
  description: 'Free QR code generator. Create QR codes for URLs, WiFi, vCards, SMS. Download as PNG or print instantly.',
  keywords: 'QR code generator, free QR code, QR code maker, create QR code, WiFi QR code',
  openGraph: {
    title: 'QR Code Generator',
    description: 'Generate custom QR codes instantly',
    type: 'website',
    url: 'https://quicktoolify.com/tools/qr-code-generator-free',
  },
}

const faqs = [
  {
    question: 'What can I encode in a QR code?',
    answer: 'URLs, WiFi credentials, contact info (vCard), SMS messages, emails, phone numbers, and plain text.',
  },
  {
    question: 'Can I customize the QR code colors?',
    answer: 'Yes! Change foreground and background colors to match your brand.',
  },
  {
    question: 'Is there a limit on data size?',
    answer: 'QR codes can handle up to 4KB of data, which is plenty for most uses.',
  },
]

export default function QRCodeGeneratorPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="QR Code Generator"
        subtitle="Create custom QR codes free"
        description="Generate QR codes for URLs, WiFi, vCards, SMS. Download high-quality images instantly."
        category="File Tools"
        categorySlug="file-tools"
        slug="qr-code-generator-free"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <QRCodeGeneratorClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
