import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import AttendanceCalculatorClient from "@/components/AttendanceCalculatorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Attendance Calculator - Track Attendance Percentage",
  description: "Calculate attendance percentage from total and present days. Track if you meet minimum 75% attendance requirement.",
  keywords: "attendance calculator, attendance percentage, attendance tracker, student attendance",
  openGraph: {
    title: "Attendance Calculator - Track Attendance Percentage",
    description: "Calculate attendance percentage and track attendance goals.",
    type: "website",
  },
};

export default function AttendanceCalculator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Attendance Calculator" 
        subtitle="Track attendance percentage"
        description="Calculate attendance percentage and determine if you meet the minimum 75% requirement"
        category="Date & Time Tools"
        categorySlug="date-time-tools"
        iconBg="#fee2e2"
        iconColor="#ef4444"
        slug="attendance-calculator"
      />
        <SimpleAdSlots position="top" />
      
      <AttendanceCalculatorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Calculate attendance percentage</li>
          <li>✓ Track present and absent days</li>
          <li>✓ Check 75% minimum requirement</li>
          <li>✓ See days needed to reach 75%</li>
          <li>✓ Sliders for easy input</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>Why is 75% the standard?</h3>
          <p>Many educational institutions and organizations use 75% as the minimum attendance requirement for eligibility, certification, or graduation.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How do I calculate attendance percentage?</h3>
          <p>Simply divide present days by total days and multiply by 100. This tool does that calculation automatically.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I track for different standards?</h3>
          <p>Currently, the tool shows the standard 75% requirement. Custom thresholds can be added in future updates.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What does the "days needed" calculation show?</h3>
          <p>If your attendance is below 75%, it shows how many additional days you need to be present to reach exactly 75%.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I track attendance for a group?</h3>
          <p>Use this for individual tracking. For group attendance, enter each person's data separately.</p>
        </div>
      </div>
    </div>
  );
}
