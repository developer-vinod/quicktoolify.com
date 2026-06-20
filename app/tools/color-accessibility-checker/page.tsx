import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import ColorAccessibilityCheckerClient from "@/components/ColorAccessibilityCheckerClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Color Accessibility Checker - Check WCAG Contrast",
  description: "Check color contrast ratios for WCAG accessibility compliance. Ensure your designs meet AA and AAA standards.",
  keywords: "WCAG contrast checker, color accessibility, color contrast ratio, WCAG compliance, accessibility standards",
  openGraph: {
    title: "Color Accessibility Checker - Check WCAG Contrast",
    description: "Verify your color combinations meet WCAG accessibility standards.",
    type: "website",
  },
};

export default function ColorAccessibilityChecker() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Color Accessibility Checker" 
        subtitle="Check WCAG contrast ratios"
        description="Check if your color combinations meet WCAG accessibility standards"
        category="Color Tools"
        categorySlug="color-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="color-accessibility-checker"
      />
        <SimpleAdSlots position="top" />
      
      <ColorAccessibilityCheckerClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Calculate WCAG contrast ratios</li>
          <li>✓ Check AA compliance</li>
          <li>✓ Check AAA compliance</li>
          <li>✓ Real-time color preview</li>
          <li>✓ Supports large and small text</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What is WCAG and why does it matter?</h3>
          <p>WCAG (Web Content Accessibility Guidelines) ensures websites are accessible to people with visual impairments. It includes contrast ratio standards for readability.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What's the difference between AA and AAA?</h3>
          <p>AA is the standard compliance level (4.5:1 for normal text). AAA is enhanced compliance (7:1 for normal text). Most websites aim for AA or higher.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What is contrast ratio?</h3>
          <p>Contrast ratio is the measure of difference between foreground (text) and background colors. Higher ratios mean better readability for people with visual impairments.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Why is large text treated differently?</h3>
          <p>Large text (18pt+) is easier to read even with lower contrast. WCAG allows 3:1 contrast for large text vs 4.5:1 for normal text.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How do I use this for my website?</h3>
          <p>Test your text and background color combinations to ensure they meet WCAG standards. Adjust colors if needed to improve accessibility.</p>
        </div>
      </div>
    </div>
  );
}
