import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import ImageBatchConverterClient from "@/components/ImageBatchConverterClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Image Batch Converter - Convert Multiple Images",
  description: "Convert multiple images at once. Supports PNG, JPG, WebP, GIF, and SVG formats. Batch process images easily.",
  keywords: "batch image converter, image format converter, convert PNG JPG WebP, batch processing, image conversion",
  openGraph: {
    title: "Image Batch Converter - Convert Multiple Images",
    description: "Batch convert multiple images between different formats instantly.",
    type: "website",
  },
};

export default function ImageBatchConverter() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Image Batch Converter" 
        subtitle="Batch convert images"
        description="Convert multiple images to different formats instantly"
        category="File Tools"
        categorySlug="file-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="image-batch-converter"
      />
        <SimpleAdSlots position="top" />
      
      <ImageBatchConverterClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Batch convert multiple images</li>
          <li>✓ Support for PNG, JPG, WebP, GIF, SVG</li>
          <li>✓ Drag and drop interface</li>
          <li>✓ Reorder images easily</li>
          <li>✓ Download all at once</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>Which image formats are supported?</h3>
          <p>We support PNG (lossless), JPG (lossy), WebP (modern), GIF (animated), and SVG (vector) formats. Convert between any of these formats.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What's the difference between PNG and JPG?</h3>
          <p>PNG is lossless and better for images with transparency. JPG is lossy and better for photographs. WebP offers superior compression.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How many images can I convert at once?</h3>
          <p>You can add multiple images to the converter. Each image is converted individually to your selected format.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I convert animated GIFs?</h3>
          <p>This tool converts static images. For animated GIF conversion, each frame would be processed separately.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What happens to image quality during conversion?</h3>
          <p>Lossless formats (PNG, WebP) maintain quality. Lossy formats (JPG) may have slight quality loss. WebP provides best compression.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is my image data private?</h3>
          <p>Yes, all conversions happen instantly in your browser. Images are not uploaded to our servers and are immediately deleted after conversion.</p>
        </div>
      </div>
    </div>
  );
}
