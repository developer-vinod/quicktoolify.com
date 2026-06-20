import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import ColorBlindSimulatorClient from "@/components/ColorBlindSimulatorClient";
import SimpleAdSlots from "@/components/SimpleAdSlots";
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Color Blind Simulator - Simulate Color Blindness",
  description: "Simulate how people with color blindness see colors. Test your design with Protanopia, Deuteranopia, Tritanopia, and Achromatopsia color blindness types.",
  keywords: "color blind simulator, color blindness, protanopia, deuteranopia, accessibility, color vision deficiency",
  openGraph: {
    title: "Color Blind Simulator - Simulate Color Blindness",
    description: "Instantly simulate different types of color blindness to check if your designs are accessible.",
    type: "website",
  },
};

export default function ColorBlindSimulator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Color Blind Simulator" 
        subtitle="Simulate color blindness vision"
        description="Simulate how people with different types of color blindness see colors"
        category="Color Tools"
        categorySlug="color-tools"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
        slug="color-blind-simulator"
      />
        <SimpleAdSlots position="top" />
      
      <ColorBlindSimulatorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Simulate 4 types of color blindness</li>
          <li>✓ Real-time preview of color changes</li>
          <li>✓ Copy HEX code for simulated colors</li>
          <li>✓ Test accessibility of your designs</li>
          <li>✓ Supports full HEX color range</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What types of color blindness can I simulate?</h3>
          <p>We support 4 types: Protanopia (red-blind), Deuteranopia (green-blind), Tritanopia (blue-yellow blind), and Achromatopsia (complete color blindness).</p>
        </div>

        <div className="jf-faq-item">
          <h3>Why is color blindness accessibility important?</h3>


          <p>Approximately 1 in 12 men and 1 in 200 women have color blindness. Testing your designs helps ensure they're accessible to everyone.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How does the color simulation work?</h3>
          <p>It uses mathematical algorithms to transform RGB values based on the specific type of color blindness, simulating how people with that condition would perceive the color.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I use this for web design accessibility?</h3>
          <p>Yes! Use this tool to test your website color schemes, buttons, charts, and other design elements for color blindness accessibility.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What's the difference between the color blindness types?</h3>
          <p>Protanopia affects red perception, Deuteranopia affects green, Tritanopia affects blue-yellow, and Achromatopsia means seeing only grayscale.</p>
        </div>
      </div>
    </div>
  );
}
