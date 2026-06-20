import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import ColumnCalculatorClient from "@/components/ColumnCalculatorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Column Calculator - Calculate Sum, Average, Min, Max",
  description: "Calculate statistics for Excel columns. Get sum, average, minimum, maximum, and count of numeric values instantly.",
  keywords: "column calculator, sum average min max, spreadsheet calculator, data analysis",
  openGraph: {
    title: "Column Calculator - Calculate Sum, Average, Min, Max",
    description: "Calculate statistics for spreadsheet columns instantly.",
    type: "website",
  },
};

export default function ColumnCalculator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Column Calculator" 
        subtitle="Calculate column statistics"
        description="Calculate sum, average, min, max for spreadsheet columns"
        category="Excel Tools"
        categorySlug="excel-tools"
        iconBg="#dcfce7"
        iconColor="#16a34a"
        slug="column-calculator"
      />
        <SimpleAdSlots position="top" />
      
      <ColumnCalculatorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Calculate sum of values</li>
          <li>✓ Get average (mean)</li>
          <li>✓ Find minimum value</li>
          <li>✓ Find maximum value</li>
          <li>✓ Count total records</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What calculations are performed?</h3>
          <p>The tool calculates Sum (total), Average (mean), Minimum (smallest value), Maximum (largest value), and Count (number of values).</p>
        </div>

        <div className="jf-faq-item">
          <h3>How are non-numeric values handled?</h3>
          <p>Non-numeric values are automatically skipped during calculation. Only valid numbers are included in the calculations.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I calculate for multiple columns at once?</h3>
          <p>Currently, this tool processes one column at a time. For multiple columns, run the calculator separately for each.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What about negative numbers?</h3>
          <p>Negative numbers are fully supported. All calculations work correctly with positive and negative values.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How many rows can I process?</h3>
          <p>There's no strict limit. Most datasets with thousands of rows process instantly. Very large datasets may notice slight delays.</p>
        </div>
      </div>
    </div>
  );
}
