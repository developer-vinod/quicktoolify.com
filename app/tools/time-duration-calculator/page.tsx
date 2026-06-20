import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import TimeDurationCalculatorClient from "@/components/TimeDurationCalculatorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Time Duration Calculator - Calculate Time Difference",
  description: "Calculate time duration between two dates and times. Get days, hours, minutes, and seconds instantly.",
  keywords: "time duration calculator, time difference calculator, how much time between dates",
  openGraph: {
    title: "Time Duration Calculator - Calculate Time Difference",
    description: "Calculate duration between two dates and times easily.",
    type: "website",
  },
};

export default function TimeDurationCalculator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Time Duration Calculator" 
        subtitle="Calculate time differences"
        description="Calculate exact duration between two dates and times"
        category="Date & Time Tools"
        categorySlug="date-time-tools"
        iconBg="#fee2e2"
        iconColor="#ef4444"
        slug="time-duration-calculator"
      />
        <SimpleAdSlots position="top" />
      
      <TimeDurationCalculatorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Calculate time between dates</li>
          <li>✓ Includes hours, minutes, seconds</li>
          <li>✓ Get total hours calculation</li>
          <li>✓ Precise to the second</li>
          <li>✓ Simple date/time picker interface</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What can I use this for?</h3>
          <p>Calculate project timelines, work hours, event duration, travel time estimates, task completion time, or any duration between two points in time.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is the calculation accurate?</h3>
          <p>Yes, calculations are precise to the second. The tool uses standard date/time libraries for accurate JavaScript-based calculations.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I calculate across months and years?</h3>
          <p>Absolutely! The calculator works for any date range - days, months, years - all converted to days, hours, minutes, seconds.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What if end time is before start time?</h3>
          <p>The calculator shows an error if the end time is before the start time. Make sure end time is after start time.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Does it account for leap years?</h3>
          <p>Yes, the JavaScript Date object automatically accounts for leap years and date complexities.</p>
        </div>
      </div>
    </div>
  );
}
