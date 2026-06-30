import { Metadata } from "next";
import Script from "next/script";
import ToolHeader from "@/components/ToolHeader";
import PnrStatusCheckerClient from "@/components/PnrStatusCheckerClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
import { generateToolMetadata, generateAllSchemas } from "@/lib/seo-schemas";

const toolProps = {
  toolName: "PNR Status Checker",
  description: "Check your Indian Railways PNR status instantly. Free, fast, and accurate PNR enquiry for train tickets.",
  toolSlug: "pnr-status-checker",
  rating: 4.8,
  ratingCount: 12500,
  lastModified: new Date().toISOString().split("T")[0],
  howToSteps: [
    { step: 1, title: "Enter Your PNR Number", description: "Type your 10-digit PNR number in the input field" },
    { step: 2, title: "Click Check Status", description: "Press the Check PNR Status button" },
    { step: 3, title: "View Details", description: "See your booking status, seat number, coach, and journey details" },
  ],
  faqs: [
    {
      question: "What is a PNR number?",
      answer: "PNR (Passenger Name Record) is a 10-digit unique number assigned to every train ticket booked in Indian Railways.",
    },
    {
      question: "How many digits is a PNR number?",
      answer: "A valid Indian Railways PNR number is exactly 10 digits long.",
    },
    {
      question: "Can I check PNR status for free?",
      answer: "Yes! QuickToolify's PNR status checker is completely free, no signup required.",
    },
    {
      question: "Is my PNR information safe?",
      answer: "Your PNR data is processed securely. We never store or share your PNR details.",
    },
  ],
};

const schemas = generateAllSchemas(toolProps);

export const metadata: Metadata = {
  ...generateToolMetadata(toolProps),
  alternates: {
    canonical: "https://www.quicktoolify.com/tools/pnr-status-checker"
  }
};

export default function PnrStatusChecker() {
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
        title="PNR Status Checker" 
        subtitle="Check train PNR status"
        description="Instantly check your Indian Railways PNR status, seat confirmation, coach details, and journey information"
        category="Travel & Transport Tools"
        categorySlug="travel-transport-tools"
        iconBg="#dbeafe"
        iconColor="#3b82f6"
        slug="pnr-status-checker"
      />
        <SimpleAdSlots position="top" />
      
      <PnrStatusCheckerClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Instant PNR status check</li>
          <li>✓ Seat and coach details</li>
          <li>✓ Journey information</li>
          <li>✓ 100% free to use</li>
          <li>✓ No signup required</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What is PNR?</h3>
          <p>PNR stands for Passenger Name Record. It's a 10-digit unique identification number for each train ticket booking in Indian Railways.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How do I find my PNR number?</h3>
          <p>Your PNR number is printed on the top left corner of your train ticket. It's also available in your booking confirmation email/SMS.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How often is PNR status updated?</h3>
          <p>PNR status is updated in real-time by Indian Railways. We fetch the latest status when you check.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I check multiple PNRs?</h3>
          <p>Yes! You can check as many PNR numbers as you want. There's no limit on usage.</p>
        </div>
      </div>
    </div>
    </>
  );
}
