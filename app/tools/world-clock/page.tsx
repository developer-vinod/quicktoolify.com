import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import WorldClockClient from "@/components/WorldClockClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "World Clock - Display Time Across Timezones",
  description: "Display current time across different world timezones. Track time in multiple cities simultaneously.",
  keywords: "world clock, timezone converter, current time by timezone, time in different cities",
  openGraph: {
    title: "World Clock - Display Time Across Timezones",
    description: "See current time in multiple timezones worldwide.",
    type: "website",
  },
};

export default function WorldClock() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="World Clock" 
        subtitle="Track time across timezones"
        description="Display current time in major world timezones to coordinate across the globe"
        category="Date & Time Tools"
        categorySlug="date-time-tools"
        iconBg="#fee2e2"
        iconColor="#ef4444"
        slug="world-clock"
      />
        <SimpleAdSlots position="top" />
      
      <WorldClockClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Display 10+ major timezones</li>
          <li>✓ Real-time updates every second</li>
          <li>✓ Show date and time</li>
          <li>✓ Easy timezone comparison</li>
          <li>✓ Perfect for global teams</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What timezones are included?</h3>
          <p>We display major timezones: UTC, EST, CST, MST, PST, GMT, CET, IST, JST, and AEST. Covers most of the world!</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is this real-time?</h3>
          <p>Yes! All times update in real-time every second, pulled from your device's clock and adjusted for each timezone.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What is daylight saving time?</h3>
          <p>Currently, the clock shows standard timezone offsets. Daylight saving adjustments can be made manually or through browser timezone settings.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I use this for scheduling?</h3>
          <p>Absolutely! Perfect for finding the best meeting time for teams across different timezones.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I see more timezones?</h3>
          <p>Currently showing essential timezones. Expansion to additional timezones is planned for future updates.</p>
        </div>
      </div>
    </div>
  );
}
