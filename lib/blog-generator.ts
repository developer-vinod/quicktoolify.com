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
            max_tokens: 6000,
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
    generationConfig: { temperature: 0.75, maxOutputTokens: 8192 },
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

  // Detect if this is a Tier 1 topic (high CPC — USA/UK/Canada professional audience)
  const tier1Clusters = ['video-tools', 'image-tools', 'pdf-tools', 'seo-tools', 'productivity']
  const tier1Keywords = ['remote worker', 'professional', 'youtube', 'ai ', 'screen recorder', 'background remover', 'unblur', 'monetization', 'ghibli']
  const isTier1 = tier1Clusters.includes(topic.cluster) &&
    tier1Keywords.some(k => topic.keyword.toLowerCase().includes(k) || titleVariant.toLowerCase().includes(k))

  const contentAngle = isTier1
    ? `TIER 1 CONTENT ANGLE (USA/UK/Canada professional audience — CPC $1–$3):
- Emphasize: Productivity gains, Professional use cases, Privacy (browser-based, no upload)
- Emphasize: Works for businesses, freelancers, content creators, remote teams
- Tone: Professional yet accessible — like a tech-savvy colleague helping
- Comparisons: vs paid tools (Adobe, ilovepdf, remove.bg, Canva, Loom, OBS)
- Use cases: E-commerce, Marketing, Law/Finance, Remote work, Content creation
- CTA language: "Save hours", "Professional results", "Used by 1M+ creators"`
    : `TIER 2 CONTENT ANGLE (Global audience — volume-driven):
- Emphasize: 100% Free, Fast, Mobile-friendly, Easy steps, No technical knowledge
- Tone: Simple, friendly, step-by-step
- CTA language: "Free", "Instant", "No signup", "Works on any device"`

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
CONTENT STRUCTURE (TARGET: 1800–2200 WORDS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## [Engaging Title — use the given title]

### Introduction (150–200 words)
- Start with a relatable real-world problem
- State what this guide covers  
- Mention QuickToolify's free tool as the solution
- Include primary keyword naturally in first 100 words

### What Is [Topic]? (150–200 words)
- Clear explanation
- Who needs this and why
- Real-world use cases

### How to Use QuickToolify's Free Tool — Step by Step (250–300 words)
- Step 1: Go to [tool URL from internal links above]
- Step 2 through Step 5: Detailed numbered steps
- Include 1–2 inline links from the internal links list

### Key Features — Why QuickToolify Beats the Rest (150–200 words)
✅ 100% Free — no hidden charges ever
✅ No Signup — use instantly, no account needed
✅ No Watermark — clean, professional output
✅ Browser-Based — files never leave your device
✅ Auto-Delete — complete privacy guaranteed

### Comparison Table (150–200 words)
Compare QuickToolify vs 2–3 real competitors (like ilovepdf, smallpdf, remove.bg, tinypng based on topic).
| Feature | QuickToolify | [Competitor 1] | [Competitor 2] |
|---------|-------------|----------------|----------------|
Show QuickToolify winning on: price (free), no signup, no watermark, privacy, speed.

### Pro Tips & Advanced Usage (150–200 words)
- 3–4 practical tips
- Include 1–2 more internal links from the list above naturally

### Use Cases — Who Uses This? (150–200 words)
5 specific user types with real scenarios (students, freelancers, developers, small businesses, content creators)

### ❓ FAQ — 8 Frequently Asked Questions (300–350 words)
Format EXACTLY as:
**Q: [Question]**
A: [Answer, 2–3 sentences]

Cover: is it free, signup required, file safety/privacy, quality, formats, limits, mobile support, comparison with paid tools

### Conclusion (100–150 words)
- Summarize key benefits
- Clear CTA: [Try ${topic.keyword} free →](${SITE}/tools/${topic.toolSlug})
- Mention 240+ tools, all free, no signup

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SEO REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Primary keyword "${topic.keyword}" — use 5–7 times
- Secondary keywords: "free online", "no signup", "no watermark", "browser-based" — use 2–3x each
- seoTitle: 50–60 chars, primary keyword first
- seoDescription: 150–160 chars, includes keyword + "free" + call to action
- slug: lowercase, hyphens only, 40–60 chars (e.g., "compress-pdf-free-online-2026")
- tags: 6–8 relevant tags (strings, no special chars)
- category: "${topic.category}"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT FORMAT — CRITICAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Return ONLY valid JSON — no text before or after the JSON object.
{
  "title": "...",
  "slug": "...",
  "excerpt": "2 engaging sentences, under 160 chars total",
  "content": "full markdown blog (1800+ words with all internal links)",
  "tags": ["tag1", "tag2"],
  "category": "${topic.category}",
  "seoTitle": "...",
  "seoDescription": "..."
}

IMPORTANT: Escape all quotes inside strings. content must be 1800+ words of markdown.`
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
    let result = ''
    let inString = false
    let escaped = false
    for (let i = 0; i < input.length; i++) {
      const ch = input[i]
      if (escaped) {
        result += ch
        escaped = false
        continue
      }
      if (ch === '\\' && inString) {
        escaped = true
        result += ch
        continue
      }
      if (ch === '"') {
        inString = !inString
        result += ch
        continue
      }
      if (inString) {
        // Replace raw control characters with their JSON escape sequences
        const code = ch.charCodeAt(0)
        if (ch === '\n') { result += '\\n'; continue }
        if (ch === '\r') { result += '\\r'; continue }
        if (ch === '\t') { result += '\\t'; continue }
        if (code < 0x20) { result += `\\u${code.toString(16).padStart(4, '0')}`; continue }
      }
      result += ch
    }
    return result
  }

  let parsed: Record<string, unknown>

  try {
    parsed = JSON.parse(stripped)
  } catch {
    try {
      parsed = JSON.parse(sanitizeJSON(stripped))
    } catch (e2) {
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

// ─── Main Export ──────────────────────────────────────────────────────────────

/**
 * Generates a blog post and saves it to Supabase.
 *
 * @param topic  Optional keyword string (must match a BlogTopic.keyword).
 *               If omitted, picks the next unpublished topic automatically.
 * @returns      { success, post } on success or { success: false, error } on failure.
 */
export async function generateAndSave(
  topic?: string
): Promise<{ success: boolean; post?: BlogPost; error?: string }> {
  try {
    // 1. Resolve topic
    let selectedTopic: BlogTopic

    if (topic) {
      const found = getTopicByKeyword(topic)
      if (!found) {
        console.warn(`[BlogGen] Topic "${topic}" not found, using random fallback`)
        // Graceful fallback: use random topic instead of failing
        const usedSlugs = await getAllBlogSlugs().catch(() => [] as string[])
        selectedTopic = getNextTopic(usedSlugs)
      } else {
        selectedTopic = found
      }
    } else {
      // Fetch already-published keywords from Supabase to avoid repeats
      const usedSlugs = await getAllBlogSlugs().catch(() => [] as string[])
      selectedTopic = getNextTopic(usedSlugs)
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

    // 7. Save to Supabase — retry with random suffix if slug already exists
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
