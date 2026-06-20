import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import RandomColorGeneratorClient from "@/components/RandomColorGeneratorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Random Color Generator - Generate Random Colors",
  description: "Generate random colors instantly. Get random HEX, RGB colors for design, web development & more. Download CSS palette.",
  keywords: "random color generator, color generator, random hex colors, random rgb colors",
  openGraph: {
    title: "Random Color Generator - Generate Random Colors",
    description: "Instantly generate random colors for design and development.",
    type: "website",
  },
};

export default function RandomColorGenerator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Random Color Generator" 
        subtitle="Generate random colors"
        description="Generate unlimited random colors in HEX and RGB formats"
        category="Random Tools"
        categorySlug="random-tools"
        iconBg="#f5e6ff"
        iconColor="#a855f7"
        slug="random-color-generator"
      />
        <SimpleAdSlots position="top" />
      
      <RandomColorGeneratorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Generate unlimited random colors</li>
          <li>✓ HEX and RGB color formats</li>
          <li>✓ Bulk color generation (up to 50)</li>
          <li>✓ Download as CSS variables</li>
          <li>✓ Copy colors to clipboard</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What color formats are supported?</h3>
          <p>The generator supports HEX format (e.g., #FF5733) and can display RGB equivalents. Each color is guaranteed to be unique and random.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I download the colors?</h3>
          <p>Yes! You can download generated colors as a CSS file with color variables. Perfect for web design projects.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How many colors can I generate at once?</h3>
          <p>You can generate up to 50 random colors in a single batch. Each color is completely random.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Are the colors truly random?</h3>
          <p>Yes, colors are generated using JavaScript's Math.random() function, providing pseudo-random color selection across the color spectrum.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I copy individual colors?</h3>
          <p>Absolutely! Click on any color or its HEX value to copy it to your clipboard instantly.</p>
        </div>
      </div>
    </div>
  );
}
