import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import AgeCalculatorClient from "@/components/AgeCalculatorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Age Calculator - Calculate Age in Years",
  description: "Calculate your exact age in years, months, and days. Find days until next birthday. Simple and accurate age calculator.",
  keywords: "age calculator, how old am I, age in years, birthday calculator",
  openGraph: {
    title: "Age Calculator - Calculate Age in Years",
    description: "Calculate your exact age and days to next birthday.",
    type: "website",
  },
};

export default function AgeCalculator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Age Calculator" 
        subtitle="Calculate age in years"
        description="Calculate your exact age in years, months, days and track days until next birthday"
        category="Date & Time Tools"
        categorySlug="date-time-tools"
        iconBg="#fee2e2"
        iconColor="#ef4444"
        slug="age-calculator"
      />
        <SimpleAdSlots position="top" />
      
      <AgeCalculatorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Calculate exact age in years</li>
          <li>✓ Get months and days breakdown</li>
          <li>✓ Days until next birthday</li>
          <li>✓ Simple date picker input</li>
          <li>✓ Instant accurate calculation</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>How is age calculated?</h3>
          <p>Age is calculated as the number of complete years since birth. The calculator also provides months and days for exact age breakdown.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is this calculation accurate?</h3>
          <p>Yes, very accurate! The calculator uses JavaScript's date functions and accounts for leap years and month variations.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I calculate someone else's age?</h3>
          <p>Absolutely! Enter any birth date to calculate age. It's useful for calculating ages of anyone - family, friends, celebrities, historical figures.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What if my birthday hasn't occurred yet this year?</h3>
          <p>The calculator automatically accounts for this. It shows your correct current age and days remaining until your next birthday.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I get days until my next birthday?</h3>
          <p>Yes! The calculator conveniently displays how many days remain until your next birthday.</p>
        </div>
      </div>
    </div>
  );
}
