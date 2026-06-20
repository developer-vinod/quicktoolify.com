import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import ExcelDuplicateRemoverClient from "@/components/ExcelDuplicateRemoverClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Excel Duplicate Remover - Remove Duplicate Rows",
  description: "Remove duplicate rows from CSV files instantly. Clean your data and keep only unique records.",
  keywords: "duplicate remover, remove duplicates Excel, cleaning data, duplicate detection",
  openGraph: {
    title: "Excel Duplicate Remover - Remove Duplicate Rows",
    description: "Instantly remove duplicate rows from your CSV files and download cleaned data.",
    type: "website",
  },
};

export default function ExcelDuplicateRemover() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Excel Duplicate Remover" 
        subtitle="Remove duplicate rows"
        description="Remove duplicate rows from CSV files and clean your data"
        category="Excel Tools"
        categorySlug="excel-tools"
        iconBg="#dcfce7"
        iconColor="#16a34a"
        slug="excel-duplicate-remover"
      />
        <SimpleAdSlots position="top" />
      
      <ExcelDuplicateRemoverClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Detect duplicate rows</li>
          <li>✓ Preview duplicates before removing</li>
          <li>✓ Keep first occurrence only</li>
          <li>✓ Download cleaned data</li>
          <li>✓ Fast duplicate detection</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>How are duplicates identified?</h3>
          <p>Exact row matches are identified as duplicates. If all values in a row match a previous row exactly, it's marked as a duplicate.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Which duplicate is kept?</h3>
          <p>When duplicates are found, the first occurrence is kept. All subsequent duplicate rows are marked for removal.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I see which rows are duplicates before removing?</h3>
          <p>Yes, the tool highlights duplicate rows in red before removal. You can review them and then download the cleaned data.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Are the headers treated as duplicates?</h3>
          <p>No, header rows are always preserved and never treated as data duplicates.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is the original data preserved?</h3>
          <p>Yes, the tool doesn't modify your original file. You download a new cleaned version, leaving your source data untouched.</p>
        </div>
      </div>
    </div>
  );
}
