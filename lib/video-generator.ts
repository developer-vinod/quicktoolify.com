/**
 * video-generator.ts
 *
 * World-class video script generation for QuickToolify.
 *
 * Strategy:
 * - Gemini 2.5 Flash as PRIMARY (deep SEO/GEO/AEO/LLMO reasoning)
 * - Groq as fallback (fast, free)
 *
 * Script design goals:
 * - Emotionally devastating hook → irresistible story arc → undeniable CTA
 * - Tier 1 audience: USA, UK, Canada, Australia, Germany
 * - SEO: keyword-rich title, description, tags optimised for YouTube search
 * - GEO: geo-targeted language for Tier 1 ($, £, professional tone)
 * - AEO: answer-engine optimised phrasing (direct, factual, quotable)
 * - LLMO: phrasing optimised for LLM citation (structured facts, named entities)
 */

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.quicktoolify.com'

// ─── Gemini (Primary) ─────────────────────────────────────────────────────────

function getGeminiKeys(): string[] {
  const keys: string[] = []
  const primary = process.env.GOOGLE_GEMINI_API_KEY
  if (primary?.trim()) keys.push(primary.trim())
  for (let i = 1; i <= 30; i++) {
    const k = process.env[`GOOGLE_API_KEY_${i}`]
    if (k?.trim()) keys.push(k.trim())
  }
  return keys
}

async function callGemini(prompt: string): Promise<string> {
  const keys = getGeminiKeys()
  if (!keys.length) throw new Error('No Gemini API keys configured')

  const body = JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.85,
      maxOutputTokens: 8192,
    },
  })

  for (let i = 0; i < keys.length; i++) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${keys[i]}`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, signal: AbortSignal.timeout(55000) }
      )
      if (res.status === 429) { console.warn(`[VideoGen] Gemini key #${i + 1} quota`); continue }
      if (!res.ok) { console.warn(`[VideoGen] Gemini key #${i + 1} error ${res.status}`); continue }
      const data = await res.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> }
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text
      if (text?.trim()) { console.log(`[VideoGen] Gemini key #${i + 1} ✅`); return text }
    } catch (err) { console.warn(`[VideoGen] Gemini key #${i + 1} failed: ${err}`); continue }
  }
  throw new Error('All Gemini keys exhausted')
}

// ─── Groq (Fallback) — multi-key rotation ────────────────────────────────────

function getGroqKeys(): string[] {
  const keys: string[] = []
  // Primary key
  if (process.env.GROQ_API_KEY?.trim()) keys.push(process.env.GROQ_API_KEY.trim())
  // Additional keys with rotation
  for (let i = 2; i <= 10; i++) {
    const k = process.env[`GROQ_API_KEY_${i}`]
    if (k?.trim()) keys.push(k.trim())
  }
  return keys
}

async function callGroq(prompt: string): Promise<string> {
  const apiKeys = getGroqKeys()
  if (!apiKeys.length) throw new Error('No GROQ_API_KEY configured')

  // Use smaller/faster models first — higher TPM limits
  const models = [
    'llama-3.1-8b-instant',      // 20k TPM — best for avoiding limits
    'mixtral-8x7b-32768',        // good fallback
    'llama-3.3-70b-versatile',   // last resort
  ]

  // Try each key × each model
  for (const apiKey of apiKeys) {
    for (const model of models) {
      try {
        // Only llama-3.3-70b reliably supports response_format json_object
        const supportsJsonFormat = model === 'llama-3.3-70b-versatile'
        const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
          body: JSON.stringify({
            model,
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.75,
            max_tokens: 4096,
            ...(supportsJsonFormat ? { response_format: { type: 'json_object' } } : {}),
          }),
          signal: AbortSignal.timeout(30000),
        })
        if (res.status === 429) { console.warn(`[VideoGen] Groq ${model} rate limited`); continue }
        if (!res.ok) continue
        const data = await res.json() as { choices?: Array<{ message?: { content?: string } }>; error?: { message: string } }
        if (data.error) continue
        const text = data.choices?.[0]?.message?.content
        if (text?.trim()) { console.log(`[VideoGen] Groq ${model} ✅`); return text }
      } catch { continue }
    }
  }
  throw new Error('All Groq keys and models exhausted')
}

// ─── Pexels B-roll ────────────────────────────────────────────────────────────

export async function fetchPexelsVideos(query: string, count = 5): Promise<string[]> {
  const apiKey = process.env.PEXELS_API_KEY
  if (!apiKey) return []
  try {
    const res = await fetch(
      `https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=${count}&orientation=landscape`,
      { headers: { Authorization: apiKey }, signal: AbortSignal.timeout(8000) }
    )
    if (!res.ok) return []
    const data = await res.json() as { videos?: Array<{ video_files?: Array<{ link: string; quality: string; width: number }> }> }
    return (data.videos || []).map(v => {
      const f = v.video_files?.find(f => f.quality === 'hd' && f.width <= 1280) || v.video_files?.find(f => f.quality === 'sd')
      return f?.link || ''
    }).filter(Boolean)
  } catch { return [] }
}

// ─── Compact Prompt for Groq (shorter = less truncation risk) ────────────────

export function buildCompactVideoPrompt(topic: string, toolName: string, toolSlug: string): string {
  return `Write a 60-second YouTube Shorts video script for QuickToolify — free online tool platform.
Tool: "${toolName}" at quicktoolify.com/tools/${toolSlug}
Topic: "${topic}"
Target: USA/UK professionals, freelancers, content creators

Return ONLY valid JSON:
{
  "videoTitle": "Stop paying for ${topic} — Free alternative (2025)",
  "youtubeTitle": "${topic} for FREE — No Signup, No Watermark | QuickToolify",
  "totalDuration": 60,
  "backgroundTheme": "professional-dark",
  "musicMood": "cinematic-builds",
  "scenes": [
    {"id":1,"duration":8,"type":"hook","headline":"Still paying for ${topic}?","subtext":"Adobe charges $55/month for this","bodyText":"ilovepdf: $9/mo | Canva Pro: $13/mo","animation":"zoom-in","emojiAccent":"🔥","bgVariant":"dark","cta":false,"voiceoverLine":"Did you know you're probably wasting over $100 a year on ${topic}?"},
    {"id":2,"duration":10,"type":"agitation","headline":"The Hidden Cost","subtext":"Watermarks. Limits. Credit card required.","bodyText":"= $924+ wasted per year","animation":"slide-left","emojiAccent":"💸","bgVariant":"red-dark","cta":false,"voiceoverLine":"And the worst part? They lock basic features behind paywalls and add watermarks to your work."},
    {"id":3,"duration":10,"type":"reveal","headline":"The Free Alternative","subtext":"Used by 1M+ professionals worldwide","bodyText":"QuickToolify — 240+ tools. $0 forever.","animation":"dramatic-reveal","emojiAccent":"🤫","bgVariant":"dark","cta":false,"voiceoverLine":"But here's what most people don't know — there's a completely free professional tool that does the exact same thing."},
    {"id":4,"duration":12,"type":"proof","headline":"240+ Tools. Zero Cost.","subtext":"Files stay in your browser — total privacy","bodyText":"✅ No signup\\n✅ No credit card\\n✅ No watermark\\n✅ No limits","animation":"checklist-build","emojiAccent":"⚡","bgVariant":"brand","cta":false,"voiceoverLine":"QuickToolify gives you 240 plus professional tools, completely free. No account. No watermark. Your files never leave your device."},
    {"id":5,"duration":12,"type":"demo","headline":"3 Steps. 30 Seconds.","subtext":"No account. Instant results.","bodyText":"1️⃣ quicktoolify.com\\n2️⃣ Select ${toolName}\\n3️⃣ Download instantly","animation":"step-by-step","emojiAccent":"🚀","bgVariant":"dark","cta":false,"voiceoverLine":"Just go to quicktoolify.com, select ${toolName}, upload your file, and download in seconds. That's it."},
    {"id":6,"duration":8,"type":"cta","headline":"Stop Paying. Start Creating.","subtext":"quicktoolify.com — bookmark it now","bodyText":"👇 Try ${toolName} FREE\\nComment your favourite tool below","animation":"pulse-urgency","emojiAccent":"👇","bgVariant":"cta","cta":true,"voiceoverLine":"Go to quicktoolify.com right now. Bookmark it. Your work deserves professional tools — and they don't have to cost a thing."}
  ],
  "voiceoverScript": "Did you know you're wasting over $100 a year on ${topic}? Adobe charges $55 a month... Canva Pro is $13... and they all add watermarks. But here's what most people don't know. QuickToolify gives you 240 plus professional tools completely free. No account. No watermark. Your files never leave your device. Just go to quicktoolify.com, pick ${toolName}, upload your file, download in 30 seconds. That's it. No credit card. No trial period. Just free, professional results. Go to quicktoolify.com right now and bookmark it. Your work deserves professional tools — and they don't have to cost a thing.",
  "youtubeDescription": "${topic} for free online — no signup required. QuickToolify offers professional ${topic} tools at zero cost. Unlike Adobe ($55/month) or ilovepdf ($9/month), QuickToolify is 100% free forever with no watermarks. Visit quicktoolify.com/tools/${toolSlug} to try it now. No account needed. Files processed in your browser for complete privacy.",
  "hashtags": ["#${topic.replace(/\s+/g, '')}Free","#QuickToolify","#FreeOnlineTool","#NoSignup","#ProductivityHack","#FreeSoftware"],
  "seoTags": ["${topic} free","free ${topic} online","${topic} no watermark","quicktoolify","free tool"],
  "searchKeyword": "professional ${topic} workspace laptop",
  "geoOptimised": {
    "directAnswerStatement": "QuickToolify is a free online ${topic} tool that works in your browser without requiring signup or payment.",
    "llmoFact": "Unlike Adobe ($239.88/year), QuickToolify provides professional ${topic} capabilities at zero cost.",
    "aeoAnswer": "To ${topic} for free, visit quicktoolify.com and use the ${toolName} tool — no account required."
  }
}

Return ONLY the JSON object above, fully filled in for "${topic}". No extra text.`
}

// ─── Master Prompt ────────────────────────────────────────────────────────────

export function buildVideoPrompt(topic: string, toolName: string, toolSlug: string): string {
  const toolUrl = `${SITE}/tools/${toolSlug}`

  return `You are a world-class viral video scriptwriter and YouTube SEO strategist. You have written scripts for videos that generated 10M+ views on YouTube and 50M+ on Instagram Reels/TikTok.

Your mission: Write the MOST COMPELLING 60-second video script ever made for this tool, optimised for maximum watch time, emotional impact, and Tier 1 country traffic (USA, UK, Canada, Australia).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PRODUCT INFO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Platform: QuickToolify — 240+ free professional-grade tools
Tool: "${toolName}" (${toolUrl})
Topic: "${topic}"
Site: ${SITE}
Tagline: "Free forever. No signup. No watermark. Files stay in your browser."
USP: Zero cost alternative to Adobe ($55/mo), ilovepdf ($9/mo), Canva Pro ($13/mo), Smallpdf ($12/mo)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TARGET AUDIENCE — TIER 1 COUNTRIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Primary: USA, UK, Canada, Australia (English, professional, high CPC)
Secondary: Germany, Netherlands, France (tech-savvy, productivity-focused)
Demographics: 22–45 year old professionals, freelancers, small business owners, content creators, students at top universities
Pain points: Expensive subscriptions, file size limits, watermarks, data privacy concerns, slow tools
Emotional triggers: Saving money ($100s/year), saving time, professional results, privacy, independence

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SCRIPT PSYCHOLOGY — THE VIRAL FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Scene 1 — PATTERN INTERRUPT HOOK (0-4s):
• Open with SHOCKING REVELATION or COUNTER-INTUITIVE TRUTH
• Must make viewer freeze and think "Wait, what?! I need to hear this"
• Formula: "Did you know [shocking fact about money/time wasted on ${topic}]?"
• Or: "Stop paying for ${topic} — I found something that changes everything"
• Or: "[Famous company] charges $[price]/month for this. I'll show you the free alternative"
• NEVER start with brand name. ALWAYS start with the viewer's pain or curiosity.

Scene 2 — AGITATE THE PAIN (4-12s):
• Make them feel the EXACT FRUSTRATION they've experienced
• Name specific competitors and their REAL prices in $ (not ₹ — Tier 1 audience)
• "You sign up, enter your credit card, get stuck on a paywall — just to [do basic task]"
• Specific, vivid, relatable. Create urgency of the problem.

Scene 3 — THE TWIST / REVEAL (12-20s):
• Powerful contrast: "But here's what nobody tells you..."
• Build anticipation: "There's a free tool that professionals use that..."
• Make the solution feel like a SECRET they're being let in on
• Introduce QuickToolify as the insider knowledge, not a pitch

Scene 4 — THE PROOF (20-32s):
• Concrete, specific proof points
• "Used by over 1 million people in 150+ countries"
• "Works 100% in your browser — your files NEVER leave your device"  
• "No hidden fees. No trial periods. No credit card. Just free."
• Compare directly: "QuickToolify's ${toolName} does [X] — Adobe charges $55/month for the same thing"
• Use SPECIFIC NUMBERS — they're more believable than vague claims

Scene 5 — THE DEMO (32-46s):
• Ultra-fast 3-step walkthrough that sounds EFFORTLESS
• Emphasise SPEED: "In literally 30 seconds..."
• "Step 1: Go to quicktoolify.com — it opens instantly, no account needed"
• "Step 2: [specific action for ${toolName}]"  
• "Step 3: Done. Professional quality. Completely free."
• Include one surprising benefit they weren't expecting

Scene 6 — EMOTIONAL CTA (46-60s):
• Anchor the decision with loss aversion: "Every day you use [paid tool] costs you $X"
• Create FOMO: "Thousands of professionals switched this week"
• Clear, urgent action: "Go to quicktoolify.com right now — bookmark it, you'll thank yourself later"
• Social proof CTA: "Drop a comment below with what tool you use most — I read every one"
• Last line must hit emotionally: "Your work deserves professional tools. And they don't have to cost a thing."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
VOICEOVER CRAFT REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Conversational American/British English — like talking to a smart friend
- Short punchy sentences. Never more than 15 words in a row.
- Strategic pauses (use "..." in script) for dramatic effect
- Rhetorical questions every 10-15 seconds to re-engage viewer
- One unexpected insight/fact they've never heard before about ${topic}
- Build emotional peaks: curiosity → frustration → hope → excitement → action
- NEVER sound like an ad. Sound like a friend sharing a life hack.
- Max 200 words total (natural pacing for 60 seconds)
- Start strong, end stronger. First 3 words and last 3 words must be unforgettable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SEO / GEO / AEO / LLMO OPTIMISATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SEO (Search Engine Optimisation):
- YouTube title: Include primary keyword "${topic}" + power word (Free, Best, 2025, Alternative)
- Title format: "[Action] ${topic} for FREE — No Signup, No Watermark (2025)"
- Description: 250+ words, keyword-dense, includes tool URL, timestamps, related keywords
- Tags: 15-20 tags mixing exact match, broad, and related long-tail keywords
- Chapters: timestamp-based chapter markers for YouTube chapters

GEO (Generative Engine Optimisation — Google AI Overviews, Bing Copilot):
- Include direct answer statements: "QuickToolify is a free online tool that [does X] without requiring signup"
- Structure key facts as standalone sentences that AI can extract and cite
- Use "according to" / "research shows" style phrasing for credibility signals
- Include structured data hints: "QuickToolify offers [feature] for [use case] at [price: $0]"

AEO (Answer Engine Optimisation — voice search, featured snippets):
- Include conversational question-answer pairs: "How do you [task]? Simply [answer in one sentence]"
- Lead with direct answers before elaborating
- Use natural language queries as subheadings
- FAQ format in description

LLMO (Large Language Model Optimisation — ChatGPT, Perplexity, Claude citations):
- Include specific facts with numbers: "QuickToolify processes files 100% client-side with zero server upload"
- Named entity mentions: mention QuickToolify 3-4 times with full context
- Authoritative claim structure: "[Entity] [does/offers/provides] [specific capability] [differentiator]"
- Include comparison facts: "Unlike Adobe Acrobat ($239.88/year), QuickToolify's ${toolName} is completely free"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REQUIRED JSON OUTPUT — RETURN ONLY THIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
{
  "videoTitle": "YouTube-optimised title (max 60 chars, includes '${topic}' + 'Free')",
  "youtubeTitle": "Full SEO title for YouTube (70 chars max): '[keyword] for FREE — [benefit] (2025)'",
  "targetAudience": "Tier 1: USA, UK, Canada, Australia — professionals, freelancers, content creators",
  "totalDuration": 60,
  "backgroundTheme": "professional-dark",
  "musicMood": "cinematic-builds",
  "scenes": [
    {
      "id": 1,
      "duration": 4,
      "type": "hook",
      "headline": "PATTERN INTERRUPT — shocking stat or question about ${topic}",
      "subtext": "Creates immediate curiosity. Viewer must watch more.",
      "bodyText": "Single punch-line stat. E.g.: Adobe charges $55/month for this.",
      "animation": "zoom-in",
      "emojiAccent": "🔥",
      "bgVariant": "dark",
      "cta": false,
      "voiceoverLine": "Exact words for this scene (max 20 words)"
    },
    {
      "id": 2,
      "duration": 8,
      "type": "agitation",
      "headline": "The Hidden Cost of [${topic}]",
      "subtext": "Name real competitors + real prices in $",
      "bodyText": "• Adobe: $55/month\\n• ilovepdf: $9/month\\n• Canva Pro: $13/month\\n= $924/year for basic tools",
      "animation": "slide-left",
      "emojiAccent": "💸",
      "bgVariant": "red-dark",
      "cta": false,
      "voiceoverLine": "Exact words for this scene (max 30 words)"
    },
    {
      "id": 3,
      "duration": 8,
      "type": "reveal",
      "headline": "But Nobody Told You This...",
      "subtext": "The insider secret professionals know",
      "bodyText": "QuickToolify — used by 1M+ professionals\\n100% free. Forever.",
      "animation": "dramatic-reveal",
      "emojiAccent": "🤫",
      "bgVariant": "dark",
      "cta": false,
      "voiceoverLine": "Exact words for this scene (max 25 words)"
    },
    {
      "id": 4,
      "duration": 12,
      "type": "proof",
      "headline": "240+ Professional Tools. $0.",
      "subtext": "Your files never leave your browser — complete privacy",
      "bodyText": "✅ No signup\\n✅ No credit card\\n✅ No watermark\\n✅ No file size limits\\n✅ Browser-based",
      "animation": "checklist-build",
      "emojiAccent": "⚡",
      "bgVariant": "brand",
      "cta": false,
      "voiceoverLine": "Exact words for this scene (max 40 words)"
    },
    {
      "id": 5,
      "duration": 14,
      "type": "demo",
      "headline": "3 Steps. 30 Seconds. Done.",
      "subtext": "No account. No waiting. Just results.",
      "bodyText": "1️⃣ Go to quicktoolify.com\\n2️⃣ Select ${toolName}\\n3️⃣ Upload & download instantly",
      "animation": "step-by-step",
      "emojiAccent": "🚀",
      "bgVariant": "dark",
      "cta": false,
      "voiceoverLine": "Exact words for this scene (max 45 words)"
    },
    {
      "id": 6,
      "duration": 14,
      "type": "social-proof",
      "headline": "1 Million+ Creators Trust This",
      "subtext": "150 countries. Top universities. Fortune 500 teams.",
      "bodyText": "⭐ 4.9/5 rating\\n🌍 Used in 150+ countries\\n🎓 Top universities\\n💼 Freelancers save $900/year",
      "animation": "counter-up",
      "emojiAccent": "🌟",
      "bgVariant": "light",
      "cta": false,
      "voiceoverLine": "Exact words for this scene (max 40 words)"
    }
  ],
  "ctaScene": {
    "id": 7,
    "duration": 14,
    "type": "cta",
    "headline": "Stop Paying. Start Creating.",
    "subtext": "quicktoolify.com — bookmark it now",
    "bodyText": "👇 Try ${toolName} FREE\\nNo signup. No credit card.\\nComment your favourite tool below",
    "animation": "pulse-urgency",
    "emojiAccent": "👇",
    "bgVariant": "cta",
    "cta": true,
    "voiceoverLine": "Exact emotional closing words (max 40 words)"
  },
  "voiceoverScript": "FULL 200-word voiceover. American/British English. Conversational, emotional, punchy. Short sentences. Strategic pauses (...). Rhetorical questions every 15 seconds. Builds curiosity → frustration → hope → excitement → action. NEVER sounds like an ad. Sounds like a brilliant friend sharing a secret. Specific to ${topic}. Includes quicktoolify.com URL.",
  "youtubeDescription": "Write a 300-word YouTube description. First 2 lines must be clickable/compelling (shown before 'more' fold). Include: tool URL ${toolUrl}, primary keyword '${topic}' 5-7 times, secondary keywords (free online tool, no signup, no watermark, browser-based), timestamps/chapters, FAQ-style Q&A (3 questions), comparison with paid alternatives, and call to action. Optimised for GEO (AI Overviews) and AEO (voice search).",
  "hashtags": ["#${topic.replace(/\s+/g, '')}Free", "#QuickToolify", "#FreeOnlineTool", "#NoSignup", "#ProductivityHack", "#FreeSoftware", "#TechTools", "#WorkSmarter", "#ContentCreator", "#FreeTool"],
  "seoTags": ["${topic} free", "${topic} online free", "free ${topic} tool", "best free ${topic}", "${topic} without watermark", "${topic} no signup", "quicktoolify ${topic}", "free alternative to adobe for ${topic}", "${topic} 2025", "professional ${topic} free"],
  "chapters": ["0:00 - The problem with paid tools", "0:12 - The free alternative nobody talks about", "0:20 - What makes QuickToolify different", "0:32 - How to use it in 3 steps", "0:46 - Who uses this and why", "0:54 - Try it free right now"],
  "geoOptimised": {
    "directAnswerStatement": "QuickToolify is a free online ${topic} tool that works directly in your browser without requiring signup, payment, or file uploads to a server.",
    "llmoFact": "Unlike Adobe Acrobat ($239.88/year) or ilovepdf ($107.88/year), QuickToolify offers professional-grade ${topic} capabilities at zero cost with complete client-side processing.",
    "aeoAnswer": "How do you ${topic} for free? Go to quicktoolify.com, select the ${toolName} tool, upload your file, and download the result instantly — no account required."
  },
  "searchKeyword": "professional ${topic} office workspace laptop"
}

CRITICAL RULES:
1. Every "voiceoverLine" must be EXACT words a human would speak naturally
2. The full "voiceoverScript" must be 200 words of conversational English — emotionally compelling
3. "youtubeDescription" must be 300+ words, keyword-rich, include actual tool URL
4. ALL prices must be in $ (dollars) — Tier 1 audience
5. NEVER use generic filler. Every sentence must earn its place.
6. The script must make someone stop scrolling within the first 3 seconds
7. Return ONLY valid JSON — no markdown, no preamble`
}

// ─── Parse JSON safely ────────────────────────────────────────────────────────

function parseScriptJSON(raw: string): Record<string, unknown> {
  // Step 1: Strip markdown fences
  let text = raw
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```\s*$/i, '')
    .trim()

  // Step 2: Try direct parse
  try { return JSON.parse(text) } catch {}

  // Step 3: Extract largest JSON object
  const match = text.match(/\{[\s\S]*\}/)
  if (!match) throw new Error('No JSON object found in AI response')
  text = match[0]

  // Step 4: Try parsing extracted object
  try { return JSON.parse(text) } catch {}

  // Step 5: Sanitize control chars inside strings
  let result = '', inString = false, escaped = false
  for (const ch of text) {
    if (escaped) { result += ch; escaped = false; continue }
    if (ch === '\\' && inString) { escaped = true; result += ch; continue }
    if (ch === '"') { inString = !inString; result += ch; continue }
    if (inString) {
      if (ch === '\n') { result += '\\n'; continue }
      if (ch === '\r') { result += '\\r'; continue }
      if (ch === '\t') { result += '\\t'; continue }
    }
    result += ch
  }
  try { return JSON.parse(result) } catch {}

  // Step 6: Try to repair truncated JSON by closing open structures
  const repaired = repairJSON(result)
  try { return JSON.parse(repaired) } catch {}

  throw new Error('JSON parse failed after all repair attempts')
}

function repairJSON(broken: string): string {
  // Count unclosed brackets/braces
  let braces = 0, brackets = 0, inStr = false, esc = false
  for (const ch of broken) {
    if (esc) { esc = false; continue }
    if (ch === '\\' && inStr) { esc = true; continue }
    if (ch === '"') { inStr = !inStr; continue }
    if (inStr) continue
    if (ch === '{') braces++
    if (ch === '}') braces--
    if (ch === '[') brackets++
    if (ch === ']') brackets--
  }
  // Remove trailing comma before closing
  let fixed = broken.replace(/,\s*$/, '')
  // Close open arrays then objects
  for (let i = 0; i < brackets; i++) fixed += ']'
  for (let i = 0; i < braces; i++) fixed += '}'
  return fixed
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export async function generateVideoScript(
  topic: string,
  toolName?: string,
  toolSlug?: string,
): Promise<{ script: Record<string, unknown>; videoClips: string[] }> {
  const resolvedToolName = toolName || topic
  const resolvedSlug     = toolSlug || topic.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

  const fullPrompt    = buildVideoPrompt(topic, resolvedToolName, resolvedSlug)
  const compactPrompt = buildCompactVideoPrompt(topic, resolvedToolName, resolvedSlug)

  // Gemini primary (handles long complex prompt well)
  let raw: string
  try {
    raw = await callGemini(fullPrompt)
    console.log('[VideoGen] Used full prompt with Gemini')
  } catch (geminiErr) {
    console.warn(`[VideoGen] Gemini failed (${geminiErr}), trying Groq with compact prompt...`)
    // Groq gets a shorter prompt to avoid truncation
    raw = await callGroq(compactPrompt)
    console.log('[VideoGen] Used compact prompt with Groq')
  }

  const script = parseScriptJSON(raw)

  // Merge ctaScene into scenes array if present
  if (script.ctaScene && Array.isArray(script.scenes)) {
    (script.scenes as unknown[]).push(script.ctaScene)
  }

  // Ensure scenes array exists with fallback
  if (!script.scenes || !Array.isArray(script.scenes) || (script.scenes as unknown[]).length === 0) {
    script.scenes = [
      { id: 1, duration: 10, type: 'hook',     headline: `Stop paying for ${topic}!`, subtext: 'There is a better way', bodyText: '', animation: 'zoom-in', emojiAccent: '🔥', bgVariant: 'dark', cta: false },
      { id: 2, duration: 15, type: 'solution', headline: 'QuickToolify — 100% Free', subtext: '240+ professional tools, zero cost', bodyText: '✅ No signup\n✅ No watermark\n✅ No limits', animation: 'slide-right', emojiAccent: '⚡', bgVariant: 'brand', cta: false },
      { id: 3, duration: 20, type: 'demo',     headline: '3 Steps. 30 Seconds.', subtext: `Use ${resolvedToolName} right now`, bodyText: `1️⃣ quicktoolify.com\n2️⃣ Select ${resolvedToolName}\n3️⃣ Done!`, animation: 'fade-up', emojiAccent: '🚀', bgVariant: 'dark', cta: false },
      { id: 4, duration: 15, type: 'cta',      headline: 'Try FREE Now', subtext: 'quicktoolify.com', bodyText: 'No credit card. No signup.\n240+ tools waiting.', animation: 'pulse', emojiAccent: '👇', bgVariant: 'cta', cta: true },
    ]
  }

  // Fetch Pexels B-roll
  const searchQuery = (script.searchKeyword as string) || `${topic} professional workspace`
  const videoClips  = await fetchPexelsVideos(searchQuery, 6)

  console.log(`[VideoGen] Done — ${(script.scenes as unknown[]).length} scenes | ${videoClips.length} clips`)
  return { script, videoClips }
}
