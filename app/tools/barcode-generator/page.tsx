import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import BarcodeGeneratorClient from "@/components/BarcodeGeneratorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Barcode Generator - Generate Barcodes",
  description: "Generate barcodes for products and inventory. Supports Code128, EAN, UPC, and Code39 formats. Download as PNG or SVG.",
  keywords: "barcode generator, generate barcode, barcode maker, EAN UPC Code128",
  openGraph: {
    title: "Barcode Generator - Generate Barcodes",
    description: "Create professional barcodes for retail and inventory management.",
    type: "website",
  },
};

export default function BarcodeGenerator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Barcode Generator" 
        subtitle="Generate barcodes"
        description="Generate barcodes in multiple formats for retail and inventory"
        category="File Tools"
        categorySlug="file-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="barcode-generator"
      />
        <SimpleAdSlots position="top" />
      
      <BarcodeGeneratorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Multiple barcode formats</li>
          <li>✓ Code128, EAN-13/8, UPC, Code39</li>
          <li>✓ Customizable size</li>
          <li>✓ Download as PNG or SVG</li>
          <li>✓ Print-ready quality</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What barcode formats are supported?</h3>
          <p>We support Code128 (universal), EAN-13/8 (European), UPC (North America), and Code39 (alphanumeric). Each has specific uses in retail and logistics.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What's the difference between these barcode types?</h3>
          <p>Code128: most versatile, stores numbers and letters. EAN/UPC: standard for retail products. Code39: uses letters and numbers. Choose based on your use case.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I use these barcodes in retail?</h3>
          <p>Yes, but verify with your retailer that the format is accepted. EAN-13 and UPC are standard for most retail environments.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What size should my barcode be?</h3>
          <p>Barcodes should be at least 1 inch wide and readable by scanners. This tool generates standard scannable sizes. Print at 100% scale.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I customize the barcode appearance?</h3>
          <p>This tool generates standard barcodes. For custom colors or logos integrated with barcodes, use professional barcode design software.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Are these barcodes valid?</h3>
          <p>Yes, the generated barcodes include proper check digits and are valid according to their respective standards. They can be scanned by any standard scanner.</p>
        </div>
      </div>
    </div>
  );
}
