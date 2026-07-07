import { saveBlogToSupabase } from './blog-supabase';

function writeLog(level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS', module: string, message: string, extra?: unknown) {
  const prefix = `[${new Date().toISOString()}] [${level}] [${module}] ${message}`;
  if (extra !== undefined) console.log(prefix, extra);
  else console.log(prefix);
}

async function callAI(prompt: string): Promise<string> {
  // Priority 1: Groq (fastest, free)
  const groqKey = process.env.GROQ_API_KEY || process.env.NEXT_PUBLIC_GROQ_API_KEY
  if (groqKey) {
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${groqKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: 'You are an expert SEO content writer for QuickToolify.com. Always respond with valid JSON only.' },
            { role: 'user', content: prompt },
          ],
          temperature: 0.7,
          max_tokens: 4096,
          response_format: { type: 'json_object' },
        }),
      })
      if (res.ok) {
        const data = await res.json() as { choices?: Array<{ message?: { content?: string } }> }
        const content = data.choices?.[0]?.message?.content
        if (content) { writeLog('SUCCESS', 'BlogGenerator', 'Generated via Groq'); return content }
      }
    } catch (e) { writeLog('WARN', 'BlogGenerator', `Groq failed: ${e}`) }
  }

  // Priority 2: Google Gemini via AI SDK
  const geminiKey = process.env.GOOGLE_GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY
  if (geminiKey) {
    try {
      const { GoogleGenerativeAI } = await import('@google/generative-ai')
      const genAI = new GoogleGenerativeAI(geminiKey)
      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        generationConfig: { temperature: 0.7, maxOutputTokens: 4096, responseMimeType: 'application/json' },
      })
      const result = await model.generateContent(prompt)
      const content = result.response.text()
      if (content) { writeLog('SUCCESS', 'BlogGenerator', 'Generated via Gemini'); return content }
    } catch (e) { writeLog('WARN', 'BlogGenerator', `Gemini failed: ${e}`) }
  }

  // Priority 3: OpenRouter (Gemini Flash via proxy)
  const orKey = process.env.OPENROUTER_API_KEY
  if (orKey) {
    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${orKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://www.quicktoolify.com',
          'X-Title': 'QuickToolify Blog Generator',
        },
        body: JSON.stringify({
          model: 'google/gemini-flash-1.5',
          messages: [
            { role: 'system', content: 'You are an expert SEO content writer for QuickToolify.com. Always respond with valid JSON only.' },
            { role: 'user', content: prompt },
          ],
          temperature: 0.7,
          max_tokens: 4096,
          response_format: { type: 'json_object' },
        }),
      })
      if (res.ok) {
        const data = await res.json() as { choices?: Array<{ message?: { content?: string } }> }
        const content = data.choices?.[0]?.message?.content
        if (content) { writeLog('SUCCESS', 'BlogGenerator', 'Generated via OpenRouter'); return content }
      }
    } catch (e) { writeLog('WARN', 'BlogGenerator', `OpenRouter failed: ${e}`) }
  }

  throw new Error('All AI providers failed — check API keys in Vercel env vars')
}

export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  category: string;
  readingTime: string;
  publishedAt: string;
  seoTitle: string;
  seoDescription: string;
  featuredImage?: string;
  viralKeywords?: string[];
  reading_time: string;
  published_at?: string;
  seo_title?: string;
  seo_description?: string;
  featured_image?: string;
  viral_keywords?: string[];
}

const QUICKTOOLIFY_TOPICS = [
  // Image Tools
  'How to Compress Images Online Free Without Losing Quality — Complete Guide',
  'Best Free Background Remover Tools Online — No Signup Required',
  'How to Resize Images Online Free — Step by Step Guide 2026',
  'JPG to PNG Converter Free Online — Why and When to Convert',
  'AI Image Upscaler Free — How to Enhance Low Quality Photos',
  'Best Free Image Compressor Tools vs TinyPNG Comparison 2026',
  // PDF Tools
  'How to Compress PDF Online Free — Reduce PDF Size Without Quality Loss',
  'Merge PDF Files Online Free — Best Tools and How to Use',
  'PDF to Word Converter Free Online — Complete Guide 2026',
  'How to Split PDF Pages Online Free — Quick and Easy Method',
  // SEO Tools
  'Best Free SEO Tools for Beginners — No Signup Required 2026',
  'How to Check Website Speed Online Free — PageSpeed Guide',
  'Meta Tag Generator Free — How to Write Perfect SEO Meta Tags',
  'Free Keyword Density Checker — How to Optimize Your Content',
  // Developer Tools
  'JSON Formatter Online Free — Best Tools for Developers 2026',
  'How to Use Regex Tester Online Free — Complete Beginners Guide',
  'Base64 Encoder Decoder Free Online — What It Is and How to Use',
  'SQL Formatter Online Free — Clean and Beautify Your SQL Queries',
  // Text Tools
  'Best Free Word Counter Tools Online — Features Comparison 2026',
  'How to Use Grammar Checker Free Online — Improve Your Writing',
  'Free Plagiarism Checker Online — How Accurate Are They?',
  'Text to Speech Free Online — Best Tools for 2026',
  // AI Tools
  'Best Free AI Writing Tools Online — No Signup No Watermark 2026',
  'How to Use AI Article Generator Free — Tips and Tricks',
  'Free AI Content Generator vs Paid Tools — Which is Better?',
  // Video/Audio Tools  
  'How to Convert Video to MP3 Online Free — Quick Guide',
  'Free Video Compressor Online — Reduce Video Size Without Quality Loss',
  'Audio Converter Free Online — Best Formats and Tools 2026',
  // Productivity
  'Best Free Online Tools for Students — No Signup Required',
  'Top 10 Free Online Tools for Marketers and Content Creators',
  'Best Free Tools for Developers — No Registration Needed 2026',
  'How QuickToolify Replaces 10 Paid Tools for Free',
  'Free Online Tools vs Paid Software — What You Really Need',
];

const FEATURED_IMAGES: Record<string, string> = {
  'image':    'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png',
  'pdf':      'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png',
  'seo':      'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png',
  'default':  'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png',
};

function getFeaturedImage(topic: string): string {
  const lower = topic.toLowerCase();
  if (lower.includes('image') || lower.includes('photo') || lower.includes('jpg') || lower.includes('png')) return FEATURED_IMAGES['image'];
  if (lower.includes('pdf')) return FEATURED_IMAGES['pdf'];
  if (lower.includes('seo') || lower.includes('keyword')) return FEATURED_IMAGES['seo'];
  return FEATURED_IMAGES['default'];
}

export async function generateBlogPost(topic?: string): Promise<BlogPost> {
  const selectedTopic = topic || QUICKTOOLIFY_TOPICS[Math.floor(Math.random() * QUICKTOOLIFY_TOPICS.length)];
  writeLog('INFO', 'BlogGenerator', `Generating blog post with Gemini for: ${selectedTopic}`);

  const prompt = `You are an expert SEO content writer for QuickToolify.com — a free online tools platform with 240+ AI-powered tools. No signup, no watermark, 100% free forever.

Write a COMPREHENSIVE, HIGH-QUALITY SEO blog post about: "${selectedTopic}"

ABOUT QUICKTOOLIFY:
- 240+ free online tools: image tools, PDF tools, SEO tools, developer tools, text tools, video/audio tools, AI writer tools
- 100% free forever, no signup required, no watermark
- Browser-based — files never uploaded to servers
- URL: https://www.quicktoolify.com

TONE & STYLE:
- Professional but friendly and helpful
- Clear, simple English that's easy to understand
- Target audience: students, freelancers, marketers, developers, small business owners
- Include real tips, comparisons, and actionable advice

CONTENT STRUCTURE (TARGET: 1500-2000 WORDS):

## [SEO-Optimized Title with Main Keyword]

### Introduction (120-150 words)
- Hook the reader with a relatable problem
- State what they'll learn
- Mention the main keyword naturally

### What is [Topic]? (200-250 words)
- Clear explanation with practical examples
- Why people need this
- 4-5 key facts/benefits in bullet points

### How to [Do Topic] — Step by Step Guide (250-300 words)
- Clear numbered steps
- Include link to QuickToolify relevant tool
- Practical tips for best results

### Best Free Tools Comparison Table (150-200 words)
| Feature | QuickToolify ⭐ | Tool 2 | Tool 3 |
|---------|---------------|--------|--------|
- Show QuickToolify advantages: 100% free, no signup, no watermark, unlimited use

### Pro Tips & Best Practices (200-250 words)
- 5-6 expert tips
- Common mistakes to avoid
- When to use which format/approach

### Why QuickToolify is the Best Free Option (150-200 words)
- ✅ 100% Free Forever — no hidden fees
- ✅ No Signup Required — instant access
- ✅ No Watermark — professional output
- ✅ Browser-Based — files stay private
- ✅ 240+ Tools — one platform for everything
- Include call-to-action: [Try it free at QuickToolify](https://www.quicktoolify.com)

### FAQ (200-250 words)
5 FAQs covering common questions users search on Google.
**Q: [Question]**
A: [2-3 sentence answer]

SEO REQUIREMENTS:
- seoTitle: Under 60 chars, include main keyword
- seoDescription: 150-160 chars, include keyword + free + CTA
- slug: lowercase, hyphens only (e.g., "compress-images-online-free-guide")
- tags: 5-7 relevant tags
- category: Pick one: Image Tools / PDF Tools / SEO Tools / Developer Tools / Text Tools / AI Tools / Video Tools / Productivity

OUTPUT FORMAT — OUTPUT ONLY VALID JSON, NO OTHER TEXT:
{"title":"...","slug":"...","excerpt":"...","content":"...","tags":["..."],"category":"...","seoTitle":"...","seoDescription":"..."}

The "content" field = full markdown blog post (1500+ words).
The "excerpt" = 2 engaging sentences about the topic (under 160 chars total).`;

  const raw = await callAI(prompt)

  writeLog('INFO', 'BlogGenerator', 'Gemini response received', { length: raw.length });

  let parsed: any;
  try {
    parsed = JSON.parse(raw);
  } catch {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No valid JSON in Gemini response');
    parsed = JSON.parse(jsonMatch[0]);
  }

  if (!parsed.title || !parsed.content || !parsed.slug) {
    throw new Error('Missing required fields in Gemini response');
  }

  const wordCount = parsed.content.split(' ').length;
  const readingTime = `${Math.ceil(wordCount / 200)} min read`;
  const featuredImage = getFeaturedImage(selectedTopic);

  const post: BlogPost = {
    ...parsed,
    readingTime,
    publishedAt: new Date().toISOString(),
    featuredImage,
    viralKeywords: [],
    reading_time: readingTime,
    published_at: new Date().toISOString(),
    seo_title: parsed.seoTitle || parsed.title,
    seo_description: parsed.seoDescription || parsed.excerpt,
    featured_image: featuredImage,
    viral_keywords: [],
  };

  writeLog('SUCCESS', 'BlogGenerator', `Blog generated via Gemini: ${post.title}`, { wordCount });
  return post;
}

export async function saveBlogToDatabase(post: BlogPost): Promise<{ success: boolean; error?: string }> {
  try {
    const result = await saveBlogToSupabase({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      tags: post.tags,
      category: post.category,
      reading_time: post.readingTime,
      seo_title: post.seoTitle,
      seo_description: post.seoDescription,
      featured_image: post.featuredImage,
      viral_keywords: post.viralKeywords,
    });
    if (result.success) writeLog('SUCCESS', 'BlogGenerator', `Saved to Supabase: ${post.slug}`);
    else writeLog('ERROR', 'BlogGenerator', `Supabase save failed: ${result.error}`);
    return result;
  } catch (error: any) {
    writeLog('ERROR', 'BlogGenerator', `Exception: ${error.message}`);
    return { success: false, error: error.message };
  }
}

export async function generateAndSave(topic?: string) {
  try {
    const post = await generateBlogPost(topic);
    await saveBlogToDatabase(post);
    return { success: true, post };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
