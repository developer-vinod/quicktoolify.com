import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 60;

// ─── Groq API call (primary — free, fast, no quota issues) ───────────────────
async function callGroq(prompt: string): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error('GROQ_API_KEY not configured');

  // Try best models in order: llama-3.3-70b → llama-3.1-8b → mixtral
  const models = [
    'llama-3.3-70b-versatile',
    'llama-3.1-8b-instant',
    'mixtral-8x7b-32768',
  ];

  for (const model of models) {
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.8,
          max_tokens: 4096,
          response_format: { type: 'json_object' }, // force JSON output
        }),
        signal: AbortSignal.timeout(30000),
      });

      if (res.status === 429) {
        console.warn(`[VideoGen] Groq model ${model} rate limited, trying next`);
        continue;
      }
      if (!res.ok) {
        const err = await res.text().catch(() => '');
        console.warn(`[VideoGen] Groq ${model} error ${res.status}: ${err.slice(0, 100)}`);
        continue;
      }

      const data = await res.json() as {
        choices?: Array<{ message?: { content?: string } }>;
        error?: { message: string };
      };

      if (data.error) { console.warn(`[VideoGen] Groq error: ${data.error.message}`); continue; }

      const text = data.choices?.[0]?.message?.content;
      if (text) {
        console.log(`[VideoGen] Groq success with model: ${model}`);
        return text;
      }
    } catch (err) {
      console.warn(`[VideoGen] Groq ${model} fetch error: ${err instanceof Error ? err.message : err}`);
      continue;
    }
  }
  throw new Error('All Groq models failed');
}

// ─── Gemini fallback (uses existing 30-key rotation) ─────────────────────────
function getGeminiKeys(): string[] {
  const keys: string[] = [];
  const primary = process.env.GOOGLE_GEMINI_API_KEY;
  if (primary?.trim()) keys.push(primary.trim());
  for (let i = 1; i <= 30; i++) {
    const key = process.env[`GOOGLE_API_KEY_${i}`];
    if (key?.trim()) keys.push(key.trim());
  }
  return keys;
}

async function callGeminiFallback(prompt: string): Promise<string> {
  const keys = getGeminiKeys();
  if (!keys.length) throw new Error('No Gemini keys configured for fallback');

  const endpoint = (key: string) =>
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`;

  const body = JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.8, maxOutputTokens: 4096 },
  });

  for (let i = 0; i < keys.length; i++) {
    try {
      const res = await fetch(endpoint(keys[i]), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        signal: AbortSignal.timeout(55000),
      });
      if (res.status === 429) continue;
      if (!res.ok) continue;
      const data = await res.json() as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        console.log(`[VideoGen] Gemini fallback success with key #${i + 1}`);
        return text;
      }
    } catch { continue; }
  }
  throw new Error('All Gemini fallback keys exhausted');
}

// ─── Main AI call: Groq first, Gemini fallback ────────────────────────────────
async function generateScript(prompt: string): Promise<string> {
  try {
    return await callGroq(prompt);
  } catch (groqErr) {
    console.warn(`[VideoGen] Groq failed (${groqErr instanceof Error ? groqErr.message : groqErr}), trying Gemini fallback...`);
    return await callGeminiFallback(prompt);
  }
}

// ─── Pexels video search ──────────────────────────────────────────────────────
async function fetchPexelsVideos(query: string, count = 5): Promise<string[]> {
  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey) return [];
  try {
    const res = await fetch(
      `https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=${count}&orientation=landscape`,
      { headers: { Authorization: apiKey }, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return [];
    const data = await res.json() as {
      videos?: Array<{ video_files?: Array<{ link: string; quality: string; width: number }> }>;
    };
    const urls: string[] = [];
    for (const vid of data.videos || []) {
      const hd = vid.video_files?.find(f => f.quality === 'hd' && f.width <= 1280);
      const sd = vid.video_files?.find(f => f.quality === 'sd');
      const file = hd || sd;
      if (file?.link) urls.push(file.link);
    }
    return urls;
  } catch { return []; }
}

// ─── Prompt ───────────────────────────────────────────────────────────────────
function buildPrompt(topic: string, toolName: string, toolSlug: string): string {
  return `You are an EXPERT viral video scriptwriter specializing in Indian English content for YouTube Shorts, Instagram Reels, and TikTok.

Create a HIGHLY ENGAGING 60-second video script for QuickToolify (quicktoolify.com) — India's #1 free online tools platform with 240+ tools.

TOPIC: "${topic}"
TOOL: "${toolName}" (https://www.quicktoolify.com/tools/${toolSlug})
TARGET: Indian students, freelancers, small business owners aged 18-35

═══════════════════════════════════════════════════════════════
🎯 SCRIPT FORMULA — MUST FOLLOW THIS EXACT PATTERN:
═══════════════════════════════════════════════════════════════

Scene 1 (HOOK) — 0:00-0:04 (4 sec)
→ Open with SHOCKING QUESTION or BIG NUMBER
→ Examples: "Paying ₹500/month for ${topic}?", "Did you know 90% of Indians waste money on this?"
→ Make viewer think: "Wait, what? Let me watch!"

Scene 2 (PROBLEM) — 0:04-0:10 (6 sec) 
→ Show PAIN: "Adobe charges ₹1,500/month", "Canva Pro is ₹999/month", "Smallpdf costs ₹800/month"
→ Build FRUSTRATION: "That's ₹10,000+ per year just for basic tools!"
→ Relatable for Indian budget

Scene 3 (AGITATION) — 0:10-0:16 (6 sec)
→ Twist the knife: "And they ask for credit card, show watermarks, and limit your downloads"
→ Pattern interrupt: "There's a SECRET most people don't know..."

Scene 4 (SOLUTION) — 0:16-0:25 (9 sec)
→ REVEAL: "QuickToolify gives you 240+ professional tools"
→ Key benefits in rhythm: "Zero rupees • Zero signup • Zero watermarks • Zero limits"
→ Power phrase: "Everything runs in YOUR browser — your files never leave your device"

Scene 5 (PROOF) — 0:25-0:35 (10 sec)
→ Social proof with INDIAN context: "Over 10 lakh Indian users trust QuickToolify"
→ Stats: "Students saving ₹12,000/year", "Rated 4.9 stars", "Used in 500+ colleges"
→ Specific use case: "Perfect for college assignments, freelance projects, small business"

Scene 6 (DEMO) — 0:35-0:48 (13 sec)
→ Ultra-simple 3 steps: "1. Visit quicktoolify.com 2. Click ${toolName} 3. Done in 30 seconds"
→ Emphasize SPEED: "No account creation, no OTP, no payment — just instant results"
→ Show time saved: "What takes 10 minutes elsewhere takes 30 seconds here"

Scene 7 (CTA) — 0:48-0:60 (12 sec)
→ URGENCY: "Stop wasting money and time"
→ Clear action: "Open quicktoolify.com right now"
→ Reminder: "240+ free tools waiting for you"
→ Final hook: "Comment 'FREE' and I'll reply with the direct link"
→ End strong: "No credit card. No signup. 100% free forever."

═══════════════════════════════════════════════════════════════
📝 VOICEOVER SCRIPT RULES:
═══════════════════════════════════════════════════════════════
- Write for INDIAN MALE VOICE (warm, confident, friendly tone)
- Use conversational Hindi-English mix words: "bilkul free", "ekdum easy", "bas 30 seconds"
- Include rhetorical questions: "Soch rahe ho kya?", "Surprised?"
- Add enthusiasm markers: "Trust me", "Believe it or not", "This is insane"
- Use Indian price context: Always show ₹ (rupees), reference "lakh" not "hundred thousand"
- Create curiosity gaps: "But wait, there's more", "Here's the best part"
- Max 200 words (for 60 seconds at natural pace)

═══════════════════════════════════════════════════════════════
✅ MUST RETURN THIS EXACT JSON STRUCTURE:
═══════════════════════════════════════════════════════════════
{
  "videoTitle": "Clickbait title under 60 chars with ${topic}",
  "targetAudience": "Indian students, freelancers, content creators",
  "totalDuration": 60,
  "backgroundTheme": "purple-blue",
  "musicMood": "energetic",
  "scenes": [
    { "id": 1, "duration": 4,  "type": "hook",         "headline": "Shocking question or stat",          "subtext": "Creates instant curiosity",                "bodyText": "",                                                                              "animation": "zoom-in",    "emojiAccent": "😱", "bgVariant": "dark",  "cta": false },
    { "id": 2, "duration": 6,  "type": "problem",      "headline": "The Real Cost",                      "subtext": "Show paid tool prices in rupees",          "bodyText": "• Adobe: ₹1,500/mo\\n• Canva Pro: ₹999/mo\\n• Others: ₹800+/mo",              "animation": "slide-left", "emojiAccent": "💸", "bgVariant": "light", "cta": false },
    { "id": 3, "duration": 6,  "type": "agitation",    "headline": "Plus Hidden Costs",                  "subtext": "Watermarks, limits, credit card needed",   "bodyText": "= ₹12,000+ wasted per year",                                                    "animation": "shake",      "emojiAccent": "😤", "bgVariant": "dark",  "cta": false },
    { "id": 4, "duration": 9,  "type": "solution",     "headline": "QuickToolify = ₹0",                  "subtext": "240+ tools. Completely free. Forever.",    "bodyText": "✅ No signup\\n✅ No watermark\\n✅ No limits\\n✅ Browser-based (safe)",         "animation": "slide-right","emojiAccent": "🎉", "bgVariant": "brand", "cta": false },
    { "id": 5, "duration": 10, "type": "social-proof", "headline": "10 Lakh+ Indians Use It",            "subtext": "Students • Freelancers • Businesses",      "bodyText": "★★★★★ 4.9/5 rating\\n500+ colleges\\nSave ₹12,000/year",                       "animation": "zoom-in",    "emojiAccent": "🇮🇳", "bgVariant": "light", "cta": false },
    { "id": 6, "duration": 13, "type": "demo",         "headline": "3 Steps. 30 Seconds.",               "subtext": "Faster than any paid tool",                "bodyText": "1️⃣ quicktoolify.com\\n2️⃣ Pick tool\\n3️⃣ Done!",                                "animation": "fade-up",    "emojiAccent": "⚡", "bgVariant": "dark",  "cta": false },
    { "id": 7, "duration": 12, "type": "cta",          "headline": "Try FREE Now",                       "subtext": "quicktoolify.com — No credit card",        "bodyText": "Comment 'FREE' for link\\n240+ tools waiting",                                  "animation": "pulse",      "emojiAccent": "👇", "bgVariant": "cta",   "cta": true  }
  ],
  "voiceoverScript": "Write a 200-word script in CONVERSATIONAL INDIAN ENGLISH. Use warm, friendly male voice tone. Include: rhetorical questions, Hindi-English mix (bilkul free, ekdum easy), ₹ prices, enthusiasm (Trust me, Surprised?), curiosity gaps (But wait). Make it feel like talking to a friend who's sharing a life hack. Specific to ${topic}.",
  "hashtags": ["#QuickToolify", "#FreeTool", "#IndianStudents", "#${topic.replace(/\s+/g, '')}", "#NoSignup", "#FreeForever", "#TechInIndia"],
  "searchKeyword": "indian student working laptop technology ${topic}"
}

CRITICAL: All text MUST be customized for "${topic}". Use Indian context (₹, lakh, colleges). Make it VIRAL — shocking hook + emotional story + clear CTA. Return ONLY the JSON.`;
}

// ─── POST handler ─────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { topic, toolName, toolSlug } = body as {
      topic: string;
      toolName?: string;
      toolSlug?: string;
    };

    if (!topic?.trim()) {
      return NextResponse.json({ success: false, message: 'topic is required' }, { status: 400 });
    }

    const resolvedToolName = toolName || topic;
    const resolvedSlug = toolSlug || topic.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    console.log(`[VideoGen] Generating script for: "${topic}" (Groq primary, Gemini fallback)`);

    // 1. Generate script — Groq first, Gemini fallback
    const raw = await generateScript(buildPrompt(topic, resolvedToolName, resolvedSlug));

    // 2. Parse JSON — strip markdown fences if present
    const stripped = raw
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```\s*$/i, '')
      .trim();

    let script: Record<string, unknown>;
    try {
      script = JSON.parse(stripped);
    } catch {
      const match = stripped.match(/\{[\s\S]*\}/);
      if (!match) throw new Error('No valid JSON in AI response');
      script = JSON.parse(match[0]);
    }

    // 3. Fetch Pexels video clips
    const searchQuery = (script.searchKeyword as string) || `${topic} technology productivity`;
    const videoClips = await fetchPexelsVideos(searchQuery, 6);

    console.log(`[VideoGen] Done — ${(script.scenes as unknown[])?.length || 0} scenes | ${videoClips.length} Pexels clips`);

    return NextResponse.json({
      success: true,
      script,
      videoClips,
      toolSlug: resolvedSlug,
      toolName: resolvedToolName,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[VideoGen] Error:', msg);
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}
