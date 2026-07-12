import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 60;

// ─── Gemini Key Rotation (same pattern as blog-generator) ────────────────────
function getGeminiKeys(): string[] {
  const keys: string[] = [];
  const primary = process.env.GOOGLE_GEMINI_API_KEY;
  if (primary) keys.push(primary);
  for (let i = 1; i <= 30; i++) {
    const key = process.env[`GOOGLE_API_KEY_${i}`];
    if (key) keys.push(key);
  }
  return keys;
}

async function callGemini(prompt: string): Promise<string> {
  const keys = getGeminiKeys();
  if (!keys.length) throw new Error('No Gemini API keys configured');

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
      if (text) return text;
    } catch { continue; }
  }
  throw new Error('All Gemini keys exhausted');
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
      // prefer hd, fall back to sd
      const hd = vid.video_files?.find(f => f.quality === 'hd' && f.width <= 1280);
      const sd = vid.video_files?.find(f => f.quality === 'sd');
      const file = hd || sd;
      if (file?.link) urls.push(file.link);
    }
    return urls;
  } catch { return []; }
}

// ─── Build prompt for video script ───────────────────────────────────────────
function buildVideoScriptPrompt(topic: string, toolName: string, toolSlug: string): string {
  return `You are an expert viral video scriptwriter for QuickToolify — a 100% free online tools platform with 240+ tools.

Create a COMPLETE video script for a 60–90 second professional explainer/promo video about:
Topic: "${topic}"
Tool: "${toolName}" (URL: https://www.quicktoolify.com/tools/${toolSlug})

The video must be:
- Engaging, professional, editor-quality
- Optimized for social media (YouTube Shorts, Instagram Reels, TikTok)
- Copyright-free safe (no brand names except QuickToolify)
- Educational + promotional

Return ONLY valid JSON — no markdown, no text before or after. Use this EXACT structure:
{
  "videoTitle": "Stop Paying for PDF Tools — Use This Free",
  "targetAudience": "students, freelancers, small business owners",
  "totalDuration": 75,
  "backgroundTheme": "purple-blue",
  "musicMood": "upbeat",
  "scenes": [
    { "id": 1, "duration": 5,  "type": "intro",        "headline": "Stop Wasting Money on PDF Tools",           "subtext": "There is a 100% free alternative",              "bodyText": "",                                                                                          "animation": "zoom-in",    "emojiAccent": "💸", "bgVariant": "dark",  "cta": false },
    { "id": 2, "duration": 6,  "type": "problem",      "headline": "The Problem",                               "subtext": "Paid tools charge $20+ per month",              "bodyText": "• Adobe Acrobat: $19.99/mo\n• Smallpdf: $12/mo\n• iLovePDF: $7/mo",                         "animation": "slide-left", "emojiAccent": "😤", "bgVariant": "light", "cta": false },
    { "id": 3, "duration": 7,  "type": "solution",     "headline": "Meet QuickToolify",                         "subtext": "240+ tools. 100% free. Forever.",               "bodyText": "No signup · No watermark · No limits",                                                      "animation": "slide-right","emojiAccent": "⚡", "bgVariant": "brand", "cta": false },
    { "id": 4, "duration": 8,  "type": "demo",         "headline": "How It Works",                              "subtext": "3 simple steps",                               "bodyText": "1. Open quicktoolify.com\n2. Upload your file\n3. Download instantly",                       "animation": "fade-up",    "emojiAccent": "✨", "bgVariant": "light", "cta": false },
    { "id": 5, "duration": 6,  "type": "features",     "headline": "Why Users Love It",                         "subtext": "The features that matter most",                 "bodyText": "✅ Free forever — no credit card\n✅ Files stay in your browser\n✅ Works on all devices", "animation": "slide-up",   "emojiAccent": "❤️", "bgVariant": "dark",  "cta": false },
    { "id": 6, "duration": 7,  "type": "social-proof", "headline": "1M+ Users Trust QuickToolify",              "subtext": "Join millions who ditched expensive tools",     "bodyText": "⭐⭐⭐⭐⭐ 4.9/5 rating\n240+ free tools available\n0 signups required",                     "animation": "zoom-in",    "emojiAccent": "🏆", "bgVariant": "brand", "cta": false },
    { "id": 7, "duration": 6,  "type": "cta",          "headline": "Try It Free Right Now",                     "subtext": "quicktoolify.com — completely free",            "bodyText": "",                                                                                          "animation": "pulse",      "emojiAccent": "🎯", "bgVariant": "cta",   "cta": true  }
  ],
  "voiceoverScript": "Tired of paying for tools you only use once? QuickToolify gives you 240 plus professional tools completely free — no signup, no watermark, no limits. Compress PDFs, remove backgrounds, convert files and more. Everything runs in your browser so your files stay private. Join over a million users who already made the switch. Visit quicktoolify.com and try it free right now.",
  "hashtags": ["#FreeTool", "#ProductivityHack", "#NoSignup", "#QuickToolify"],
  "searchKeyword": "technology productivity workspace laptop"
}

Make scenes specific to the topic "${topic}". Customize all text to be about this specific tool. Return exactly 6-8 scenes. Make it VIRAL and EXCITING.`;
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

    // 1. Generate script via Gemini
    console.log(`[VideoGen] Generating script for: "${topic}"`);
    const raw = await callGemini(buildVideoScriptPrompt(topic, resolvedToolName, resolvedSlug));

    // 2. Parse JSON
    const stripped = raw
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```\s*$/i, '')
      .trim();

    let script: Record<string, unknown>;
    try {
      script = JSON.parse(stripped);
    } catch {
      const match = stripped.match(/\{[\s\S]*\}/);
      if (!match) throw new Error('No valid JSON in Gemini response');
      script = JSON.parse(match[0]);
    }

    // 3. Fetch Pexels video clips for background
    const searchQuery = (script.searchKeyword as string) || `${topic} technology productivity`;
    const videoClips = await fetchPexelsVideos(searchQuery, 6);

    console.log(`[VideoGen] ✅ Script generated | ${(script.scenes as unknown[])?.length || 0} scenes | ${videoClips.length} bg clips`);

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
