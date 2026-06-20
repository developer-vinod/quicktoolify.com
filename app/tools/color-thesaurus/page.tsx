import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import ColorThesaurusClient from "@/components/ColorThesaurusClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Color Thesaurus - Find Similar Colors",
  description: "Find similar color shades, tints, and variations. Explore color families and get recommendations for complementary colors.",
  keywords: "color thesaurus, similar colors, color shades, tints, color families, color variations",
  openGraph: {
    title: "Color Thesaurus - Find Similar Colors",
    description: "Discover similar colors and explore color families.",
    type: "website",
  },
};

export default function ColorThesaurus() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Color Thesaurus" 
        subtitle="Find similar colors"
        description="Find similar colors, shades, tints, and explore color families"
        category="Color Tools"
        categorySlug="color-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="color-thesaurus"
      />
        <SimpleAdSlots position="top" />
      
      <ColorThesaurusClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Find similar color shades</li>
          <li>✓ Generate tints (lighter variations)</li>
          <li>✓ Generate shades (darker variations)</li>
          <li>✓ Explore color families</li>
          <li>✓ Get suggested color combinations</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What's the difference between tint and shade?</h3>
          <p>A tint is created by adding white to a color (making it lighter). A shade is created by adding black to a color (making it darker).</p>
        </div>

        <div className="jf-faq-item">
          <h3>How do I use a color thesaurus?</h3>
          <p>Input any HEX color and discover related colors that work well with it. Use these variations to create cohesive color palettes for your designs.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What are color families?</h3>
          <p>Color families are groups of related colors that share similar hue characteristics. For example, all blue colors are in the blue color family.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I use this for branding?</h3>
          <p>Yes! Use the color thesaurus to develop brand color palettes with primary and secondary colors. Tints and shades help maintain brand consistency.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How are similar colors determined?</h3>
          <p>Similar colors are determined by proximity in hue space and similarity in saturation and brightness. The tool uses color science algorithms to find the best matches.</p>
        </div>
      </div>
    </div>
  );
}
