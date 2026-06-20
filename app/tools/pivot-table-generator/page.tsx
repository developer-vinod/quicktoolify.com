import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import PivotTableGeneratorClient from "@/components/PivotTableGeneratorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Pivot Table Generator - Create Pivot Tables",
  description: "Generate pivot tables from CSV data instantly. Summarize and analyze data by categories and dimensions.",
  keywords: "pivot table generator, create pivot table, data summarization, pivot table maker",
  openGraph: {
    title: "Pivot Table Generator - Create Pivot Tables",
    description: "Instantly create pivot tables from your CSV data.",
    type: "website",
  },
};

export default function PivotTableGenerator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Pivot Table Generator" 
        subtitle="Create pivot tables"
        description="Generate pivot tables from CSV data for analysis and summarization"
        category="Excel Tools"
        categorySlug="excel-tools"
        iconBg="#dcfce7"
        iconColor="#16a34a"
        slug="pivot-table-generator"
      />
        <SimpleAdSlots position="top" />
      
      <PivotTableGeneratorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Create pivot tables from CSV</li>
          <li>✓ Customize row and column fields</li>
          <li>✓ Aggregate numeric values</li>
          <li>✓ Summarize data views</li>
          <li>✓ Real-time pivot generation</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What is a pivot table?</h3>
          <p>A pivot table is a data summarization tool that reshapes data. It groups data by categories and aggregates values to show patterns and insights.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How do I choose row and column fields?</h3>
          <p>Row fields become the vertical axis (rows) of the pivot table. Column fields become the horizontal axis. Values are aggregated at intersections.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What aggregation methods are supported?</h3>
          <p>Currently, the tool sums numeric values. Other aggregation methods like average, count, and min/max can be added on request.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I export the pivot table?</h3>
          <p>Yes, you can copy the pivot table from the display. For persistent changes, export to Excel and create pivot tables using Excel's built-in tools.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How do I handle missing data in pivot tables?</h3>
          <p>Missing data is automatically ignored. Only cells with valid category and numeric values are included in the pivot table.</p>
        </div>
      </div>
    </div>
  );
}
