import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import FileHashCheckerClient from "@/components/FileHashCheckerClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "File Hash Checker - Calculate File Hashes",
  description: "Calculate file hashes using MD5, SHA1, SHA256, and SHA512. Verify file integrity and detect tampering.",
  keywords: "file hash calculator, MD5 SHA256 SHA512, hash checker, file integrity, file verification",
  openGraph: {
    title: "File Hash Checker - Calculate File Hashes",
    description: "Calculate cryptographic hashes of your files for integrity verification.",
    type: "website",
  },
};

export default function FileHashChecker() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="File Hash Checker" 
        subtitle="Calculate file hashes"
        description="Calculate and verify file hashes for integrity checking"
        category="File Tools"
        categorySlug="file-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="file-hash-checker"
      />
        <SimpleAdSlots position="top" />
      
      <FileHashCheckerClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Calculate MD5, SHA1, SHA256, SHA512 hashes</li>
          <li>✓ Verify file integrity</li>
          <li>✓ Copy hash to clipboard</li>
          <li>✓ Compare file versions</li>
          <li>✓ Works with any file type</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What are file hashes and why do I need them?</h3>
          <p>A file hash is a unique fingerprint of file contents. Use hashes to verify file integrity, detect tampering, confirm downloads, and ensure file authenticity.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Which hash algorithm should I use?</h3>
          <p>SHA256 is recommended for modern security. MD5 is legacy (not secure). SHA1 is deprecated. SHA512 is highly secure. Use SHA256 for most purposes.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How do I verify a file download?</h3>
          <p>Calculate the hash of downloaded file. Compare it with the hash provided by the source. If they match, the file wasn't tampered with.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can identical files have different hashes?</h3>
          <p>No, identical files always produce identical hashes. Any change (even 1 byte) produces a completely different hash.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is my file uploaded to your server?</h3>
          <p>No, all hashing is done instantly in your browser. Files are never uploaded to our servers and remain completely private.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I reverse a hash to get the original file?</h3>
          <p>No, cryptographic hashes are one-way functions. You cannot reverse a hash to get the original file. This is by design for security.</p>
        </div>
      </div>
    </div>
  );
}
