import Groq from 'groq-sdk';
import fs from 'fs';
import path from 'path';
import { writeLog } from './logger';
import { 
  SITE_URLS, 
  ALL_TOOLS,
  VIRAL_KEYWORDS,
  SEO_KEYWORDS, 
  BUSINESS,
  BLOG_TOPICS,
  BLOG_TAGS,
  TOOL_CATEGORIES,
} from './quicktoolify-data';
import { saveBlogToSupabase } from './supabase';

// Lazy init
function getGroqClient() {
  return new Groq({ apiKey: process.env.GROQ_API_KEY });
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
}

// Generate blog topics from tools data
function generateBlogTopics(): string[] {
  const topics: string[] = [];
  
  // Tool-specific topics
  for (const [category, tools] of Object.entries(ALL_TOOLS)) {
    for (const tool of tools) {
      topics.push(`How to use ${tool.name} - Complete Guide`);
      topics.push(`${tool.name} vs Competitors - Full Comparison`);
      topics.push(`Top 5 Features of ${tool.name}`);
      topics.push(`Getting started with ${tool.name} - Beginner Tutorial`);
      topics.push(`${tool.name} for ${category} - Best Practices`);
      topics.push(`Why ${tool.name} is better than paid alternatives`);
    }
  }
  
  // Category-wide topics
  for (const category of TOOL_CATEGORIES) {
    topics.push(`Best ${category} - Complete List 2026`);
    topics.push(`Top Free ${category} Online`);
    topics.push(`${category} Comparison - Free vs Paid`);
  }
  
  // General SEO topics
  topics.push('211 Free Online Tools - Complete QuickToolify Guide');
  topics.push('Best Free Tools Website 2026 - All Categories');
  topics.push('QuickToolify Review - 200+ Free Tools Tested');
  topics.push('Free vs Paid Tools - When to use each');
  topics.push('Productivity Tools - Essential Set for 2026');
  
  return topics;
}

// Get random tool for blog content
function getRandomTool(): any {
  const categories = Object.entries(ALL_TOOLS);
  const randomCat = categories[Math.floor(Math.random() * categories.length)];
  const tools = randomCat[1];
  return {
    category: randomCat[0],
    tool: tools[Math.floor(Math.random() * tools.length)],
  };
}

// Generate Groq prompt for QuickToolify blog
function generateBlogPrompt(topic: string): string {
  const relevantKeywords = VIRAL_KEYWORDS.slice(0, 5).join(', ');
  
  return `You are an expert SEO content writer for QuickToolify — a platform with 211+ free online tools.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BUSINESS INFO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Name: QuickToolify
- Website: https://www.quicktoolify.com
- Tools: 211 free online tools (Image, SEO, PDF, Code, Converters, etc.)
- USP: 100% free, no signup required, no watermarks, ad-supported

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BLOG TOPIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Topic: "${topic}"
Relevant Keywords: ${relevantKeywords}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTENT STRUCTURE (1500-2000 WORDS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## Engaging Title with Main Keyword

### 🎯 Introduction (100-150 words)
- Open with a relatable problem
- Show how the tool/solution helps
- Set expectations for the blog
- Include primary keyword naturally

### 📋 Main Content Section 1 (300-350 words)
- Deep explanation with practical details
- 4-5 bullet points with key facts
- Use natural language, conversational tone

### 💡 How-To Guide (300-350 words)
- Step-by-step practical guide
- Include tool links naturally (e.g., "QuickToolify's Image Compressor")
- Make it actionable for readers

### ⚡ Pro Tips & Best Practices (200-250 words)
- 4-5 expert tips
- Include use cases
- Mention related tools from QuickToolify

### 🔗 Related Tools & Resources (150-200 words)
- List 3-5 related tools
- Brief description of each
- Internal links to tool pages

### ❓ FAQ (200-250 words)
Format as 4 FAQs:
**Q: [Question]**
A: [Answer]

### 📌 Conclusion (100-150 words)
- Summarize key points
- Call-to-action (visit QuickToolify)
- Encourage tool exploration

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SEO REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Primary keywords: Use 5-7 times throughout
- Secondary keywords: Use 2-3 times
- Include tool names naturally
- seoTitle: 50-60 chars, include main keyword
- seoDescription: 150-160 chars
- slug: lowercase, hyphens, no special chars
- tags: 6-8 relevant tags (use BLOG_TAGS)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT FORMAT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Return ONLY valid JSON (no markdown outside):
{
  "title": "...",
  "slug": "...",
  "excerpt": "...",
  "content": "...",
  "tags": ["..."],
  "category": "Tools & Guides",
  "seoTitle": "...",
  "seoDescription": "..."
}

IMPORTANT: 
- content field must be full markdown (1500+ words)
- excerpt must be 2 engaging sentences
- All quotes must be escaped properly
- No extra text outside JSON`;
}

export async function generateBlogPost(topic?: string): Promise<BlogPost> {
  // Generate topic if not provided
  const allTopics = generateBlogTopics();
  const selectedTopic = topic || allTopics[Math.floor(Math.random() * allTopics.length)];

  writeLog('INFO', 'BlogGenerator', `Generating QuickToolify blog: ${selectedTopic}`);

  const prompt = generateBlogPrompt(selectedTopic);

  try {
    const response = await getGroqClient().chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: 'You are an expert SEO content writer specializing in tech tools and productivity. Write engaging, helpful content optimized for Google search. Always return valid JSON.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.75,
      max_tokens: 3500,
    });

    const raw = response.choices[0]?.message?.content || '';

    writeLog('INFO', 'BlogGenerator', 'Raw response received', { length: raw.length });

    // Extract and parse JSON
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }
      parsed = JSON.parse(jsonMatch[0]);
    }

    // Validate required fields
    if (!parsed.title || !parsed.content || !parsed.slug) {
      throw new Error('Missing required fields in response');
    }

    const wordCount = parsed.content.split(' ').length;
    const readingTime = `${Math.ceil(wordCount / 200)} min read`;

    const post: BlogPost = {
      title: parsed.title,
      slug: parsed.slug,
      excerpt: parsed.excerpt || parsed.content.slice(0, 160),
      content: parsed.content,
      tags: parsed.tags || BLOG_TAGS.slice(0, 6),
      category: parsed.category || 'Tools & Guides',
      readingTime,
      publishedAt: new Date().toISOString(),
      seoTitle: parsed.seoTitle || parsed.title,
      seoDescription: parsed.seoDescription || parsed.excerpt,
      viralKeywords: VIRAL_KEYWORDS.slice(0, 5),
    };

    writeLog('SUCCESS', 'BlogGenerator', `Generated: ${post.title}`, {
      wordCount,
      slug: post.slug,
    });

    return post;
  } catch (err: any) {
    writeLog('ERROR', 'BlogGenerator', `Failed to generate blog: ${err.message}`);
    throw err;
  }
}

export function saveBlogToFile(post: BlogPost): string {
  const blogsDir = path.join(process.cwd(), 'content', 'blogs');
  
  try {
    if (!fs.existsSync(blogsDir)) {
      fs.mkdirSync(blogsDir, { recursive: true });
    }
  } catch {
    writeLog('WARN', 'BlogGenerator', 'Could not create blogs directory');
  }

  const frontmatter = `---
title: "${post.title.replace(/"/g, '\\"')}"
slug: "${post.slug}"
excerpt: "${post.excerpt.replace(/"/g, '\\"')}"
tags: [${post.tags.map(t => `"${t}"`).join(', ')}]
category: "${post.category}"
readingTime: "${post.readingTime}"
publishedAt: "${post.publishedAt}"
seoTitle: "${post.seoTitle.replace(/"/g, '\\"')}"
seoDescription: "${post.seoDescription.replace(/"/g, '\\"')}"
---

${post.content}`;

  const filePath = path.join(blogsDir, `${post.slug}.mdx`);
  fs.writeFileSync(filePath, frontmatter, 'utf8');

  writeLog('SUCCESS', 'BlogGenerator', `Saved to file: ${post.slug}.mdx`);
  return filePath;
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
      published_at: post.publishedAt,
    });

    writeLog('SUCCESS', 'BlogGenerator', `Saved to Supabase: ${post.slug}`);
    return result;
  } catch (err: any) {
    writeLog('ERROR', 'BlogGenerator', `Supabase save failed: ${err.message}`);
    return { success: false, error: err.message };
  }
}

export default {
  generateBlogPost,
  saveBlogToFile,
  saveBlogToDatabase,
};
