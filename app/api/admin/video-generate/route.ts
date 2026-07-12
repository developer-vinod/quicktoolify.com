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
  return `You are an expert viral video scriptwriter for QuickToolify — a 100% free online tools platform with 240+ tools at quicktoolify.com.

Create a COMPLETE video script for a 60-90 second professional explainer/promo video about:
Topic: "${topic}"
Tool: "${toolName}" (URL: https://www.quicktoolify.com/tools/${toolSlug})

The video must be engaging, professional, optimized for YouTube Shorts/Instagram Reels/TikTok, copyright-free, educational and promotional.

You MUST return ONLY a valid JSON object — no markdown, no explanation, no text outside the JSON.

Use this exact structure and customize ALL text for the topic "${topic}":
{
  "videoTitle": "catchy title under 60 chars specific to ${topic}",
  "targetAudience": "who specifically needs this tool",
  "totalDuration": 75,
  "backgroundTheme": "purple-blue",
  "musicMood": "upbeat",
  "scenes": [
    { "id": 1, "duration": 5,  "type": "intro",        "headline": "Hook headline max 6 words",         "subtext": "Supporting line max 12 words",            "bodyText": "",                                                                             "animation": "zoom-in",    "emojiAccent": "🚀", "bgVariant": "dark",  "cta": false },
    { "id": 2, "duration": 6,  "type": "problem",      "headline": "The Problem",                       "subtext": "Pain point users face with paid tools",   "bodyText": "List 3 paid competitor prices here",                                           "animation": "slide-left", "emojiAccent": "😤", "bgVariant": "light", "cta": false },
    { "id": 3, "duration": 7,  "type": "solution",     "headline": "Meet QuickToolify",                 "subtext": "240+ tools. 100% free. Forever.",         "bodyText": "No signup - No watermark - No limits",                                         "animation": "slide-right","emojiAccent": "⚡", "bgVariant": "brand", "cta": false },
    { "id": 4, "duration": 8,  "type": "demo",         "headline": "How It Works",                      "subtext": "3 simple steps to get started",           "bodyText": "1. Go to quicktoolify.com\\n2. Upload or paste your content\\n3. Download instantly", "animation": "fade-up",    "emojiAccent": "✨", "bgVariant": "light", "cta": false },
    { "id": 5, "duration": 6,  "type": "features",     "headline": "Why Users Love It",                 "subtext": "Features that make the difference",       "bodyText": "Free forever - no credit card\\nFiles stay in your browser\\nWorks on all devices", "animation": "slide-up",   "emojiAccent": "❤️", "bgVariant": "dark",  "cta": false },
    { "id": 6, "duration": 7,  "type": "social-proof", "headline": "1M+ Users Trust QuickToolify",      "subtext": "Join millions who switched to free",       "bodyText": "4.9 out of 5 stars\\n240+ free tools\\n0 signups required",                    "animation": "zoom-in",    "emojiAccent": "🏆", "bgVariant": "brand", "cta": false },
    { "id": 7, "duration": 6,  "type": "cta",          "headline": "Try It Free Right Now",             "subtext": "quicktoolify.com - completely free",       "bodyText": "",                                                                             "animation": "pulse",      "emojiAccent": "🎯", "bgVariant": "cta",   "cta": true  }
  ],
  "voiceoverScript": "Write a natural 75-word voiceover script matching all scenes above, specific to ${topic}",
  "hashtags": ["#FreeTool", "#QuickToolify", "#NoSignup", "#ProductivityHack"],
  "searchKeyword": "best pexels search query for background video for ${topic} (e.g. technology workspace laptop)"
}

IMPORTANT: Replace ALL placeholder text with content specific to "${topic}". Make it viral and exciting. Return only the JSON object.`;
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
