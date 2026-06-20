import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import DuplicateFileFinderClient from "@/components/DuplicateFileFinderClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Duplicate File Finder - Find Duplicate Files",
  description: "Find and identify duplicate files by name, size, or hash. Free up disk space by removing duplicates.",
  keywords: "duplicate file finder, find duplicate files, remove duplicates, file cleanup, disk space",
  openGraph: {
    title: "Duplicate File Finder - Find Duplicate Files",
    description: "Identify and remove duplicate files to free up disk space.",
    type: "website",
  },
};

export default function DuplicateFileFinder() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Duplicate File Finder" 
        subtitle="Find duplicate files"
        description="Find and identify duplicate files quickly and safely"
        category="File Tools"
        categorySlug="file-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="duplicate-file-finder"
      />
        <SimpleAdSlots position="top" />
      
      <DuplicateFileFinderClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Find duplicates by name</li>
          <li>✓ Find duplicates by size</li>
          <li>✓ Find duplicates by hash</li>
          <li>✓ Calculate wasted space</li>
          <li>✓ Safe duplicate detection</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>How does duplicate detection work?</h3>
          <p>We check for duplicates by comparing file names, sizes, and cryptographic hashes. Hash-based detection is most accurate as identical files produce identical hashes.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What's the difference between finding by name, size, and hash?</h3>
          <p>By name: same filename. By size: same file size. By hash: identical content. Hash-based is most reliable for detecting true duplicates.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How much space can I free up?</h3>
          <p>The tool calculates total space used by duplicates. You can safely delete duplicate files to reclaim storage. Start with careful manual review.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is it safe to delete duplicates?</h3>
          <p>Yes, if you keep at least one copy of each file. The tool helps identify which files are duplicates. Always backup before bulk deletion.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can this tool work with cloud storage?</h3>
          <p>This tool works with files you upload or select locally. For cloud storage (Google Drive, OneDrive), download files first then analyze them.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Will I lose file metadata when deleting duplicates?</h3>
          <p>The tool doesn't delete files automatically. You manually select which duplicates to delete. File metadata is handled by your OS when you delete.</p>
        </div>
      </div>
    </div>
  );
}
