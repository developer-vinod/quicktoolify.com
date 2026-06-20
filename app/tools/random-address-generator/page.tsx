import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import RandomAddressGeneratorClient from "@/components/RandomAddressGeneratorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Random Address Generator - Generate Fake Addresses",
  description: "Generate random fake addresses for testing, development, and dummy data. Realistic address formats worldwide.",
  keywords: "random address generator, fake address generator, dummy address, test data generator",
  openGraph: {
    title: "Random Address Generator - Generate Fake Addresses",
    description: "Generate random fake addresses for testing and development.",
    type: "website",
  },
};

export default function RandomAddressGenerator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Random Address Generator" 
        subtitle="Generate fake addresses"
        description="Create realistic random addresses for testing, development, and lorem ipsum purposes"
        category="Random Tools"
        categorySlug="random-tools"
        iconBg="#f5e6ff"
        iconColor="#a855f7"
        slug="random-address-generator"
      />
        <SimpleAdSlots position="top" />
      
      <RandomAddressGeneratorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Generate random addresses instantly</li>
          <li>✓ Realistic address formats</li>
          <li>✓ Include street, city, state, ZIP</li>
          <li>✓ Multiple countries supported</li>
          <li>✓ Perfect for testing and development</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What are these addresses for?</h3>
          <p>These random addresses are perfect for software testing, form validation, creating dummy databases, UI/UX testing, and development without using real data.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Are these real addresses?</h3>
          <p>No, these are randomly generated fictional addresses. Some may coincidentally match real addresses, but they are intended for testing purposes only.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Which countries are supported?</h3>
          <p>The generator supports multiple countries including USA, Canada, UK, Australia, Germany, France, Japan, Brazil, Mexico, and India.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I download addresses in bulk?</h3>
          <p>You can generate multiple addresses (up to 50 at once) and copy them individually or use them for batch testing.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Are the ZIP codes valid?</h3>
          <p>ZIP codes are randomly generated numbers in proper format. They are not validated against real postal systems.</p>
        </div>
      </div>
    </div>
  );
}
