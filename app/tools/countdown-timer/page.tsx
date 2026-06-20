import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import CountdownTimerClient from "@/components/CountdownTimerClient";

export const metadata: Metadata = {
  title: "Countdown Timer - Set Countdown to Date",
  description: "Set a countdown timer to any future date. Track days, hours, minutes, seconds until your event.",
  keywords: "countdown timer, event countdown, countdown clock, timer to date",
  openGraph: {
    title: "Countdown Timer - Set Countdown to Date",
    description: "Create a countdown timer to any future date.",
    type: "website",
  },
};

export default function CountdownTimer() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Countdown Timer" 
        subtitle="Set countdown to any date"
        description="Create a live countdown timer to track time until your important event or deadline"
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
        category="Date & Time Tools"
        categorySlug="date-time-tools"
        iconBg="#fee2e2"
        iconColor="#ef4444"
        slug="countdown-timer"
      />
        <SimpleAdSlots position="top" />
      
      <CountdownTimerClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Real-time countdown display</li>
          <li>✓ Show days, hours, minutes, seconds</li>
          <li>✓ Set target date and time</li>
          <li>✓ Start and stop controls</li>
          <li>✓ Completion notification</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What can I use countdowns for?</h3>
          <p>Perfect for events, deadlines, project launches, special occasions, new years, holidays, weddings, sales, and any date you want to track.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is the countdown real-time?</h3>
          <p>Yes! The countdown updates every second in real-time, showing accurate remaining time until your target date.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I change the target date while counting?</h3>
          <p>No, to change the target date you need to stop the countdown first and then start over with a new date.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What happens when countdown finishes?</h3>
          <p>When the countdown reaches zero, it will trigger an alert notification and the timer will display 0:0:0:0.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I use past dates?</h3>
          <p>No, the converter requires future dates. The target date must be in the future for the countdown to work.</p>
        </div>
      </div>
    </div>
  );
}
