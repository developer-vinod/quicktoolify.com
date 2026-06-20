import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import EpochConverterClient from "@/components/EpochConverterClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Epoch Converter - Convert Unix Timestamps",
  description: "Convert Unix epoch timestamps to readable dates. Convert dates to epoch time. Works with seconds and milliseconds.",
  keywords: "epoch converter, unix timestamp converter, timestamp to date, epoch time",
  openGraph: {
    title: "Epoch Converter - Convert Unix Timestamps",
    description: "Convert between epoch timestamps and readable dates.",
    type: "website",
  },
};

export default function EpochConverter() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Epoch Converter" 
        subtitle="Convert Unix timestamps"
        description="Bidirectional conversion between Unix epoch timestamps and human-readable dates"
        category="Date & Time Tools"
        categorySlug="date-time-tools"
        iconBg="#fee2e2"
        iconColor="#ef4444"
        slug="epoch-converter"
      />
        <SimpleAdSlots position="top" />
      
      <EpochConverterClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Convert epoch to date</li>
          <li>✓ Convert date to epoch</li>
          <li>✓ Support seconds and milliseconds</li>
          <li>✓ ISO format output</li>
          <li>✓ Local time display</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What is Unix epoch time?</h3>
          <p>Unix epoch (or Unix timestamp) is the number of seconds since January 1, 1970 at 00:00:00 UTC. It's widely used in computing.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Should I use seconds or milliseconds?</h3>
          <p>Most systems use seconds. Milliseconds are used when you need more precision. The converter automatically detects based on value length.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What is ISO format?</h3>
          <p>ISO 8601 is the international standard datetime format (YYYY-MM-DDTHH:mm:ss.sssZ). Useful for APIs and databases.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Why do I see different times?</h3>
          <p>The converter shows both local time and ISO UTC time. Your local time depends on your timezone settings.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I convert historical dates?</h3>
          <p>Yes, but epoch time is designed for dates after 1970. Very old dates may not convert accurately through this method.</p>
        </div>
      </div>
    </div>
  );
}
