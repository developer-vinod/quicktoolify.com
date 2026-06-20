import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import RandomEmojiPickerClient from "@/components/RandomEmojiPickerClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Random Emoji Picker - Pick Random Emojis",
  description: "Pick random emojis instantly. Generate random emoji sets for creative projects, social media, and decorations.",
  keywords: "random emoji picker, emoji generator, random emojis, emoji selector",
  openGraph: {
    title: "Random Emoji Picker - Pick Random Emojis",
    description: "Instantly pick random emojis for any creative project.",
    type: "website",
  },
};

export default function RandomEmojiPicker() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Random Emoji Picker" 
        subtitle="Pick random emojis"
        description="Generate random emoji sets from hundreds of available emojis"
        category="Random Tools"
        categorySlug="random-tools"
        iconBg="#f5e6ff"
        iconColor="#a855f7"
        slug="random-emoji-picker"
      />
        <SimpleAdSlots position="top" />
      
      <RandomEmojiPickerClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Pick random emojis instantly</li>
          <li>✓ Choose quantity (1-50 emojis)</li>
          <li>✓ Hundreds of emojis available</li>
          <li>✓ Copy individual or all emojis</li>
          <li>✓ Perfect for social media</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>How many emojis are available?</h3>
          <p>The picker includes 100+ popular emojis from emoticons to animals, food, and objects. New emojis are added regularly.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I copy emojis?</h3>
          <p>Yes! Click on any emoji to copy it individually, or use "Copy All Emojis" to copy the entire set at once.</p>
        </div>

        <div className="jf-faq-item">
          <h3>What can I use these emojis for?</h3>
          <p>Random emojis are great for social media posts, decorations, creative projects, random team building, and adding fun to text.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I control which emojis are selected?</h3>
          <p>The selection is completely random. Simply click "Pick Random Emojis" again to get a different set.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How many emojis can I pick at once?</h3>
          <p>You can pick up to 50 emojis in a single batch. Great for creating emoji decorations or palettes.</p>
        </div>
      </div>
    </div>
  );
}
