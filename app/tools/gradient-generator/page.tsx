import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import GradientGeneratorClient from "@/components/GradientGeneratorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Gradient Generator - Create CSS Gradients",
  description: "Create beautiful linear gradients with custom colors and angles. Generate CSS code ready to use in your projects.",
  keywords: "gradient generator, CSS gradient, linear gradient, color gradient, gradient creator",
  openGraph: {
    title: "Gradient Generator - Create CSS Gradients",
    description: "Generate beautiful CSS gradients with custom colors and directions.",
    type: "website",
  },
};

export default function GradientGenerator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Gradient Generator" 
        subtitle="Create CSS gradients"
        description="Create stunning CSS gradients with custom colors and directions"
        category="Color Tools"
        categorySlug="color-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="gradient-generator"
      />
        <SimpleAdSlots position="top" />
      
      <GradientGeneratorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Create linear gradients</li>
          <li>✓ Adjust gradient direction (0-360°)</li>
          <li>✓ Add multiple color stops</li>
          <li>✓ Copy CSS code to clipboard</li>
          <li>✓ Real-time preview</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What is a CSS gradient?</h3>
          <p>A CSS gradient is a smooth color transition between two or more colors. It can be used as a background, making designs more visually appealing.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I use gradients in all browsers?</h3>
          <p>Yes, CSS gradients are well-supported in all modern browsers (Chrome, Firefox, Safari, Edge). The generated code is compatible with all modern browsers.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How do I apply the gradient to my website?</h3>
          <p>Copy the generated CSS code and apply it to any element's background property. For example: background: linear-gradient(...);</p>
        </div>

        <div className="jf-faq-item">
          <h3>What does the angle parameter do?</h3>
          <p>The angle controls the direction of the gradient. 0° is top-to-bottom, 90° is left-to-right, 180° is bottom-to-top, etc.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I add more than 2 colors?</h3>
          <p>Yes, but this tool generates standard 2-color gradients. You can manually edit the CSS to add more color stops if needed.</p>
        </div>
      </div>
    </div>
  );
}
