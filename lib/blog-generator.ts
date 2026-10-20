/**
 * blog-generator.ts
 *
 * Main blog generation engine for QuickToolify.
 * Features:
 * - Groq (primary) — llama-3.3-70b-versatile, fast & free
 * - Gemini fallback — 30-key rotation (GOOGLE_GEMINI_API_KEY + GOOGLE_API_KEY_1..30)
 * - Pexels image fetch with attribution
 * - Smart internal linking from blog-topics.ts relatedSlugs
 * - Round-robin topic selection (skips already-published)
 * - Saves to Supabase via blog-supabase.ts
 */

import { saveBlogToSupabase, getAllBlogSlugs, type BlogPost } from './blog-supabase'
import { fetchPexelsImage, buildPexelsAttribution } from './pexels'
import { getNextTopic, getTopicByKeyword, type BlogTopic } from './blog-topics'

const SITE = 'https://www.quicktoolify.com'

// ─── Groq (Primary AI) ────────────────────────────────────────────────────────

/**
 * Calls Groq API with key rotation across multiple keys.
 * Uses smaller models first to avoid TPM rate limits.
 */
async function callGroq(prompt: string): Promise<string> {
  // Collect all available Groq keys
  const apiKeys: string[] = []
  if (process.env.GROQ_API_KEY?.trim()) apiKeys.push(process.env.GROQ_API_KEY.trim())
  for (let i = 2; i <= 10; i++) {
    const k = process.env[`GROQ_API_KEY_${i}`]
    if (k?.trim()) apiKeys.push(k.trim())
  }
  if (!apiKeys.length) throw new Error('No GROQ_API_KEY configured')

  // smaller models = higher TPM limits = less rate limiting
  const models = ['llama-3.1-8b-instant', 'mixtral-8x7b-32768', 'llama-3.3-70b-versatile']

  for (const apiKey of apiKeys) {
    for (const model of models) {
      try {
        console.log(`[BlogGen] Trying Groq ${model}`)
        const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
          body: JSON.stringify({
            model,
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.75,
            max_tokens: 8000,
          }),
          signal: AbortSignal.timeout(45000),
        })
        if (res.status === 429) { console.warn(`[BlogGen] Groq ${model} rate limited, next key`); continue }
        if (!res.ok) { console.warn(`[BlogGen] Groq ${model} error ${res.status}`); continue }
        const data = await res.json() as { choices?: Array<{ message?: { content?: string } }>; error?: { message: string } }
        if (data.error) { console.warn(`[BlogGen] Groq error: ${data.error.message}`); continue }
        const text = data.choices?.[0]?.message?.content
        if (text) { console.log(`[BlogGen] Groq ${model} ✅`); return text }
      } catch (err) { console.warn(`[BlogGen] Groq ${model} failed: ${err}`); continue }
    }
  }
  throw new Error('All Groq keys and models exhausted')
}

// ─── Gemini Key Rotation (Fallback) ──────────────────────────────────────────

function getGeminiKeys(): string[] {
  const keys: string[] = []
  const primary = process.env.GOOGLE_GEMINI_API_KEY
  if (primary) keys.push(primary)
  for (let i = 1; i <= 30; i++) {
    const key = process.env[`GOOGLE_API_KEY_${i}`]
    if (key) keys.push(key)
  }
  return keys
}

async function callGeminiWithRotation(prompt: string): Promise<string> {
  const keys = getGeminiKeys()
  if (keys.length === 0) throw new Error('No Gemini API keys configured')

  const endpoint = (key: string) =>
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`

  const body = JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.75, maxOutputTokens: 16384 },
  })

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]
    console.log(`[BlogGen] Gemini fallback key #${i + 1}/${keys.length}`)
    try {
      const res = await fetch(endpoint(key), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        signal: AbortSignal.timeout(55000),
      })
      if (res.status === 429) { console.warn(`[BlogGen] Gemini key #${i + 1} quota exhausted`); continue }
      if (!res.ok) { console.error(`[BlogGen] Gemini key #${i + 1} error ${res.status}`); continue }
      const data = await res.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>; error?: { message: string } }
      if (data.error) { console.error(`[BlogGen] Gemini key #${i + 1}: ${data.error.message}`); continue }
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text
      if (!text) { console.error(`[BlogGen] Gemini key #${i + 1} empty content`); continue }
      console.log(`[BlogGen] Gemini key #${i + 1} succeeded ✅`)
      return text
    } catch (err: unknown) {
      console.error(`[BlogGen] Gemini key #${i + 1} fetch error: ${err instanceof Error ? err.message : String(err)}`)
      continue
    }
  }
  throw new Error(`All ${keys.length} Gemini keys failed or quota exhausted`)
}

// ─── AI Router: Gemini first (30-key rotation), Groq fallback ────────────────

async function callAI(prompt: string): Promise<string> {
  // Try Gemini first (primary — 30 key rotation)
  const geminiKeys = getGeminiKeys()
  if (geminiKeys.length > 0) {
    try {
      return await callGeminiWithRotation(prompt)
    } catch (err) {
      console.warn(`[BlogGen] Gemini failed: ${err instanceof Error ? err.message : String(err)} — falling back to Groq`)
    }
  }
  // Fallback to Groq
  return callGroq(prompt)
}

// ─── Internal Link Builder ────────────────────────────────────────────────────

/**
 * Builds markdown internal links for the tool page and its related slugs.
 * These are injected naturally into the blog prompt so the AI uses them.
 */
function buildInternalLinks(topic: BlogTopic): string {
  const lines: string[] = []

  // Primary tool link
  lines.push(`- **Primary tool**: [Try it free →](${SITE}/tools/${topic.toolSlug})`)

  // Related tool links (3–5)
  topic.relatedSlugs.slice(0, 5).forEach(slug => {
    const label = slug
      .split('-')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')
    lines.push(`- **${label}**: [Use free →](${SITE}/tools/${slug})`)
  })

  // Category link
  const categorySlug = topic.cluster.replace(/-tools$/, '') + '-tools'
  lines.push(`- **All ${topic.category}**: [Browse free →](${SITE}/category/${categorySlug})`)

  return lines.join('\n')
}

// ─── Prompt Builder ───────────────────────────────────────────────────────────

function buildPrompt(topic: BlogTopic, titleVariant: string): string {
  const internalLinks = buildInternalLinks(topic)

  // Detect content angle: "alternative", "vs", "how to without", or standard Tier 1/2
  const tier1Clusters = ['video-tools', 'image-tools', 'pdf-tools', 'seo-tools', 'productivity']
  const tier1Keywords = ['remote worker', 'professional', 'youtube', 'ai ', 'screen recorder', 'background remover', 'unblur', 'monetization', 'ghibli']
  const isTier1 = tier1Clusters.includes(topic.cluster) &&
    tier1Keywords.some(k => topic.keyword.toLowerCase().includes(k) || titleVariant.toLowerCase().includes(k))

  const kw = topic.keyword.toLowerCase()
  const title = titleVariant.toLowerCase()
  const isAlternativeKeyword = kw.includes('alternative') || title.includes('alternative')
  const isVsKeyword = kw.includes(' vs ') || title.includes(' vs ')
  const isHowToWithout = (kw.includes('without') || title.includes('without')) && (kw.includes('free') || title.includes('free'))

  let contentAngle: string

  if (isAlternativeKeyword) {
    contentAngle = `ALTERNATIVE/COMPARISON CONTENT ANGLE (High buying intent — user wants to switch from a paid tool):
- This is a "best free alternative to [paid tool]" article — high ranking potential because paid tools don't write these
- Structure: Open with the problem (the paid tool is expensive/limited), then reveal QuickToolify as the solution
- Name the competitor tool(s) explicitly: Adobe Acrobat, Canva, Remove.bg, TinyPNG, ilovepdf, SmallPDF, Grammarly, etc.
- Comparison table: QuickToolify vs the paid tool — show QuickToolify wins on Price (Free), No Signup, No File Limit, Privacy
- Emphasize: 100% free forever, no credit card, no subscription, no hidden fees
- Use real pain points: "tired of running out of free conversions", "don't want to give credit card info"
- CTA language: "Switch for Free", "Try the Free Alternative", "No Credit Card Needed"`
  } else if (isVsKeyword) {
    contentAngle = `HEAD-TO-HEAD COMPARISON CONTENT ANGLE (User is deciding between tools):
- This is a "[Tool A] vs [Tool B]" comparison — rank for "people also search" comparisons
- Be objective but show QuickToolify wins on the metrics that matter most to budget-conscious users
- Use a detailed comparison table with 8+ rows: Price, File Limit, Signup Required, Watermark, Speed, Privacy, Mobile Support, Formats
- Include real screenshots descriptions and specific feature differences
- Conclude clearly: "For users who want 100% free with no limits, QuickToolify is the winner"
- CTA language: "Try It Free Now", "See For Yourself", "No Signup Needed"`
  } else if (isHowToWithout) {
    contentAngle = `PROBLEM-SOLVING "HOW TO" CONTENT ANGLE (User wants to do something without paying or installing software):
- The user is frustrated: they want to do something specific but don't want to pay or install software
- Open by validating their frustration, then immediately offer the free browser-based solution
- Step-by-step instructions are critical — numbered, clear, with exact button/action names
- Emphasize browser-based = no download, no install, works on any device
- Comparison: old way (expensive/complex) vs new way (QuickToolify, free, instant)
- Use cases: show it works for Windows, Mac, iPhone, Android
- CTA language: "Do It Free in 30 Seconds", "No Download Needed", "Works Right Now"`
  } else if (isTier1) {
    contentAngle = `TIER 1 CONTENT ANGLE (USA/UK/Canada professional audience — CPC $1–$3):
- Emphasize: Productivity gains, Professional use cases, Privacy (browser-based, no upload)
- Emphasize: Works for businesses, freelancers, content creators, remote teams
- Tone: Professional yet accessible — like a tech-savvy colleague helping
- Comparisons: vs paid tools (Adobe, ilovepdf, remove.bg, Canva, Loom, OBS)
- Use cases: E-commerce, Marketing, Law/Finance, Remote work, Content creation
- CTA language: "Save hours", "Professional results", "Used by 1M+ creators"`
  } else {
    contentAngle = `TIER 2 CONTENT ANGLE (Global audience — volume-driven):
- Emphasize: 100% Free, Fast, Mobile-friendly, Easy steps, No technical knowledge
- Tone: Simple, friendly, step-by-step
- CTA language: "Free", "Instant", "No signup", "Works on any device"`
  }

  return `You are an expert SEO content writer for QuickToolify — a 100% free online tools platform with 240+ tools. No signup, no watermark, completely free forever.

Write a COMPREHENSIVE, HIGH-RANKING blog post about: "${titleVariant}"
Primary keyword: "${topic.keyword}"

${contentAngle}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ABOUT QUICKTOOLIFY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- 240+ free online tools: Image, PDF, Video, Audio, SEO, Developer, AI tools
- Zero signup, zero watermark, zero cost — forever free
- Files never leave the browser on most tools (privacy first)
- Website: ${SITE}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
INTERNAL LINKS TO USE NATURALLY IN CONTENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
You MUST include at least 3–5 of these links naturally in the blog body:
${internalLinks}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚠️ WORD COUNT REQUIREMENT — MANDATORY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The "content" field MUST be AT LEAST 2000 words. Count carefully.
Google ranks long-form content. Short content = no ranking.
DO NOT summarize or cut sections. Write EVERY section in FULL.
If you finish early, expand each section with more detail.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTENT STRUCTURE (MINIMUM 2000 WORDS — STRICTLY ENFORCED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## [Engaging Title — use the given title]

### Introduction (200–250 words — DO NOT SHORTEN)
- Open with a vivid real-world scenario/problem the reader faces right now
- Explain why existing solutions fail or cost money
- State exactly what this guide will teach
- Mention QuickToolify's free tool as the instant solution
- Include primary keyword naturally in first 100 words
- End with a hook that makes the reader want to continue

### What Is [Topic]? A Complete Overview (200–250 words — DO NOT SHORTEN)
- Thorough explanation of the concept/tool/technique
- Why it matters in 2025/2026
- Who needs this (be specific: job titles, scenarios)
- Real-world use cases with concrete examples
- Common misconceptions to address

### How to Use QuickToolify's Free Tool — Step by Step (300–350 words — DO NOT SHORTEN)
- Step 1: Go to [tool URL from internal links above] — describe the interface
- Step 2 through Step 6: Detailed numbered steps with exact UI element names
- What to expect at each step (output quality, speed, file size)
- Include 2 inline links from the internal links list
- Troubleshooting tip at the end

### Key Features — Why QuickToolify Beats Every Paid Tool (200–250 words — DO NOT SHORTEN)
Write a full paragraph for EACH feature, not just a bullet:
✅ **100% Free Forever** — explain what "free" really means (no trial, no credit card, no upgrade prompts)
✅ **Zero Signup Required** — explain privacy benefit and instant access
✅ **No Watermark** — explain why watermarks hurt professional work
✅ **Browser-Based Processing** — explain the privacy and convenience advantage in detail
✅ **Auto-Delete After Processing** — explain GDPR compliance and file safety
✅ **Works on Any Device** — mobile, tablet, desktop, any OS

### Comparison Table: QuickToolify vs Top Competitors (200–250 words — DO NOT SHORTEN)
Write 2 paragraphs of context before and after the table.
Compare QuickToolify vs 3 real competitors (ilovepdf, smallpdf, remove.bg, tinypng, Adobe, Canva — pick relevant ones).
| Feature | QuickToolify | [Competitor 1] | [Competitor 2] | [Competitor 3] |
|---------|-------------|----------------|----------------|----------------|
| Price | Free Forever | Freemium | Paid | Freemium |
| Signup Required | No | Yes | Yes | Yes |
| Watermark | No | Yes (free tier) | No | Yes (free tier) |
| File Size Limit | Generous | Limited | Limited | Limited |
| Privacy | Browser-based | Server upload | Server upload | Server upload |
| Speed | Instant | Fast | Medium | Fast |
| Mobile Support | Yes | Partial | Yes | Yes |
Conclude: explain why QuickToolify wins for most users.

### Pro Tips & Power User Tricks (200–250 words — DO NOT SHORTEN)
- 5 specific pro tips with detailed explanations (not just bullets)
- Real workflow examples (e.g., "If you're a freelance designer who needs to...")
- Include 2 more internal links from the list naturally in context
- A lesser-known feature or use case most users miss

### Real-World Use Cases — Who Benefits Most? (200–250 words — DO NOT SHORTEN)
Write a full paragraph for each of these 5 user types:
1. **Students** — specific academic scenario
2. **Freelancers & Designers** — client work scenario
3. **Small Business Owners** — business operations scenario
4. **Content Creators & Bloggers** — content production scenario
5. **Remote Workers & Teams** — collaboration scenario

### Common Mistakes to Avoid (150–200 words — DO NOT SHORTEN)
- 4–5 mistakes users make when doing this task
- How QuickToolify prevents or solves each mistake
- Quick tips for best results

### ❓ Frequently Asked Questions — 10 Q&As (400–450 words — DO NOT SHORTEN)
Write EXACTLY 10 Q&As. Each answer must be 3–4 sentences minimum.
Format EXACTLY as:
**Q: [Question]**
A: [Detailed answer, 3–4 sentences minimum]

Cover ALL of these topics:
1. Is it completely free? (no hidden fees angle)
2. Do I need to create an account or sign up?
3. Is my file/data safe? (privacy angle)
4. What file formats are supported?
5. Is there a file size limit?
6. How does the output quality compare to paid tools?
7. Does it work on iPhone/Android/mobile?
8. How fast is the processing?
9. How does it compare to [main competitor]?
10. Can I use it for commercial/professional projects?

### Conclusion & Final Thoughts (150–200 words — DO NOT SHORTEN)
- Powerful summary of why this is the best free solution
- Reiterate top 3 benefits with brief elaboration
- Strong CTA: [Try ${topic.keyword} free →](${SITE}/tools/${topic.toolSlug})
- Mention the broader QuickToolify ecosystem: 240+ tools, all free, no signup ever

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SEO REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Primary keyword "${topic.keyword}" — use 8–10 times naturally throughout
- Secondary keywords: "free online", "no signup", "no watermark", "browser-based" — use 3–4x each
- LSI keywords: related terms, synonyms — vary the language
- seoTitle: 50–60 chars, primary keyword first
- seoDescription: 150–160 chars, includes keyword + "free" + CTA + differentiator
- slug: lowercase, hyphens only, 40–60 chars (e.g., "compress-pdf-free-online-2026")
- tags: 8–10 relevant tags (strings, no special chars)
- category: "${topic.category}"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT FORMAT — CRITICAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Return ONLY valid JSON — no text before or after the JSON object.
{
  "title": "...",
  "slug": "...",
  "excerpt": "2 engaging sentences, under 160 chars total",
  "content": "full markdown blog — MUST BE 2000+ WORDS — do not cut sections",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5", "tag6", "tag7", "tag8"],
  "category": "${topic.category}",
  "seoTitle": "...",
  "seoDescription": "..."
}

CRITICAL REMINDER: Count your words. The content field must have 2000+ words.
If any section feels short, expand it. Do not skip any section.
Escape all quotes inside strings properly.`
}

// ─── JSON Parser ──────────────────────────────────────────────────────────────

function parseGeminiResponse(raw: string): {
  title: string
  slug: string
  excerpt: string
  content: string
  tags: string[]
  category: string
  seoTitle: string
  seoDescription: string
} {
  // 1. Strip markdown code fences (```json ... ```)
  let stripped = raw
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```\s*$/i, '')
    .trim()

  // 2. Extract JSON object if wrapped in extra text
  const objMatch = stripped.match(/\{[\s\S]*\}/)
  if (objMatch) stripped = objMatch[0]

  // 3. Fix bad control characters inside JSON string values
  //    Walk through char-by-char: inside a string, replace raw \n \r \t with escaped versions
  function sanitizeJSON(input: string): string {
    // Step A — Pre-pass: fix trailing commas (,] -> ]  (before stateful sanitization)
    let cleaned = input
      .replace(/,(\s*[}\]])/g, '$1')
      .replace(/\x00/g, '')

    // Step B — Aggressive char walk: inside strings, escape ALL unescaped quotes and controls
    let result = ''
    let inString = false
    let escaped = false
    // Stack tracks quoteDepth = 0 (to know where objects/arrays to sanity check for unclosed
    for (let i = 0; i < cleaned.length; i++) {
      const ch = cleaned[i]
      if (escaped) {
        // Keep valid escape but ensure only standard JSON escapes
        result += ch
        escaped = false
        continue
      }
      if (!inString && (ch === '{' || ch === '[')) {
        result += ch
        continue
      }
      if (!inString && (ch === '}' || ch === ']')) {
        // strip any preceding comma already done above
        result += ch
        continue
      }
      if (ch === '\\' && inString) {
        escaped = true
        result += ch
        continue
      }
      if (ch === '"') {
        if (!inString) {
          inString = true
          result += ch
          continue
        }
        // We are IN a string. Look ahead non-greedy: if next non-space char is
        // either : , } ] or EOL — this is the closing quote
        // Otherwise it's an unescaped literal quote inside value -> escape it
        let j = i + 1
        while (j < cleaned.length && /\s/.test(cleaned[j])) j++
        const next = cleaned[j]
        const isClosing = next === undefined || next === ':' || next === ',' || next === '}' || next === ']'
        if (isClosing) {
          inString = false
          result += ch
        } else {
          result += '\\"'
        }
        continue
      }
      if (inString) {
        const code = ch.charCodeAt(0)
        if (ch === '\n') { result += '\\n'; continue }
        if (ch === '\r') { result += '\\r'; continue }
        if (ch === '\t') { result += '\\t'; continue }
        if (code < 0x20) { result += `\\u${code.toString(16).padStart(4, '0')}`; continue }
        if (ch === '\\') { result += '\\\\'; continue }
        result += ch
      } else {
        result += ch
      }
    }
    return result
  }

  // 4. Last-resort extraction: pull required fields from raw text with heuristics
  function extractByHeuristically(rawText: string): { title: string; slug: string; excerpt: string; content: string; tags: string[]; category: string; seoTitle: string; seoDescription: string } | null {
    const t = rawText
    const grab = (k: string): string | null => {
      const re = new RegExp(`"${k}"\\s*:\\s*"((?:\\\\.|[^"\\\\])*)"`, 'is')
      const m = t.match(re)
      return m ? m[1].replace(/\\"/g, '"').replace(/\\\\/g, '\\') : null
    }
    const grabArr = (k: string): string[] => {
      const re = new RegExp(`"${k}"\\s*:\\s*\\[([^\\]]*)\\]`, 'is')
      const m = t.match(re)
      if (!m) return []
      return (m[1].match(/"((?:\\.|[^"\\])*)"/g) || [])
        .map(s => s.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\'))
        .filter(Boolean)
    }
    const title = grab('title')
    const slug = grab('slug')
    const content = grab('content')
    if (!title || !slug || !content || content.length < 200) return null
    const excerpt = grab('excerpt') || content.replace(/[#*`>\n]/g, ' ').trim().slice(0, 160)
    const tags = grabArr('tags')
    const category = grab('category') || 'Tools & Guides'
    return {
      title,
      slug: slug.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, ''),
      excerpt,
      content,
      tags,
      category,
      seoTitle: grab('seoTitle') || grab('seo_title') || title,
      seoDescription: grab('seoDescription') || grab('seo_description') || excerpt,
    }
  }

  let parsed: Record<string, unknown>

  try {
    parsed = JSON.parse(stripped)
  } catch {
    try {
      parsed = JSON.parse(sanitizeJSON(stripped))
    } catch (e2) {
      const heur = extractByHeuristically(raw)
      if (heur) {
        return heur
      }
      throw new Error(`JSON parse failed after sanitization: ${e2 instanceof Error ? e2.message : String(e2)}`)
    }
  }

  if (!parsed.title || !parsed.content || !parsed.slug) {
    throw new Error('AI response missing required fields: title, content, or slug')
  }

  return {
    title: String(parsed.title),
    slug: String(parsed.slug).toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, ''),
    excerpt: String(parsed.excerpt || ''),
    content: String(parsed.content),
    tags: Array.isArray(parsed.tags) ? parsed.tags.map(String) : [],
    category: String(parsed.category || 'Tools & Guides'),
    seoTitle: String(parsed.seoTitle || parsed.title),
    seoDescription: String(parsed.seoDescription || parsed.excerpt || ''),
  }
}

// ─── Image Injection ──────────────────────────────────────────────────────────

/**
 * Injects the Pexels image + attribution right after the first heading in content.
 * Falls back gracefully if no image is available.
 */
function injectImageIntoContent(content: string, imageMarkdown: string): string {
  // Insert after the first ## heading (title line)
  const headingMatch = content.match(/^(##[^\n]+\n)/m)
  if (headingMatch && headingMatch.index !== undefined) {
    const insertAt = headingMatch.index + headingMatch[0].length
    return (
      content.slice(0, insertAt) +
      '\n' + imageMarkdown + '\n\n' +
      content.slice(insertAt)
    )
  }
  // Fallback: prepend to content
  return imageMarkdown + '\n\n' + content
}

// ─── Reading Time ─────────────────────────────────────────────────────────────

function calcReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).length
  const minutes = Math.max(1, Math.ceil(words / 200))
  return `${minutes} min read`
}

// ─── Quality Gate ─────────────────────────────────────────────────────────────

/**
 * Validates a generated blog post before it is saved to Supabase and published.
 *
 * Checks implemented:
 *   1. Required fields present (title, slug, content, excerpt)
 *   2. Minimum content length (800 words — rejects empty/stub responses)
 *   3. Title uniqueness — slug must not already exist in Supabase
 *   4. At least one internal link to quicktoolify.com is present
 *   5. No placeholder/fallback content from the AI
 *
 * Returns null when all checks pass, or a string describing the failure.
 * Does NOT add fabricated claims, sources, or author credentials.
 */
async function validatePost(post: BlogPost): Promise<string | null> {
  // 1. Required fields
  if (!post.title?.trim()) return 'title is empty'
  if (!post.slug?.trim())  return 'slug is empty'
  if (!post.excerpt?.trim()) return 'excerpt is empty'
  if (!post.content?.trim()) return 'content is empty'

  // 2. Minimum word count — guards against stub/truncated AI responses
  const wordCount = post.content.trim().split(/\s+/).length
  if (wordCount < 800) {
    return `content too short (${wordCount} words, minimum 800)`
  }

  // 3. No obvious placeholder text from the AI
  const placeholders = [
    '[insert', '[add ', '[your ', '{{', 'PLACEHOLDER',
    'lorem ipsum', 'TODO:', 'FIXME:', '...\n...',
  ]
  const lowerContent = post.content.toLowerCase()
  for (const p of placeholders) {
    if (lowerContent.includes(p.toLowerCase())) {
      return `content contains placeholder text: "${p}"`
    }
  }

  // 4. At least one internal link to the site
  if (!post.content.includes('quicktoolify.com')) {
    return 'content missing internal link to quicktoolify.com'
  }

  // 5. Slug uniqueness check via Supabase
  try {
    const existingSlugs = await getAllBlogSlugs()
    // Strip year-month suffix for base comparison
    const base = post.slug.replace(/-\d{4}-\d{2}(-[a-z0-9]{4})?$/, '')
    const isDuplicate = existingSlugs.some(s => {
      const existingBase = s.replace(/-\d{4}-\d{2}(-[a-z0-9]{4})?$/, '')
      return existingBase === base
    })
    if (isDuplicate) {
      return `slug "${post.slug}" (base: "${base}") already published this topic`
    }
  } catch {
    // If Supabase check fails, log but don't block — duplicate-key retry handles it
    console.warn('[QualityGate] Could not check slug uniqueness — proceeding')
  }

  return null // all checks passed
}

// ─── Main Export ──────────────────────────────────────────────────────────────

/**
 * Generates a blog post and saves it to Supabase.
 *
 * @param topic  Optional keyword string (must match a BlogTopic.keyword).
 *               If omitted, picks the next unpublished topic automatically.
 * @returns      { success, post } on success or { success: false, error } on failure.
 */
// ─── Smart Topic Selection — GSC + Trending + Priority ───────────────────────
/**
 * Selects the BEST topic to write about based on:
 * 1. GSC queries at position 5-30 (easiest to rank — already showing)
 * 2. High-CPC Tier 1 topics (USA/UK audience — better AdSense revenue)
 * 3. Topics not yet written (deduplicate)
 * 4. Random from remaining unused topics (fallback)
 */
async function getSmartTopic(usedKeywords: string[]): Promise<BlogTopic> {
  const { getNextTopic, BLOG_TOPICS } = await import('./blog-topics')

  // Filter out already-used topics
  const available = BLOG_TOPICS.filter(t => !usedKeywords.includes(t.keyword))
  if (available.length === 0) {
    console.log('[BlogGen] All topics used — starting over with random selection')
    return BLOG_TOPICS[Math.floor(Math.random() * BLOG_TOPICS.length)]
  }

  // Try to get GSC query data — find queries at position 5-30 (easiest to rank)
  try {
    const SITE_URL = 'sc-domain:quicktoolify.com'
    const saJson = process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY
    if (saJson) {
      const sa = JSON.parse(saJson) as { client_email: string; private_key: string }
      const crypto = await import('crypto')
      const now = Math.floor(Date.now() / 1000)
      const payload = {
        iss: sa.client_email,
        scope: 'https://www.googleapis.com/auth/webmasters.readonly',
        aud: 'https://oauth2.googleapis.com/token',
        iat: now, exp: now + 3600,
      }
      const hdr = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url')
      const bdy = Buffer.from(JSON.stringify(payload)).toString('base64url')
      const sig = crypto.createSign('RSA-SHA256').update(`${hdr}.${bdy}`).sign(sa.private_key.replace(/\\n/g, '\n'), 'base64url')
      const jwt = `${hdr}.${bdy}.${sig}`
      const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
      })
      const tokenData = await tokenRes.json() as { access_token?: string }
      if (tokenData.access_token) {
        const endDate = new Date().toISOString().split('T')[0]
        const startDate = new Date(Date.now() - 28 * 86400000).toISOString().split('T')[0]
        const gscRes = await fetch(
          `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/searchAnalytics/query`,
          {
            method: 'POST',
            headers: { Authorization: `Bearer ${tokenData.access_token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
              startDate, endDate,
              dimensions: ['query'],
              rowLimit: 50,
              orderBy: [{ fieldName: 'impressions', sortOrder: 'DESCENDING' }],
            }),
          }
        )
        const gscData = await gscRes.json() as {
          rows?: Array<{ keys: string[]; impressions: number; position: number; clicks: number }>
        }

        if (gscData.rows && gscData.rows.length > 0) {
          // Find queries at position 5-30 with impressions (low-hanging fruit)
          const rankableQueries = gscData.rows.filter(r =>
            r.position >= 5 && r.position <= 30 && r.impressions >= 2
          )

          console.log(`[BlogGen] GSC: ${gscData.rows.length} queries, ${rankableQueries.length} in position 5-30`)

          // Try to match a GSC query to an available topic
          for (const q of rankableQueries) {
            const query = q.keys[0].toLowerCase()
            const matchedTopic = available.find(t =>
              query.includes(t.keyword.toLowerCase().split(' ')[0]) ||
              t.keyword.toLowerCase().includes(query.split(' ')[0]) ||
              t.titles.some(title => title.toLowerCase().includes(query))
            )
            if (matchedTopic) {
              console.log(`[BlogGen] GSC MATCH: query="${q.keys[0]}" pos=${q.position.toFixed(1)} → topic="${matchedTopic.keyword}"`)
              return matchedTopic
            }
          }
          console.log('[BlogGen] No GSC query matched available topics — using priority selection')
        }
      }
    }
  } catch (e) {
    console.warn('[BlogGen] GSC topic selection failed, using priority fallback:', String(e).slice(0, 100))
  }

  // Priority order: Tier 1 high-CPC topics first, then Tier 2
  const tier1Clusters = ['video-tools', 'image-tools', 'pdf-tools', 'seo-tools']
  const tier1Available = available.filter(t => tier1Clusters.includes(t.cluster))
  const pool = tier1Available.length > 0 ? tier1Available : available

  // Pick random from priority pool
  const selected = pool[Math.floor(Math.random() * pool.length)]
  console.log(`[BlogGen] Smart selection: "${selected.keyword}" (cluster: ${selected.cluster})`)
  return selected
}

export async function generateAndSave(
  topic?: string
): Promise<{ success: boolean; post?: BlogPost; error?: string }> {
  try {
    // 1. Resolve topic
    let selectedTopic: BlogTopic

    if (topic) {
      const found = getTopicByKeyword(topic)
      if (!found) {
        console.warn(`[BlogGen] Topic "${topic}" not found, using smart fallback`)
        const usedSlugs = await getAllBlogSlugs().catch(() => [] as string[])
        selectedTopic = await getSmartTopic(usedSlugs)
      } else {
        selectedTopic = found
      }
    } else {
      // Smart topic selection: GSC data → trending → random
      const usedSlugs = await getAllBlogSlugs().catch(() => [] as string[])
      selectedTopic = await getSmartTopic(usedSlugs)
    }

    // 2. Pick a random title variant from the topic's titles array
    const titleVariant =
      selectedTopic.titles[Math.floor(Math.random() * selectedTopic.titles.length)]

    console.log(`[BlogGen] Topic: "${selectedTopic.keyword}" | Title: "${titleVariant}"`)

    // 3. Build prompt and call AI (Groq primary, Gemini fallback)
    const prompt = buildPrompt(selectedTopic, titleVariant)
    const rawResponse = await callAI(prompt)

    // 4. Parse JSON response
    const parsed = parseGeminiResponse(rawResponse)

    // 5. Fetch Pexels image
    const pexelsImage = await fetchPexelsImage(selectedTopic.keyword, selectedTopic.category)
    let finalContent = parsed.content

    if (pexelsImage) {
      const attribution = buildPexelsAttribution(pexelsImage)
      const imageMarkdown = `![${pexelsImage.alt}](${pexelsImage.url})\n${attribution}`
      finalContent = injectImageIntoContent(finalContent, imageMarkdown)
      console.log(`[BlogGen] Pexels image injected: ${pexelsImage.url.slice(0, 60)}...`)
    } else {
      console.warn('[BlogGen] No Pexels image — using logo fallback')
    }

    // 6. Build final BlogPost object
    // Add year-month suffix to slug to avoid duplicates on same topic
    const yearMonth = new Date().toISOString().slice(0, 7).replace('-', '-')  // e.g. "2026-07"
    const baseSlug = parsed.slug
    const uniqueSlug = baseSlug.endsWith(yearMonth) ? baseSlug : `${baseSlug}-${yearMonth}`

    const post: BlogPost = {
      title: parsed.title,
      slug: uniqueSlug,
      excerpt: parsed.excerpt,
      content: finalContent,
      tags: parsed.tags,
      category: parsed.category,
      reading_time: calcReadingTime(finalContent),
      published_at: new Date().toISOString(),
      seo_title: parsed.seoTitle,
      seo_description: parsed.seoDescription,
      featured_image: pexelsImage
        ? pexelsImage.urlLarge
        : `${SITE}/logo/quicktoolify-logo.png`,
      viral_keywords: [selectedTopic.keyword, ...selectedTopic.relatedSlugs.slice(0, 4)],
    }

    console.log(`[BlogGen] Saving: "${post.title}" (${calcReadingTime(finalContent)})`)

    // 7. Quality gate — validate before saving or publishing
    const qualityError = await validatePost(post)
    if (qualityError) {
      console.warn(`[BlogGen] Quality gate failed: ${qualityError}`)
      return { success: false, error: `Quality gate: ${qualityError}` }
    }

    // 8. Save to Supabase — retry with random suffix if slug already exists
    let saveResult = await saveBlogToSupabase(post)
    if (!saveResult.success && saveResult.error?.includes('duplicate key')) {
      // Add random 4-char suffix to guarantee uniqueness
      const rand = Math.random().toString(36).slice(2, 6)
      post.slug = `${uniqueSlug}-${rand}`
      console.warn(`[BlogGen] Duplicate slug, retrying with: ${post.slug}`)
      saveResult = await saveBlogToSupabase(post)
    }
    if (!saveResult.success) {
      return { success: false, error: `Supabase save failed: ${saveResult.error}` }
    }

    console.log(`[BlogGen] ✅ Published: /blog/${post.slug}`)
    return { success: true, post }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error(`[BlogGen] ❌ Error: ${message}`)
    return { success: false, error: message }
  }
}
