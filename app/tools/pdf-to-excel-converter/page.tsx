import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import PDFToExcelConverterClient from "@/components/PDFToExcelConverterClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "PDF to Excel Converter - Extract Tables from PDF",
  description: "Extract tables and data from PDF files and convert them to Excel spreadsheets instantly. Preserve formatting and structure.",
  keywords: "PDF to Excel, extract PDF table, convert PDF to spreadsheet, PDF table extractor",
  openGraph: {
    title: "PDF to Excel Converter - Extract Tables from PDF",
    description: "Instantly extract tables from PDF files and convert to Excel.",
    type: "website",
  },
};

export default function PDFToExcelConverter() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="PDF to Excel Converter" 
        subtitle="Extract tables from PDF files"
        description="Extract tables and data from PDF files and convert them to Excel spreadsheets"
        category="Excel Tools"
        categorySlug="excel-tools"
        iconBg="#dcfce7"
        iconColor="#16a34a"
        slug="pdf-to-excel-converter"
      />
        <SimpleAdSlots position="top" />
      
      <PDFToExcelConverterClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Extract tables from PDF files</li>
          <li>✓ Preserve table structure and formatting</li>
          <li>✓ Convert to XLS format</li>
          <li>✓ Support multiple tables per PDF</li>
          <li>✓ Fast and accurate extraction</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>Which PDF formats are supported?</h3>
          <p>We support all standard PDF formats containing tables. Both scanned PDFs and digital PDFs with text-based tables work well with our converter.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I extract multiple tables at once?</h3>
          <p>Yes, if a PDF contains multiple tables, the tool will extract all of them and organize them in separate sheets within the Excel file.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is the table formatting preserved?</h3>
          <p>The tool preserves the basic table structure, including rows and columns. However, some complex formatting may need adjustment in Excel.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What file size limit is there?</h3>
          <p>Most PDF files up to 50MB can be processed. Very large files may take longer to process. For extremely large PDFs, split them first.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can scanned PDFs be converted?</h3>
          <p>Scanned PDFs are images and cannot be directly converted. You would need to use OCR to extract text first, then convert to Excel.</p>
        </div>
      </div>
    </div>
  );
}
