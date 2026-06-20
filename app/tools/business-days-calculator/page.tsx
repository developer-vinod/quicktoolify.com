import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import BusinessDaysCalculatorClient from "@/components/BusinessDaysCalculatorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Business Days Calculator - Count Working Days",
  description: "Calculate business days between dates excluding weekends. Perfect for project timelines and deadlines.",
  keywords: "business days calculator, working days calculator, weekday calculator, project timeline",
  openGraph: {
    title: "Business Days Calculator - Count Working Days",
    description: "Calculate business days excluding weekends easily.",
    type: "website",
  },
};

export default function BusinessDaysCalculator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Business Days Calculator" 
        subtitle="Count working days"
        description="Calculate business days between dates excluding weekends and holidays"
        category="Date & Time Tools"
        categorySlug="date-time-tools"
        iconBg="#fee2e2"
        iconColor="#ef4444"
        slug="business-days-calculator"
      />
        <SimpleAdSlots position="top" />
      
      <BusinessDaysCalculatorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Calculate business days only</li>
          <li>✓ Exclude weekends automatically</li>
          <li>✓ Show total and weekend days</li>
          <li>✓ Perfect for project management</li>
          <li>✓ Accurate date calculations</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What are business days?</h3>
          <p>Business days are weekdays (Monday-Friday). Weekends (Saturday-Sunday) are excluded from the count.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Are holidays included?</h3>
          <p>Currently, the calculator excludes weekends. Holiday exclusion can be added in future versions for more precise calculations.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What can I use this for?</h3>
          <p>Great for project timelines, deadline calculations, work day estimates, shipping time calculation, and delivery date planning.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How accurate is the calculation?</h3>
          <p>Very accurate! The calculator properly identifies weekdays and weekends based on JavaScript date functions.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I see weekend count too?</h3>
          <p>Yes! The results show business days, weekend days, and total days for complete clarity.</p>
        </div>
      </div>
    </div>
  );
}
