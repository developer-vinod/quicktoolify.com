import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import RandomQuoteGeneratorClient from "@/components/RandomQuoteGeneratorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Random Quote Generator - Get Inspirational Quotes",
  description: "Get inspiring and motivational quotes randomly. Perfect for daily inspiration, social media, or creative projects.",
  keywords: "random quote generator, inspirational quotes, motivational quotes, quote of the day",
  openGraph: {
    title: "Random Quote Generator - Get Inspirational Quotes",
    description: "Get random inspirational quotes for daily motivation.",
    type: "website",
  },
};

export default function RandomQuoteGenerator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Random Quote Generator" 
        subtitle="Get inspirational quotes"
        description="Generate random famous and motivational quotes from renowned authors"
        category="Random Tools"
        categorySlug="random-tools"
        iconBg="#f5e6ff"
        iconColor="#a855f7"
        slug="random-quote-generator"
      />
        <SimpleAdSlots position="top" />
      
      <RandomQuoteGeneratorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Get random inspirational quotes</li>
          <li>✓ Famous authors and thinkers</li>
          <li>✓ Copy quotes to clipboard</li>
          <li>✓ Share quotes on social media</li>
          <li>✓ Daily inspiration source</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>Who are these quotes from?</h3>
          <p>Quotes are from famous philosophers, authors, entrepreneurs, and thought leaders including Steve Jobs, Eleanor Roosevelt, John Lennon, and more.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How many quotes are in the database?</h3>
          <p>We have a curated collection of inspiring quotes. New quotes are added regularly to keep content fresh.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I use these quotes elsewhere?</h3>
          <p>Yes! You can copy, share, and use quotes in your projects, social media, writing, or presentations.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Is there a specific theme to the quotes?</h3>
          <p>Quotes focus on inspiration, motivation, success, perseverance, and personal growth to encourage positive thinking.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I request specific types of quotes?</h3>
          <p>Currently, quotes are randomly selected from our curated database. More themed collections are coming soon!</p>
        </div>
      </div>
    </div>
  );
}
