import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import AudioBatchConverterClient from "@/components/AudioBatchConverterClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Audio Batch Converter - Convert Multiple Audio Files",
  description: "Convert multiple audio files at once. Supports MP3, WAV, AAC, OGG, and FLAC formats. Fast batch audio processing.",
  keywords: "audio batch converter, audio format converter, MP3 WAV AAC conversion, batch audio processing",
  openGraph: {
    title: "Audio Batch Converter - Convert Multiple Audio Files",
    description: "Batch convert multiple audio files between formats instantly.",
    type: "website",
  },
};

export default function AudioBatchConverter() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Audio Batch Converter" 
        subtitle="Batch convert audio files"
        description="Convert multiple audio files to different formats instantly"
        category="File Tools"
        categorySlug="file-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="audio-batch-converter"
      />
        <SimpleAdSlots position="top" />
      
      <AudioBatchConverterClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Batch convert multiple audio files</li>
          <li>✓ Support for MP3, WAV, AAC, OGG, FLAC</li>
          <li>✓ Drag and drop interface</li>
          <li>✓ Preserve audio quality</li>
          <li>✓ Download all conversions</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>Which audio formats are supported?</h3>
          <p>We support MP3 (lossy, compressed), WAV (lossless, larger), AAC (Apple standard), OGG (open format), and FLAC (lossless compression).</p>
        </div>

        <div className="jf-faq-item">
          <h3>What's the best audio format for different uses?</h3>
          <p>MP3 for general use and streaming. WAV for professional audio. AAC for Apple devices. FLAC for lossless quality. OGG for open-source projects.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Will the audio quality be affected?</h3>
          <p>No quality loss with lossless formats (WAV, FLAC). Minimal loss with lossy formats (MP3, AAC). The tool maintains original quality standards.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I convert music files from streaming services?</h3>
          <p>Only convert audio files you own or have permission to convert. DRM-protected files from streaming services cannot be converted.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How long does batch conversion take?</h3>
          <p>Conversion time depends on file size and format. Typically, a 5-minute MP3 converts in seconds. Multiple files process sequentially.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is there a file size limit?</h3>
          <p>Most browsers support files up to several hundred MB. Very large files may take longer to process or encounter browser limitations.</p>
        </div>
      </div>
    </div>
  );
}
