import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import RandomEmailGeneratorClient from "@/components/RandomEmailGeneratorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Random Email Generator - Generate Temporary Emails",
  description: "Generate random temporary email addresses instantly. Perfect for testing, signups, and temporary communications.",
  keywords: "random email generator, temporary email, fake email generator, disposable email",
  openGraph: {
    title: "Random Email Generator - Generate Temporary Emails",
    description: "Instantly generate random temporary email addresses.",
    type: "website",
  },
};

export default function RandomEmailGenerator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Random Email Generator" 
        subtitle="Generate temporary emails"
        description="Create random email addresses for testing, signups, and temporary use"
        category="Random Tools"
        categorySlug="random-tools"
        iconBg="#f5e6ff"
        iconColor="#a855f7"
        slug="random-email-generator"
      />
        <SimpleAdSlots position="top" />
      
      <RandomEmailGeneratorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Generate random email addresses</li>
          <li>✓ Multiple popular domains included</li>
          <li>✓ Realistic email formats</li>
          <li>✓ Generate up to 50 emails</li>
          <li>✓ Copy individually or all at once</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What are these emails for?</h3>
          <p>These random emails are perfect for software testing, form validation, creating test accounts, UI testing, and development without using real email addresses.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I actually send emails to these addresses?</h3>
          <p>No, these are randomly generated temporary email addresses. They are not functional and cannot receive emails. Use them only for testing purposes.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Which email domains are included?</h3>
          <p>The generator uses popular domains like Gmail, Yahoo, Outlook, Hotmail, and others to create realistic-looking random email addresses.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How many emails can I generate?</h3>
          <p>You can generate up to 50 random emails in a single batch. Simply adjust the quantity and click generate.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I copy all emails at once?</h3>
          <p>Yes! The "Copy All Emails" button copies all generated emails to your clipboard, separated by newlines for easy import into testing tools.</p>
        </div>
      </div>
    </div>
  );
}
