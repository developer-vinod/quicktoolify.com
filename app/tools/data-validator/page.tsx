import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import DataValidatorClient from "@/components/DataValidatorClient";

export const metadata: Metadata = {
  title: "Data Validator - Check Data Quality",
  description: "Validate CSV data for quality issues. Check email formats, data types, and missing values instantly.",
  keywords: "data validator, CSV validator, data quality check, email validator",
  openGraph: {
    title: "Data Validator - Check Data Quality",
    description: "Validate your CSV data for quality and consistency issues.",
    type: "website",
  },
};

export default function DataValidator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Data Validator" 
        subtitle="Check data quality"
        description="Validate CSV data for quality, format, and consistency issues"
        category="Excel Tools"
        categorySlug="excel-tools"
        iconBg="#dcfce7"
        iconColor="#16a34a"
        slug="data-validator"
      />
        <SimpleAdSlots position="top" />
      
      <DataValidatorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Validate email formats</li>
          <li>✓ Check numeric ranges</li>
          <li>✓ Verify string lengths</li>
          <li>✓ Detect missing values</li>
          <li>✓ Generate validation reports</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What validation rules are available?</h3>
          <p>The tool validates email formats, numeric ranges (age 0-150), string formats, and required fields. Additional rules can be customized.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How do field names map to validation rules?</h3>
          <p>Field names are automatically mapped. "email" columns get email validation, "age" gets numeric validation, etc. Case-insensitive matching.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I create custom validation rules?</h3>
          <p>The current version includes standard rules. For custom rules, export the data and use validation in Excel or custom scripts.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What happens with invalid data?</h3>
          <p>Invalid records are flagged in the report but not deleted. You can review and fix them before importing into your system.</p>
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
        </div>

        <div className="jf-faq-item">
          <h3>Can I validate large datasets?</h3>
          <p>The tool can handle datasets with thousands of rows. Processing time depends on file size and complexity.</p>
        </div>
      </div>
    </div>
  );
}
