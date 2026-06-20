import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import QRCodeGeneratorClient from "@/components/QRCodeGeneratorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "QR Code Generator - Create QR Codes",
  description: "Generate QR codes for URLs, text, and contact information. Download as PNG or SVG. Customizable size and error correction.",
  keywords: "QR code generator, create QR code, QR code maker, generate QR",
  openGraph: {
    title: "QR Code Generator - Create QR Codes",
    description: "Instantly generate customizable QR codes for URLs and text.",
    type: "website",
  },
};

export default function QRCodeGenerator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="QR Code Generator" 
        subtitle="Generate QR codes"
        description="Generate QR codes for URLs, text, and contact information"
        category="File Tools"
        categorySlug="file-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="qr-code-generator"
      />
        <SimpleAdSlots position="top" />
      
      <QRCodeGeneratorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Generate QR codes instantly</li>
          <li>✓ Customizable size (50-500px)</li>
          <li>✓ Multiple error correction levels</li>
          <li>✓ Download as PNG or SVG</li>
          <li>✓ Works for URLs and text</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What can I encode in a QR code?</h3>
          <p>You can encode URLs, plain text, contact information, WiFi credentials, calendar events, and more. Most smartphones can scan and interpret QR codes.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What's the difference between error correction levels?</h3>
          <p>Higher error correction (L, M, Q, H) allows the QR code to be read even if partly damaged or obscured. H (High) is most robust.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I customize the appearance of the QR code?</h3>
          <p>This tool generates standard QR codes. You can adjust size and error correction level. For advanced customization, use graphic design software.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What's the maximum length of data I can encode?</h3>
          <p>QR codes can store up to 4296 characters. Larger QR codes support more data. Higher error correction reduces storage capacity slightly.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Which format should I use - PNG or SVG?</h3>
          <p>PNG is raster (better for web). SVG is vector (scalable without quality loss). Use SVG if you need to resize without pixelation.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I track scans of my QR code?</h3>
          <p>This tool generates static QR codes. Use URL shorteners with analytics (like bit.ly) to track QR code scans.</p>
        </div>
      </div>
    </div>
  );
}
