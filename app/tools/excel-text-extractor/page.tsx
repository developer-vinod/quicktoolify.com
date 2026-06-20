import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import ExcelTextExtractorClient from "@/components/ExcelTextExtractorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Excel Text Extractor - Extract Text from Cells",
  description: "Extract text from specific columns in Excel CSV files. Download extracted data as a text file instantly.",
  keywords: "text extractor, extract text from cells, CSV extractor, column extractor",
  openGraph: {
    title: "Excel Text Extractor - Extract Text from Cells",
    description: "Quickly extract text from specific columns in your CSV files.",
    type: "website",
  },
};

export default function ExcelTextExtractor() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Excel Text Extractor" 
        subtitle="Extract text from columns"
        description="Extract text from specific columns in CSV files and download as text"
        category="Excel Tools"
        categorySlug="excel-tools"
        iconBg="#dcfce7"
        iconColor="#16a34a"
        slug="excel-text-extractor"
      />
        <SimpleAdSlots position="top" />
      
      <ExcelTextExtractorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Select columns to extract</li>
          <li>✓ Extract specific cell data</li>
          <li>✓ Download as text file</li>
          <li>✓ Support multiple columns</li>
          <li>✓ Clean and organized output</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>How do I select which column to extract?</h3>
          <p>Use the dropdown menu to select the column you want to extract. All values from that column will be extracted, one per line.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I extract multiple columns?</h3>
          <p>Currently, one column at a time is supported. To extract multiple columns, run the tool separately for each column.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Are empty cells included?</h3>
          <p>Empty cells and undefined values are automatically filtered out. Only non-empty cells are included in the extraction.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What format is the downloaded file?</h3>
          <p>Extracted data is provided as a plain text file (.txt) with one value per line, making it easy to use in other applications.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How large can the CSV file be?</h3>
          <p>Files with thousands or even tens of thousands of rows can be processed. Very large files may take longer depending on your system.</p>
        </div>
      </div>
    </div>
  );
}
