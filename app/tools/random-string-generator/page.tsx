import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import RandomStringGeneratorClient from "@/components/RandomStringGeneratorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Random String Generator - Generate Random Strings",
  description: "Generate random strings with letters, numbers, and special characters. Perfect for passwords, IDs, tokens, and testing.",
  keywords: "random string generator, random character generator, password generator, random ID generator",
  openGraph: {
    title: "Random String Generator - Generate Random Strings",
    description: "Generate random strings for passwords, testing, and IDs.",
    type: "website",
  },
};

export default function RandomStringGenerator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Random String Generator" 
        subtitle="Generate random strings"
        description="Create random strings with customizable length and character types"
        category="Random Tools"
        categorySlug="random-tools"
        iconBg="#f5e6ff"
        iconColor="#a855f7"
        slug="random-string-generator"
      />
        <SimpleAdSlots position="top" />
      
      <RandomStringGeneratorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Customize string length (8-128 characters)</li>
          <li>✓ Include uppercase and lowercase letters</li>
          <li>✓ Optional numbers and special characters</li>
          <li>✓ Generate 5 strings at once</li>
          <li>✓ Copy individual strings easily</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What can I use random strings for?</h3>
          <p>Random strings are useful for passwords, API tokens, session IDs, test data generation, encryption keys, and security applications.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How secure are these strings?</h3>
          <p>Strings are generated using JavaScript's Math.random(). For maximum security, use cryptographic methods for security-critical applications.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I customize the character set?</h3>
          <p>Yes! You can toggle numbers and special characters on/off. Adjust length from 8 to 128 characters as needed.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How many strings do I get?</h3>
          <p>The generator creates 5 random strings each time. You can regenerate as many times as needed.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I copy strings easily?</h3>
          <p>Absolutely! Each string has a dedicated copy button. Click to instantly copy to your clipboard.</p>
        </div>
      </div>
    </div>
  );
}
