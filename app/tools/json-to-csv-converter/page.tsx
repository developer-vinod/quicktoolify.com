import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import JSONToCSVConverterClient from "@/components/JSONToCSVConverterClient";

export const metadata: Metadata = {
  title: "JSON to CSV Converter - Convert JSON Data",
  description: "Convert JSON data to CSV format instantly. Perfect for data analysis, spreadsheet imports, and data migration.",
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
  keywords: "JSON to CSV, convert JSON, JSON converter, data conversion",
  openGraph: {
    title: "JSON to CSV Converter - Convert JSON Data",
    description: "Easily convert JSON arrays to CSV spreadsheet format.",
    type: "website",
  },
};

export default function JSONToCSVConverter() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="JSON to CSV Converter" 
        subtitle="Convert JSON data to CSV"
        description="Convert JSON data to CSV format for spreadsheet and data analysis"
        category="Excel Tools"
        categorySlug="excel-tools"
        iconBg="#dcfce7"
        iconColor="#16a34a"
        slug="json-to-csv-converter"
      />
        <SimpleAdSlots position="top" />
      
      <JSONToCSVConverterClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Convert JSON arrays to CSV</li>
          <li>✓ Automatic header detection</li>
          <li>✓ Handle special characters</li>
          <li>✓ Download as CSV file</li>
          <li>✓ Real-time conversion</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What JSON format is required?</h3>
          <p>Input must be a JSON array of objects. Each object represents a row, and keys become column headers.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How are special characters handled?</h3>
          <p>Commas in values are automatically quoted. Newlines and quotes are properly escaped to ensure valid CSV output.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I convert nested JSON?</h3>
          <p>The converter handles one level of JSON objects. Nested objects will be converted to strings. For complex structures, flatten the JSON first.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What happens with missing fields?</h3>
          <p>If some rows have missing fields, empty cells are created for those positions in the CSV output.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is there a file size limit?</h3>
          <p>Browser limitations allow processing of JSON files up to several MB. For very large files, process them in smaller chunks.</p>
        </div>
      </div>
    </div>
  );
}
