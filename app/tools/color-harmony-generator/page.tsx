import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import ColorHarmonyGeneratorClient from "@/components/ColorHarmonyGeneratorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Color Harmony Generator - Generate Color Schemes",
  description: "Generate beautiful color harmonies using color theory. Create complementary, analogous, triadic, and tetradic color schemes instantly.",
  keywords: "color harmony, color scheme generator, complementary colors, analogous colors, triadic colors, color theory",
  openGraph: {
    title: "Color Harmony Generator - Generate Color Schemes",
    description: "Create stunning color harmonies based on color theory principles.",
    type: "website",
  },
};

export default function ColorHarmonyGenerator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Color Harmony Generator" 
        subtitle="Generate color harmonies"
        description="Generate beautiful color harmonies and color schemes based on color theory"
        category="Color Tools"
        categorySlug="color-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="color-harmony-generator"
      />
        <SimpleAdSlots position="top" />
      
      <ColorHarmonyGeneratorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Generate 4 harmony types</li>
          <li>✓ Real-time color scheme preview</li>
          <li>✓ Copy HEX colors individually</li>
          <li>✓ Export color palette as JSON</li>
          <li>✓ Based on color theory principles</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What's the difference between color harmony types?</h3>
          <p>Complementary: opposite colors on the color wheel. Analogous: adjacent colors. Triadic: 3 colors equally spaced. Tetradic: 4 colors in a rectangular pattern.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How can I use these color harmonies?</h3>
          <p>Use them in web design, branding, interior design, illustration, and any project where you need a cohesive color palette.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I modify the generated colors?</h3>
          <p>Yes, you can input any base color as HEX code and the generator will create harmonies based on that color.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What is color theory?</h3>
          <p>Color theory is the science behind color relationships and how colors work together visually. Harmonies follow mathematical patterns on the color wheel.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Are these colors psychologically proven?</h3>
          <p>These harmonies follow color wheel principles that have been used in art and design for centuries. They create visually pleasing and balanced combinations.</p>
        </div>
      </div>
    </div>
  );
}
