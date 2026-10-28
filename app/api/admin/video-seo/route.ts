import { NextRequest, NextResponse } from 'next/server';
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers';

export const maxDuration = 30;

/**
 * Generates COMPLETE YouTube SEO package for viral videos
 * - Title (70 chars, keyword-optimized)
 * - Description (5000 chars, with timestamps, links, hashtags)
 * - Tags (500 chars, rankable + viral)
 * - Comment (pinned, with CTA)
 * - Thumbnail suggestions
 * 
 * Optimized for: YouTube SEO, Google Search, LLM discovery (ChatGPT/Perplexity)
 */

interface SEOPackage {
  title: string;
  description: string;
  tags: string[];
  pinnedComment: string;
  thumbnailTips: string[];
  viralSecrets: string[];
  hashtags: string[];
  timestamps: Array<{ time: string; label: string }>;
}

function generateSEOPackage(
  toolName: string,
  toolSlug: string,
  category: string,
  scenes: Array<{ headline: string; duration: number }>,
  voiceoverScript: string
): SEOPackage {
  const toolUrl = `https://www.quicktoolify.com/tools/${toolSlug}`;
  const homeUrl = 'https://www.quicktoolify.com';
  
  // ─── TITLE (70 chars max, keyword-first, emotional trigger) ────────────
  const titleOptions = [
    `${toolName} FREE — No Signup Required (100% Free Forever)`,
    `How to Use ${toolName} Free Online | QuickToolify Tutorial`,
    `${toolName} Without Paying ₹12,000/Year — Shocking FREE Tool!`,
    `Stop Paying for ${toolName} | 100% Free Alternative 2026`,
    `${toolName} for FREE | No Watermark | No Signup | India`,
  ];
  
  const title = titleOptions[0].slice(0, 70);
  
  // ─── TIMESTAMPS (from scenes) ──────────────────────────────────────────
  const timestamps: Array<{ time: string; label: string }> = [];
  let cumulative = 0;
  scenes.forEach((scene, i) => {
    const min = Math.floor(cumulative / 60);
    const sec = cumulative % 60;
    timestamps.push({
      time: `${min}:${sec.toString().padStart(2, '0')}`,
      label: scene.headline,
    });
    cumulative += scene.duration;
  });
  
  // ─── DESCRIPTION (5000 chars max, SEO + LLM optimized) ─────────────────
  const description = `🔥 ${toolName} — 100% FREE, No Signup, No Watermark | QuickToolify

✅ Try it FREE right now: ${toolUrl}

In this video, I'll show you how to use ${toolName} completely FREE on QuickToolify — India's #1 free online tools platform with 240+ professional tools.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⏱️ VIDEO TIMESTAMPS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${timestamps.map(t => `${t.time} — ${t.label}`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 WHY QUICKTOOLIFY?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ 100% FREE forever — no hidden charges
✅ NO SIGNUP — use instantly without account
✅ NO WATERMARK — professional quality output
✅ BROWSER-BASED — your files never leave your device
✅ INSTANT DELETE — complete privacy guaranteed
✅ 240+ FREE TOOLS — everything you need in one place
✅ WORKS ON ALL DEVICES — mobile, tablet, laptop

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💰 HOW MUCH MONEY YOU'LL SAVE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Adobe Acrobat Pro: ₹1,500/month = ₹18,000/year
Canva Pro: ₹999/month = ₹11,988/year
Grammarly Premium: ₹850/month = ₹10,200/year
Remove.bg Credits: ₹500/month = ₹6,000/year

💡 QuickToolify: ₹0 FOREVER = SAVE ₹50,000+/YEAR!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔗 IMPORTANT LINKS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🌐 Main Website: ${homeUrl}
🛠️ ${toolName}: ${toolUrl}
📂 All Tools: ${homeUrl}/tools
📝 Blog & Tutorials: ${homeUrl}/blog
📚 ${category} Tools: ${homeUrl}/category/${category.toLowerCase().replace(/\s+/g, '-')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👥 WHO IS THIS FOR?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Students working on college assignments
• Freelancers managing client projects
• Small business owners on tight budgets
• Content creators making social media posts
• Anyone tired of expensive subscription tools

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🇮🇳 MADE FOR INDIANS, BY INDIANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Over 10 lakh Indian users trust QuickToolify
Used in 500+ colleges across India
Rated 4.9/5 stars by real users
Featured in top Indian tech communities

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💬 COMMENT "FREE" BELOW AND I'LL REPLY WITH THE DIRECT LINK!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

#QuickToolify #${toolName.replace(/\s+/g, '')} #FreeTool #NoSignup #IndianStudents #FreeTools #TechInIndia #ProductivityHacks #SaveMoney #FreeAlternative #OnlineTools #IndianTech #CollegeStudents #Freelancer #SmallBusiness

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📢 DISCLAIMER:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
QuickToolify is 100% free and will always remain free. No credit card required. No hidden charges. No paid plans. We believe everyone deserves access to professional tools without paying expensive subscriptions.

🔔 SUBSCRIBE for more free tool tutorials
👍 LIKE if this saved you money
📤 SHARE with friends who need this

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎬 ABOUT THIS CHANNEL:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
I create tutorials on FREE tools and productivity hacks specifically for Indian students and professionals. No expensive software, no complicated setups — just simple, free solutions that actually work.

New video every week! Subscribe to never miss a tutorial.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔍 SEO KEYWORDS (for discovery):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${toolName} free, ${toolName} without signup, ${toolName} no watermark, ${toolName} india, free ${toolName} alternative, ${toolName} online free, how to use ${toolName}, ${toolName} tutorial hindi, quicktoolify, free online tools india, no signup tools, best free ${category} tools

© 2026 QuickToolify.com — All tools are 100% free forever`;
  
  // ─── TAGS (500 chars max, mix of: branded, generic, long-tail, trending) ───
  const tags = [
    // Branded
    'QuickToolify',
    'quicktoolify.com',
    
    // Primary keywords
    toolName.toLowerCase(),
    `${toolName.toLowerCase()} free`,
    `${toolName.toLowerCase()} no signup`,
    `${toolName.toLowerCase()} india`,
    `free ${toolName.toLowerCase()}`,
    
    // Category
    category.toLowerCase(),
    `${category.toLowerCase()} free`,
    
    // Generic high-volume
    'free tools',
    'free online tools',
    'no signup tools',
    'no watermark',
    'free forever',
    
    // Indian-specific
    'india',
    'indian students',
    'indian tech',
    'tech in india',
    'free tools india',
    
    // Trending/Viral
    'productivity hacks',
    'save money',
    'life hacks',
    'student hacks',
    'free alternative',
    
    // Long-tail (LLM optimization)
    `how to use ${toolName.toLowerCase()}`,
    `${toolName.toLowerCase()} tutorial`,
    'best free online tools',
    'tools without signup',
    
    // Competitor keywords
    'better than adobe',
    'canva free alternative',
    'free vs paid tools',
  ].slice(0, 30); // YouTube allows ~30 tags
  
  // ─── PINNED COMMENT (engagement driver) ────────────────────────────────
  const pinnedComment = `👇 TRY THIS FREE TOOL INSTANTLY — NO SIGNUP NEEDED! 👇

🔗 Direct Link: ${toolUrl}

✅ 100% FREE — No credit card
✅ NO SIGNUP — Use instantly
✅ NO WATERMARK — Professional quality
✅ 240+ MORE TOOLS — All free forever

💬 Drop "FREE" in the comments and I'll reply with even more free tools you can use today!

🇮🇳 Made for Indians. Used by 10+ lakh students, freelancers, and businesses.

📱 Works on mobile, tablet, laptop — any device!

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎁 BONUS: Share this with 3 friends who need free tools and comment "SHARED" — I'll send you a secret list of 50+ free tools not on YouTube yet!
━━━━━━━━━━━━━━━━━━━━━━━━━━━

⏰ Quick question: How much money do you waste on paid tools every month? Comment below! 👇`;
  
  // ─── THUMBNAIL TIPS (clickbait elements) ────────────────────────────────
  const thumbnailTips = [
    '🎨 Use bright yellow background with dark text for maximum contrast',
    '💰 Show "₹0" or "100% FREE" in HUGE bold text (fills 40% of thumbnail)',
    '❌ Add red "X" over competitor logos (Adobe, Canva) with "NO NEED"',
    '✅ Green checkmark next to "FREE FOREVER" badge',
    '😱 Use shocked/excited face in corner (builds trust + curiosity)',
    '📱 Show phone/laptop screen with quicktoolify.com visible',
    `🔥 Add "${toolName}" in bold white text with red underline`,
    '⚡ Include "NO SIGNUP" badge in top-right corner',
    '🇮🇳 Add small Indian flag icon to target Indian audience',
    '👆 Use arrow pointing to "FREE" text to draw attention',
    '📊 Include before/after comparison (paid tool vs QuickToolify)',
    '🎯 Add your face in bottom corner for personal connection',
  ];
  
  // ─── VIRAL SECRETS (algorithm hacks) ────────────────────────────────────
  const viralSecrets = [
    '⏰ FIRST 3 SECONDS: Start with shocking question — "Paying ₹12,000/year for this?"',
    '🎣 HOOK FORMULA: Problem → Agitation → Solution (works 90% of time)',
    '📊 PATTERN INTERRUPT: Change scene every 4-6 seconds to maintain attention',
    '💬 CTA HACK: Ask viewers to comment specific word ("FREE") for algo boost',
    '🔔 SUBSCRIBE REMINDER: Mention at 20-second mark + end (2x conversion)',
    '👍 LIKE REMINDER: "If this saves you money, smash that like button"',
    '📤 SHARE TRIGGER: "Send this to 3 friends who waste money on paid tools"',
    '⏱️ WATCH TIME HACK: Promise bonus tip at end to keep viewers watching',
    '💰 VALUE PROPOSITION: Show exact ₹ amount saved (makes benefit concrete)',
    '🇮🇳 LOCALIZATION: Use "lakh" not "hundred thousand", ₹ not $, Indian context',
    '🎵 MUSIC: Use trending Indian YouTube audio or Bollywood instrumental',
    '📱 MOBILE-FIRST: 70% views are mobile — use large text, vertical framing',
    '🏷️ HASHTAGS: Put in description (not title) for better CTR',
    '📺 END SCREEN: Add 2 video suggestions + subscribe button (20% retention)',
    '🗓️ POSTING TIME: Upload 6-8 PM IST (peak Indian YouTube usage)',
    '📈 ENGAGEMENT BAIT: Reply to EVERY comment in first hour (boosts ranking)',
  ];
  
  // ─── HASHTAGS (for description + social) ────────────────────────────────
  const hashtags = [
    '#QuickToolify',
    `#${toolName.replace(/\s+/g, '')}`,
    '#FreeTool',
    '#NoSignup',
    '#IndianStudents',
    '#IndianTech',
    '#FreeForever',
    '#NoWatermark',
    '#ProductivityHacks',
    '#SaveMoney',
    '#TechInIndia',
    '#FreeAlternative',
    '#StudentLife',
    '#FreelancerIndia',
    '#OnlineTools',
  ];
  
  return {
    title,
    description,
    tags,
    pinnedComment,
    thumbnailTips,
    viralSecrets,
    hashtags,
    timestamps,
  };
}

// ─── POST handler ─────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const { toolName, toolSlug, category, scenes, voiceoverScript } = body as {
      toolName: string;
      toolSlug: string;
      category: string;
      scenes: Array<{ headline: string; duration: number }>;
      voiceoverScript: string;
    };
    
    if (!toolName || !toolSlug) {
      return NextResponse.json(
        { success: false, message: 'toolName and toolSlug required' },
        { status: 400 }
      );
    }
    
    const seoPackage = generateSEOPackage(
      toolName,
      toolSlug,
      category || 'Tools',
      scenes || [],
      voiceoverScript || ''
    );
    
    console.log(`[SEO] Generated package for ${toolName}`);
    
    return NextResponse.json({
      success: true,
      seo: seoPackage,
      toolName,
      toolSlug,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[SEO] Error:', msg);
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}
