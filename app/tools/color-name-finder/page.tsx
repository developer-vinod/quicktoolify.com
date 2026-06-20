import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import ColorNameFinderClient from "@/components/ColorNameFinderClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Color Name Finder - Find Color Names",
  description: "Find the name of any color by HEX code. Search colors by name and discover similar color names instantly.",
  keywords: "color name finder, hex to color name, color search, color database, color naming",
  openGraph: {
    title: "Color Name Finder - Find Color Names",
    description: "Instantly find the name of any color or search by color name.",
    type: "website",
  },
};

export default function ColorNameFinder() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Color Name Finder" 
        subtitle="Find color names by hex code"
        description="Find the name of any color by HEX code or search colors by name"
        category="Color Tools"
        categorySlug="color-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="color-name-finder"
      />
        <SimpleAdSlots position="top" />
      
      <ColorNameFinderClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Convert HEX to color name</li>
          <li>✓ Search colors by name</li>
          <li>✓ Access to 1000+ color names</li>
          <li>✓ Find similar color names</li>
          <li>✓ Copy HEX codes easily</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>How many colors are in the database?</h3>
          <p>Our database contains over 1000 named colors, including common names like "Red", "Blue", and creative names like "Sky Blue", "Coral", and "Lavender".</p>
        </div>

        <div className="jf-faq-item">
          <h3>What if a color doesn't have an exact match?</h3>
          <p>We find the closest matching color name using similarity algorithms. This helps you discover the most similar named color to any HEX value.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I search for colors by name?</h3>
          <p>Yes! Type a color name like "blue" or "skyblue" and the tool will show you matching colors with their HEX codes.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Where do these color names come from?</h3>
          <p>The database includes colors from CSS color names, web standards, design systems, and common color naming conventions used in design.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is this tool useful for designers and developers?</h3>
          <p>Absolutely! Designers use it to name colors in their palettes, and developers use it to find standard color names for their projects.</p>
        </div>
      </div>
    </div>
  );
}
