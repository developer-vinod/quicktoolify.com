import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import DocumentMergerClient from "@/components/DocumentMergerClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Document Merger - Merge PDF, DOCX, and TXT Files",
  description: "Merge multiple documents into one. Combine PDF, DOCX, and TXT files easily with drag-and-drop.",
  keywords: "document merger, merge PDF, merge DOCX, combine documents, file merger",
  openGraph: {
    title: "Document Merger - Merge PDF, DOCX, and TXT Files",
    description: "Easily merge multiple documents into a single file.",
    type: "website",
  },
};

export default function DocumentMerger() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Document Merger" 
        subtitle="Merge multiple documents"
        description="Merge multiple documents (PDF, DOCX, TXT) into a single file"
        category="File Tools"
        categorySlug="file-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="document-merger"
      />
        <SimpleAdSlots position="top" />
      
      <DocumentMergerClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Merge PDF, DOCX, and TXT files</li>
          <li>✓ Drag and drop to reorder</li>
          <li>✓ Combine multiple documents</li>
          <li>✓ Preview merge order</li>
          <li>✓ Download merged file</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>Which document formats can I merge?</h3>
          <p>We support PDF (portable), DOCX (Word documents), and TXT (plain text). You can merge files of the same format or mix different formats.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I change the order of documents before merging?</h3>
          <p>Yes! Use the drag-and-drop interface to reorder documents. Click up/down buttons to move documents to your desired position.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What's the maximum number of documents I can merge?</h3>
          <p>There's no strict limit, but practical limits depend on total file size. Most users merge between 2-20 documents without issues.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Will formatting be preserved when merging?</h3>
          <p>Yes, PDF formatting is preserved. DOCX formatting is mostly preserved, though complex formatting may simplify slightly. TXT merges as plain text.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I merge documents with different page sizes?</h3>
          <p>Yes, documents with different page sizes can be merged. PDFs will maintain their original sizes in the merged document.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is my data secure when merging?</h3>
          <p>Yes, all merging happens in your browser instantly. Your documents are never uploaded to our servers and are deleted immediately after merging.</p>
        </div>
      </div>
    </div>
  );
}
