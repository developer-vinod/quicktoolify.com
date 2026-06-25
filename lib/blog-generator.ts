import Groq from 'groq-sdk'
import { saveBlogToSupabase, type BlogPost } from './blog-supabase'

function getGroq() {
  return new Groq({ apiKey: process.env.GROQ_API_KEY })
}

const SITE = 'https://www.quicktoolify.com'

// Topics covering all QuickToolify tool categories for SEO
const BLOG_TOPICS = [
  // Image tools
  'How to compress images without losing quality — Free online guide 2026',
  'Remove background from images free — No signup, no watermark guide',
  'Convert JPG to PNG online free — Complete guide with best tools',
  'AI image generator free — How to create images from text prompts',
  'Resize images online free — Best tools compared',
  'WebP vs JPG vs PNG — Which format is best for your website',
  'How to crop images online free without installing software',
  'Upscale image resolution with AI — Free online tools guide',
  // PDF tools
  'Convert PDF to Word online free — Step by step guide 2026',
  'Compress PDF file size online free — Best methods compared',
  'Merge multiple PDF files free — Top 5 online tools',
  'PDF to Image converter free — Extract pages as JPG or PNG',
  'Split PDF online free — How to extract specific pages',
  // Video & Audio tools
  'Convert video to MP3 free online — No app download needed',
  'Screen recorder online free — Record without installing software',
  'MP3 cutter online free — Trim audio and make ringtones guide',
  'Reverse video online free — How to play videos backwards',
  'Audio normalizer free online — Fix volume levels in seconds',
  // SEO tools
  'Free SEO tools every website owner should use in 2026',
  'How to check H1 tags on any website — Free online tool guide',
  'Generate XML sitemap for free — Complete step by step guide',
  'Canonical URL checker free — How to find duplicate content issues',
  'Schema markup generator free — Boost Google rich results',
  'Robots.txt generator free — Block and allow crawlers properly',
  // Developer tools
  'JSON formatter and validator online free — Developer guide',
  'QR code generator free — Create custom QR codes in seconds',
  'JWT decoder online free — How to read JWT tokens instantly',
  'Convert Unix timestamp to date free — Epoch converter guide',
  'Number base converter online free — Binary, decimal, hex explained',
  'Random password generator free — How to create secure passwords',
  // Text & AI tools
  'AI grammar checker free — Fix English errors instantly',
  'Plagiarism checker free online — Check for duplicate content',
  'Paraphrase tool free — Rewrite text without plagiarism',
  'AI article generator free — Write blog posts automatically',
  'Word counter online free — Count words, characters and sentences',
  // Random & Utility tools
  'Random name picker free — Fair selection for contests and giveaways',
  'Generate random color palettes free — HEX, RGB, HSL instantly',
  'File metadata extractor — How to view hidden file info online',
  'IP address lookup free — Find location, ISP and ASN',
  'Random team generator free — Split groups fairly for any activity',
  // Comparison / VS articles
  'QuickToolify vs SmallPDF — Which free PDF tool is better?',
  'QuickToolify vs TinyPNG — Best free image compressor compared',
  'QuickToolify vs Remove.bg — Free background removal tools compared',
  'Best free online tools platform 2026 — QuickToolify complete review',
  'Top 10 free online tools every student needs in 2026',
  'Top 10 free tools for freelancers and content creators 2026',
  'Free tools for developers — 35+ utilities in one platform',
  // How-to guides
  'How to edit PDF files online free without Adobe',
  'How to generate AI images for free — No credit card needed',
  'How to check website SEO for free — Complete audit guide',
  'How to record your screen online without installing anything',
  'How to convert any file format online for free',
]

const VIRAL_KEYWORDS = [
  'free online tools', 'no signup', 'no watermark', 'browser based', '100% free',
  'instant results', 'no install', 'QuickToolify', 'free forever', 'privacy first',
  'AI powered', 'image tools free', 'PDF tools free', 'SEO tools free', 'developer tools free',
]

function getRandomTopic(): string {
  return BLOG_TOPICS[Math.floor(Math.random() * BLOG_TOPICS.length)]
}

function getFeaturedImage(topic: string): string {
  // Use QuickToolify's own logo as featured image
  return `${SITE}/logo/quicktoolify-logo.png`
}

function getCategory(topic: string): string {
  const t = topic.toLowerCase()
  if (t.includes('image') || t.includes('photo') || t.includes('jpg') || t.includes('png') || t.includes('webp') || t.includes('compress')) return 'Image Tools'
  if (t.includes('pdf')) return 'PDF Tools'
  if (t.includes('video') || t.includes('mp3') || t.includes('audio') || t.includes('screen record')) return 'Video & Audio Tools'
  if (t.includes('seo') || t.includes('sitemap') || t.includes('schema') || t.includes('robots') || t.includes('canonical')) return 'SEO Tools'
  if (t.includes('developer') || t.includes('json') || t.includes('jwt') || t.includes('qr') || t.includes('epoch') || t.includes('base64')) return 'Developer Tools'
  if (t.includes('ai') || t.includes('grammar') || t.includes('plagiarism') || t.includes('paraphrase') || t.includes('article')) return 'AI & Text Tools'
  if (t.includes('vs') || t.includes('compare') || t.includes('best') || t.includes('top')) return 'Tools Comparison'
  return 'Free Tools Guide'
}

export async function generateBlogPost(topic?: string): Promise<BlogPost> {
  const selectedTopic = topic || getRandomTopic()
  const category = getCategory(selectedTopic)

  const relevantKeywords = VIRAL_KEYWORDS.slice(0, 6)

  const prompt = `You are an expert SEO content writer for QuickToolify — a completely free online tools platform with 240+ tools. No signup, no watermark, 100% free forever.

Write a COMPREHENSIVE, HIGH-QUALITY blog post about: "${selectedTopic}"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ABOUT QUICKTOOLIFY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- 240+ free online tools across 15 categories
- Zero signup required — open any tool and use instantly
- No watermark on any output file
- Files auto-deleted after processing — complete privacy
- Most tools run 100% in browser (files never leave device)
- Categories: Image, PDF, Video, Audio, SEO, Developer, Text, AI, Calculator, Random tools
- Website: https://www.quicktoolify.com
- Built in India, used worldwide

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LANGUAGE STYLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Write in clear, engaging English
- Conversational yet professional
- Use emojis naturally: 🛠️ ✅ ⚡ 🆓 🔒 📱 💡 🎯
- Short paragraphs, easy to scan
- Real examples and use cases

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTENT STRUCTURE (TARGET: 1800-2200 WORDS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## [Engaging Title with Main Keyword]

### Introduction (150-200 words)
- Start with a relatable problem
- State what this guide covers
- Mention QuickToolify as the solution naturally

### What is [Topic]? / Why You Need It (200-250 words)
- Clear explanation
- Real-world use cases with examples
- Who benefits from this tool

### How to Use QuickToolify's [Tool] — Step by Step (250-300 words)
1. Go to [specific URL like https://www.quicktoolify.com/tools/[tool-slug]]
2. Step 2
3. Step 3
Include relevant internal links:
- Image tools: https://www.quicktoolify.com/category/image-tools
- PDF tools: https://www.quicktoolify.com/category/pdf-tools
- Video tools: https://www.quicktoolify.com/category/video-tools
- Audio tools: https://www.quicktoolify.com/category/audio-tools
- SEO tools: https://www.quicktoolify.com/category/seo-tools
- Developer tools: https://www.quicktoolify.com/category/developer-tools
- All tools: https://www.quicktoolify.com/tools

### Key Features — What Makes QuickToolify Better (150-200 words)
✅ 100% Free — no hidden charges ever
✅ No Signup — use instantly
✅ No Watermark — clean professional output
✅ Browser-Based — files never leave your device
✅ Auto-Delete — complete privacy
✅ Works Everywhere — mobile, desktop, all browsers

### Comparison Table — QuickToolify vs Competitors (150-200 words)
| Feature | QuickToolify | [Competitor 1] | [Competitor 2] |
|---------|-------------|----------------|----------------|
| Price | FREE | Freemium | Paid |
| Signup | ❌ Not Required | ✅ Required | ✅ Required |
| Watermark | ❌ Never | ✅ On free tier | ✅ Yes |
Show QuickToolify as the clear winner.

### Pro Tips & Advanced Usage (150-200 words)
3-4 practical tips users might not know

### Use Cases — Who Uses This Tool? (150-200 words)
5 specific user types with scenarios

### ❓ FAQ — Frequently Asked Questions (250-300 words)
EXACTLY 5 FAQs in this format:
**Q: [Question about the topic]**
A: [Clear answer, 2-3 sentences]

Cover: is it free, signup required, file privacy/safety, quality, supported formats/limits

### Get Started Free — Conclusion (100 words)
- Clear CTA to try QuickToolify
- [Try it free →](https://www.quicktoolify.com)
- Mention 240+ tools, no signup, 100% free

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SEO REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Primary keywords (use 5-7x): ${relevantKeywords.slice(0, 3).join(', ')}
- Secondary keywords (2-3x): ${relevantKeywords.slice(3).join(', ')}
- seoTitle: Under 60 chars, main keyword first
- seoDescription: 150-160 chars, includes keyword + "free" + CTA
- slug: English, lowercase, hyphens only (e.g., "compress-image-free-online")
- tags: 5-8 relevant tags, no spaces

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT FORMAT — CRITICAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Output ONLY valid JSON. No markdown outside JSON.
{"title":"...","slug":"...","excerpt":"...","content":"...","tags":["..."],"category":"${category}","seoTitle":"...","seoDescription":"..."}

"content" = full markdown blog post (1800+ words)
"excerpt" = 2 engaging sentences under 160 chars total`

  const response = await getGroq().chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      {
        role: 'system',
        content: 'You are an expert SEO content writer specializing in free online tools and software. You write clear, helpful, well-structured articles that rank on Google. Your content is detailed, practical, and optimized for search engines.',
      },
      { role: 'user', content: prompt },
    ],
    temperature: 0.7,
    max_tokens: 4000,
    response_format: { type: 'json_object' },
  })

  const raw = response.choices[0]?.message?.content || ''
  // AI returns camelCase keys (seoTitle/seoDescription); BlogPost uses snake_case,
  // so type parsed loosely to accept both forms.
  let parsed: Partial<BlogPost> & Record<string, unknown>

  try {
    parsed = JSON.parse(raw)
  } catch {
    const match = raw.match(/\{[\s\S]*\}/)
    if (!match) throw new Error('No JSON in AI response')
    parsed = JSON.parse(match[0])
  }

  if (!parsed.title || !parsed.content || !parsed.slug) {
    throw new Error('AI response missing required fields')
  }

  const wordCount = (parsed.content || '').split(' ').length
  const readingTime = `${Math.ceil(wordCount / 200)} min read`

  const post: BlogPost = {
    title: parsed.title || '',
    slug: (parsed.slug || '').replace(/[^a-z0-9-]/g, ''),
    excerpt: parsed.excerpt || '',
    content: parsed.content || '',
    tags: parsed.tags || [],
    category: parsed.category || category,
    reading_time: readingTime,
    published_at: new Date().toISOString(),
    seo_title: (parsed.seoTitle as string) || parsed.title || '',
    seo_description: (parsed.seoDescription as string) || parsed.excerpt || '',
    featured_image: getFeaturedImage(selectedTopic),
    viral_keywords: relevantKeywords,
  }

  return post
}

export async function generateAndSave(topic?: string): Promise<{ success: boolean; post?: BlogPost; error?: string }> {
  try {
    const post = await generateBlogPost(topic)
    const result = await saveBlogToSupabase(post)
    if (!result.success) return { success: false, error: result.error }
    return { success: true, post }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}
