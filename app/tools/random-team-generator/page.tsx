import { Metadata } from "next";
import ToolHeader from "@/components/ToolHeader";
import RandomTeamGeneratorClient from "@/components/RandomTeamGeneratorClient";
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: "Random Team Generator - Create Random Teams",
  description: "Randomly divide people into teams. Perfect for group projects, sports, games, and team building activities.",
  keywords: "random team generator, team builder, random group generator, divide into teams",
  openGraph: {
    title: "Random Team Generator - Create Random Teams",
    description: "Instantly create random teams for any project or activity.",
    type: "website",
  },
};

export default function RandomTeamGenerator() {
  return (
    <div className="jf-wrapper">
      <ToolHeader 
        title="Random Team Generator" 
        subtitle="Create random teams"
        description="Randomly generate teams with customizable size and count"
        category="Random Tools"
        categorySlug="random-tools"
        iconBg="#f5e6ff"
        iconColor="#a855f7"
        slug="random-team-generator"
      />
        <SimpleAdSlots position="top" />
      
      <RandomTeamGeneratorClient />

      <div className="jf-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Create random teams instantly</li>
          <li>✓ Customize team size</li>
          <li>✓ Set number of teams</li>
          <li>✓ Pre-loaded member names</li>
          <li>✓ Copy team assignments</li>
        </ul>
      </div>

      <div className="jf-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="jf-faq-item">
          <h3>What can I use this for?</h3>
          <p>Perfect for school group projects, sports team assignment, game divisions, team building exercises, workplace team creation, and random pair assignments.</p>
        </div>

        <div className="jf-faq-item">
          <h3>How many people can I use?</h3>
          <p>We have a pool of 40+ pre-loaded names. You can create teams by adjusting team size and number of teams that fit within this pool.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I customize team members?</h3>
          <p>Currently, teams are generated from a preset list. Customizable member input is coming in future updates!</p>
        </div>

        <div className="jf-faq-item">
          <h3>What if teams don't divide evenly?</h3>
          <p>The generator creates equal-sized teams. Adjust team size and number of teams to fit your group perfectly.</p>
        </div>

        <div className="jf-faq-item">
          <h3>Can I copy the team assignments?</h3>
          <p>Yes! Use the "Copy Teams" button to copy all team assignments in a readable format.</p>
        </div>
      </div>
    </div>
  );
}
