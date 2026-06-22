import { Metadata } from "next";
import Script from "next/script";
import ToolHeader from "@/components/ToolHeader";
import AgeCalculatorClient from "@/components/AgeCalculatorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
import { generateToolMetadata, generateAllSchemas } from "@/lib/seo-schemas";

const toolProps = {
  toolName: "Age Calculator",
  description: "Calculate your exact age in years, months, days, hours, and seconds. Free, instant, no signup required.",
  toolSlug: "age-calculator",
  rating: 4.9,
  ratingCount: 15200,
  lastModified: new Date().toISOString().split("T")[0],
  howToSteps: [
    { step: 1, title: "Enter Your Birthdate", description: "Click the date field and select your birthdate or type it manually" },
    { step: 2, title: "Click Calculate", description: "Press the Calculate Age button" },
    { step: 3, title: "View Results", description: "See your age in years, months, days, hours, and seconds" },
  ],
  faqs: [
    {
      question: "How do I calculate my exact age?",
      answer: "Enter your birthdate in the calculator. It will compute your age in years, months, days, hours, minutes, and seconds instantly.",
    },
    {
      question: "Is the age calculator accurate?",
      answer: "Yes, the calculator is accurate to the millisecond. It uses your device's current time and your entered birthdate.",
    },
    {
      question: "Do I need to create an account?",
      answer: "No, QuickToolify's age calculator requires zero signup. Simply enter your date of birth and click Calculate.",
    },
    {
      question: "Is my birthdate private?",
      answer: "Completely private. All calculations happen in your browser. Your birthdate is never sent to our servers or stored.",
    },
  ],
};

const schemas = generateAllSchemas(toolProps);

export const metadata: Metadata = {
  ...generateToolMetadata(toolProps),
  alternates: {
    canonical: "https://www.quicktoolify.com/tools/age-calculator"
  }
};

export default function AgeCalculator() {
  return (
    <>
      {/* JSON-LD Schemas for E-E-A-T */}
      <Script
        id="software-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.software) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }}
      />
      <Script
        id="howto-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
      />
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.organization) }}
      />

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
    </>
  );
}
