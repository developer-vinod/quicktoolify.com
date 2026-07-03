import Groq from 'groq-sdk';
import fs from 'fs';
import path from 'path';
import { 
  SITE_URLS, 
  BACKLINK_MAP, 
  ALL_TOOLS,
  VIRAL_KEYWORDS,
  TOP_COMPETITORS,
  SEO_KEYWORDS, 
  BUSINESS,
  BLOG_TOPICS,
  BLOG_TAGS,
} from './quicktoolify-data';
import { saveBlogToSupabase } from './blog-supabase';

// Simple logger replacement to avoid missing import
function writeLog(level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS', module: string, message: string, extra?: unknown) {
  const prefix = `[${new Date().toISOString()}] [${level}] [${module}] ${message}`;
  if (extra !== undefined) {
    console.log(prefix, extra);
  } else {
    console.log(prefix);
  }
}

// Lazy init — only created when actually called, not at build time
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
  // For compatibility with blog-supabase and blog-publisher
  reading_time: string;
  published_at?: string;
  seo_title?: string;
  seo_description?: string;
  featured_image?: string;
  viral_keywords?: string[];
}

// Trending topics — includes real Search Console zero-click opportunities
const TRENDING_TOPICS = [
  // High-traffic informational topics
  'Best brake pads for Mumbai traffic 2026',
  'Mumbai Monsoon Car Maintenance Checklist 2026',
  'How to save money on car parts Mumbai',
  'Top 10 car problems in Mumbai and solutions',
  'BMW parts genuine vs aftermarket comparison',
  'Maruti Suzuki genuine parts price list 2026',
  'Honda City maintenance cost breakdown Mumbai',
  'Car AC not cooling Mumbai summer fix guide',
  'Best engine oil for Mumbai climate 2026',
  'How to identify genuine car parts vs duplicate',
  'Car brake noise causes and solutions Mumbai',
  'Suspension problems Mumbai roads pothole damage',
  'Car overheating in Mumbai traffic causes fix',
  'Best car parts shop near me Mumbai',
  'OEM vs aftermarket parts which is better India',
  // Real Search Console zero-click keywords — write blogs for these NOW
  'Oil Cooler Assembly Vento Price Mumbai — Genuine vs Aftermarket Guide',
  'Oil Cooler Assembly Polo Diesel — Complete Replacement Guide Mumbai',
  'Dzire Fan Belt Replacement Cost Mumbai 2026 — Step by Step Guide',
  'SX4 Fan Belt Number aur Replacement Guide Mumbai',
  'Aftermarket Car Spare Parts Mumbai — Quality aur Price Guide 2026',
  'Aftermarket OEM Parts Wholesaler Mumbai — M5 Motors Complete Guide',
  'Car Spare Parts Online Mumbai — How to Order Genuine Parts',
  'Car Engine Oil Shop Near Me Mumbai — Best Options 2026',
  'Premium OEM Parts Supplier Mumbai — Why M5 Motors is Best',
  'Montero V98 Spare Parts Mumbai — Availability aur Price Guide',
  'Oil Cooler Packing Replacement — When aur How Mumbai Guide',
  // Seasonal / trending
  'Mumbai Monsoon 2026 Car Care Complete Guide',
  'Summer Car AC Maintenance Mumbai 2026',
  'Pre-Monsoon Car Checkup Checklist Mumbai',
  'Car Battery Replacement Guide Mumbai 2026',
  'Tyre Pressure Tips Mumbai Roads 2026',
  // Competitor comparison topics
  'M5 Motors vs Boodmo - Which is better for car parts Mumbai',
  'M5 Motors vs Carorbis - Price and quality comparison 2026',
  'Best alternative to Boodmo in Mumbai - M5 Motors review',
  'Carorbis vs M5 Motors - Same day delivery comparison',
  'Top 5 car parts shops in Mumbai - M5 Motors ranking',
];

const CAR_PARTS_TOPICS = [
  ...TRENDING_TOPICS,
  'Brake pad replacement cost Mumbai 2026',
  'Best engine oil for Maruti Suzuki Swift',
  'How to fix car suspension problems',
  'Clutch replacement cost and guide Mumbai',
  'Car electrical problems and solutions',
  'BMW maintenance parts genuine vs aftermarket',
  'Mercedes parts price list Mumbai',
  'Honda City spare parts cost breakdown',
  'Car AC compressor replacement cost',
  'Suspension repair guide for Mumbai roads',
  'Engine overheating causes and solutions',
  'Brake disc vs brake pad replacement',
  'Car battery replacement guide Mumbai',
  'Coolant system maintenance tips',
  'Transmission oil change cost Mumbai',
  'Headlight bulb replacement guide',
  'Wiper blade replacement monsoon Mumbai',
  'Air filter replacement benefits',
  'Spark plug replacement guide',
  'Timing belt replacement cost Mumbai',
  // More competitor comparison topics
  'Where to buy genuine car parts in Mumbai - M5 Motors vs others',
  'Cheapest car parts in Mumbai - M5 Motors price comparison',
  'Fastest car parts delivery Mumbai - M5 Motors vs Boodmo vs Carorbis',
  'Best online car parts store Mumbai 2026',
  'M5 Motors customer reviews vs competitors',
  'Why choose M5 Motors over Boodmo and Carorbis',
  'M5 Motors warranty vs competitor warranty comparison',
  'Same day delivery car parts Mumbai - M5 Motors advantage',
  'Genuine OEM parts Mumbai - M5 Motors vs market',
  'Car parts quality comparison - M5 Motors vs top 5 competitors',
];

// Get random product images from local folder
function getRandomProductImages(count: number = 3): string[] {
  try {
    // Try public/products-images first (for Vercel), then products-images (for local)
    const publicImagesDir = path.join(process.cwd(), 'public', 'products-images');
    const localImagesDir = path.join(process.cwd(), 'products-images');
    
    let imagesDir = publicImagesDir;
    
    // Check if public/products-images exists (Vercel deployment)
    if (!fs.existsSync(publicImagesDir)) {
      // Fall back to products-images (local development)
      if (!fs.existsSync(localImagesDir)) {
        writeLog('WARN', 'BlogGenerator', 'No products-images directory found');
        return [];
      }
      imagesDir = localImagesDir;
    }

    // Get all image files
    const allImages = fs.readdirSync(imagesDir)
      .filter(file => /\.(jpg|jpeg|png|webp)$/i.test(file))
      .map(file => `/products-images/${file}`);

    if (allImages.length === 0) {
      writeLog('WARN', 'BlogGenerator', 'No images found in products-images directory');
      return [];
    }

    // Shuffle and pick random images
    const shuffled = allImages.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(count, allImages.length));

    writeLog('INFO', 'BlogGenerator', `Selected ${selected.length} product images from ${imagesDir}`, { images: selected });
    return selected;
  } catch (err: any) {
    writeLog('ERROR', 'BlogGenerator', `Failed to get product images: ${err.message}`);
    return [];
  }
}

// Real product Cloudinary images from database — used as featured images
// Never use Unsplash Source API (deprecated since 2022)
const PRODUCT_CLOUDINARY_IMAGES: Record<string, string> = {
  'default':          'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779367565/m5motors/products/3-cylinder-head-gasket/main/20260521181603.jpg',
  'abs':              'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779436627/m5motors/products/abs-sensor-black/main/20260522132700.jpg',
  'filter':           'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779436650/m5motors/products/ac-cabin-filter/main/20260522132728.jpg',
  'atf':              'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779438898/m5motors/products/atf-filter-bmw/main/20260522140456.jpg',
  'brake':            'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779439323/m5motors/products/brake-master-cylinder-audi-a4/main/20260522141201.jpg',
  'bmw':              'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779439347/m5motors/products/brake-master-cylinder-bmw-f30/main/20260522141225.jpg',
  'coolant':          'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779439805/m5motors/products/coolant-bottle-bmw-f25-x3/main/20260522142003.jpg',
  'suspension':       'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779439085/m5motors/products/balance-road-assembly-torsem-bar/main/20260522140804.jpg',
  'sensor':           'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779437015/m5motors/products/air-mass-sensor/main/20260522133323.jpg',
  'timing':           'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779438921/m5motors/products/airmass-sensor-5-pin/main/20260522140520.jpg',
  'tappet':           'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779439515/m5motors/products/cam-oil-seal-42-55-7/main/20260522141513.png',
  'clutch':           'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779439709/m5motors/products/clutch-master-cylinder/main/20260522141822.jpg',
  'tail-light':       'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779439242/m5motors/products/bmw-3-series-tail-light-left-side/main/20260522141041.jpg',
  'ac':               'https://res.cloudinary.com/dfp46c9vl/image/upload/v1779436682/m5motors/products/ac-vent-set-of-4/main/20260522132800.jpg',
};

// Get best featured image from Cloudinary based on topic keywords
function getCloudinaryFeaturedImage(topic: string): string {
  const topicLower = topic.toLowerCase();
  for (const [key, url] of Object.entries(PRODUCT_CLOUDINARY_IMAGES)) {
    if (topicLower.includes(key)) return url;
  }
  // Check broader matches
  if (topicLower.includes('bmw') || topicLower.includes('e90') || topicLower.includes('f30')) {
    return PRODUCT_CLOUDINARY_IMAGES['bmw'];
  }
  if (topicLower.includes('engine') || topicLower.includes('head') || topicLower.includes('gasket')) {
    return PRODUCT_CLOUDINARY_IMAGES['default'];
  }
  // Rotate through images based on topic hash to avoid always showing same image
  const keys = Object.keys(PRODUCT_CLOUDINARY_IMAGES).filter(k => k !== 'default');
  const hash = topic.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return PRODUCT_CLOUDINARY_IMAGES[keys[hash % keys.length]];
}

export async function generateBlogPost(topic?: string): Promise<BlogPost> {
  const selectedTopic = topic || CAR_PARTS_TOPICS[Math.floor(Math.random() * CAR_PARTS_TOPICS.length)];

  writeLog('INFO', 'BlogGenerator', `Generating blog post for topic: ${selectedTopic}`);

  // Select 5-7 viral keywords relevant to the topic
  const relevantKeywords = VIRAL_KEYWORDS
    .filter(kw => {
      const topicLower = selectedTopic.toLowerCase();
      const kwLower = kw.toLowerCase();
      return topicLower.includes(kwLower.split(' ')[0]) || 
             topicLower.includes(kwLower.split(' ')[1]) ||
             kwLower.includes('mumbai') ||
             kwLower.includes('car') ||
             kwLower.includes('parts');
    })
    .slice(0, 7);

  // Get 3-5 random product images to include in the blog
  const productImages = getRandomProductImages(3); // Reduced from 5 to 3 to save tokens


  // Build backlink section from real sitemap URLs
  const backlinkSection = Object.entries(BACKLINK_MAP)
    .filter(([kw]) => prompt.toLowerCase().includes(kw.toLowerCase()))
    .slice(0, 6)
    .map(([kw, url]) => '  * [' + kw + '](' + url + ')')
    .join('\n');

  const prompt = `You are an expert SEO content writer for M5 Motors Mumbai — a genuine OEM car parts store. Write a COMPREHENSIVE, HIGH-QUALITY blog post about: "${selectedTopic}"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BUSINESS INFO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Name: M5 Motors Mumbai
- Services: 100% Genuine OEM car parts, same-day delivery
- Phone: +91 73048 73555
- Website: https://m5motorsmumbai.com
- Location: Mumbai, India
- USP: Mumbai same-day delivery (order before 2 PM), India-wide next-day delivery, free delivery above ₹2000

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LANGUAGE STYLE — VERY IMPORTANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Write in NATURAL HINGLISH — the way Mumbai people actually talk and type:
- Mix Hindi and English NATURALLY in every sentence (not separate paragraphs)
- Example: "Bhai, Mumbai ki traffic mein brake pads bahut jaldi ghis jaate hain, isliye regular check karna zaroori hai"
- Use "aap", "bhai", "yaar", "dekho", "samjho" — conversational Mumbai tone
- Technical terms stay in English (brake pads, OEM, suspension, etc.)
- Add emojis naturally: 🚗 💰 ✅ ⚠️ 📞 🚚 📱 🎁 🔧 💡

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTENT STRUCTURE (TARGET: 2000-2500 WORDS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## [Catchy Title with Main Keyword]

### 🚗 Introduction (150-200 words)
- Open with a RELATABLE Mumbai scenario
- Ask a question that makes the reader nod
- State the problem clearly and promise the solution
- Mention the main keyword naturally in first 100 words

### 🔍 [Topic] — Puri Jankari (300-350 words)
- Deep explanation with real facts and Mumbai-specific context
- Include specific numbers, costs, timeframes
- 4-5 bullet points with key facts

### ⚠️ Warning Signs — Kab Dhyan Dena Chahiye? (200-250 words)
- 5-6 specific warning signs with emoji bullets
- "Agar aapko yeh signs dikh rahe hain, toh turant action lo"

### 💡 Step-by-Step Solution Guide (300-350 words)
- Practical steps a Mumbai car owner can take
- INTERNAL LINKS — use these based on topic relevance:
  * [Brake Parts](https://m5motorsmumbai.com/brake-parts)
  * [Engine Parts](https://m5motorsmumbai.com/engine-parts)
  * [Clutch Parts](https://m5motorsmumbai.com/clutch-parts)
  * [Suspension Parts](https://m5motorsmumbai.com/front-side-suspension-parts)
  * [Electrical Parts](https://m5motorsmumbai.com/electrical-parts-lighting-system)
  * [Engine Oil](https://m5motorsmumbai.com/engine-oil)
  * [Coolant](https://m5motorsmumbai.com/coolant-systems)
  * [Fan Belt / Timing Belt](https://m5motorsmumbai.com/engine-parts)
  * [Oil Cooler Parts](https://m5motorsmumbai.com/engine-parts)
  * [All Parts](https://m5motorsmumbai.com/shop)

### 💰 Price Comparison Table — M5 Motors vs Competitors (150-200 words)
| Part | M5 Motors | Boodmo | Carorbis | Market |
|------|-----------|--------|----------|--------|
| [relevant parts] | ₹XXX | ₹XXX | ₹XXX | ₹XXX |
- Show M5 Motors as best value with genuine OEM advantage

### 🏆 M5 Motors Kyun Choose Karein? (150-200 words)
- 🚚 Same-Day Mumbai Delivery (order before 2 PM)
- ✅ 100% Genuine OEM Parts
- 💰 Best Prices vs Boodmo/Carorbis
- 📞 Free Expert Advice: +91 73048 73555
- 🎁 Free Delivery above ₹2000

### ⭐ Customer Reviews (100-150 words)
2 realistic Mumbai customer reviews with car model, area, star rating ⭐⭐⭐⭐⭐

### ❓ FAQ — Aksar Pooche Jaane Wale Sawaal (250-300 words)
EXACTLY 5 FAQs in this format — VERY IMPORTANT for Google rich snippets:
**Q: [Question about the topic]**
A: [Clear helpful answer, 2-3 sentences, mention M5 Motors where natural]

Cover: price/cost, delivery time, genuine vs fake, how to order, warranty/quality
Make questions match what people actually search on Google.

### 📞 Order Karein — Aaj Hi! (100 words)
- 📞 Call/WhatsApp: +91 73048 73555
- 🌐 [Shop Now](https://m5motorsmumbai.com/shop)
- 🚚 Mumbai: Same-day delivery (2 PM se pehle order karein)
- 🎁 Free delivery on orders above ₹2000
- **Abhi order karein aur aaj hi apni car fix karein!**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SEO REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- PRIMARY KEYWORDS (use 5-7 times): ${relevantKeywords.slice(0, 3).join(', ')}
- SECONDARY KEYWORDS (use 2-3 times): ${relevantKeywords.slice(3, 6).join(', ')}
- seoTitle: Under 60 chars, include main keyword + "Mumbai"
- seoDescription: 150-160 chars, include keyword + Mumbai + CTA
- slug: English only, lowercase, hyphens (e.g., "dzire-fan-belt-mumbai-guide")
- tags: 6-8 relevant tags

${productImages.length > 0 ? `PRODUCT IMAGES — Include these naturally in the content:
${productImages.slice(0, 3).map((img, i) => `![M5 Motors Car Part ${i + 1}](${img})`).join('\n')}` : ''}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT FORMAT — CRITICAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Output ONLY valid JSON. No markdown outside JSON. No extra text.
{"title":"...","slug":"...","excerpt":"...","content":"...","tags":["..."],"category":"Car Parts","seoTitle":"...","seoDescription":"..."}

The "content" field = full markdown blog post (2000+ words).
The "excerpt" = 2 engaging Hinglish sentences (under 160 chars total).`;

  const response = await getGroqClient().chat.completions.create({
    model: 'llama-3.3-70b-versatile', // High-quality model for better content
    messages: [
      {
        role: 'system',
        content: 'You are an expert SEO content writer specializing in automotive content for Indian audiences. You write in natural Hinglish (Hindi-English mix) that resonates with Mumbai car owners. Your content is detailed, helpful, and optimized for Google search rankings.',
      },
      { role: 'user', content: prompt },
    ],
    temperature: 0.75,
    max_tokens: 4000,
    response_format: { type: 'json_object' },
  });

  const raw = response.choices[0]?.message?.content || '';

  writeLog('INFO', 'BlogGenerator', 'Raw AI response received', { 
    length: raw.length,
    preview: raw.slice(0, 100)
  });

  // Since we're using json_object mode, the entire response should be valid JSON
  // But we still need to handle potential issues
  let parsed;
  try {
    // Try parsing directly first (json_object mode should give us clean JSON)
    parsed = JSON.parse(raw);
  } catch (directParseError: any) {
    writeLog('WARN', 'BlogGenerator', 'Direct parse failed, trying cleanup', { 
      error: directParseError.message 
    });
    
    // If direct parse fails, try extracting and cleaning
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      writeLog('ERROR', 'BlogGenerator', 'Failed to extract JSON from response', { 
        raw: raw.slice(0, 200) 
      });
      throw new Error('Invalid response from AI - no JSON found');
    }

    let jsonString = jsonMatch[0];
    
    // More aggressive cleaning
    try {
      // First attempt: parse as-is
      parsed = JSON.parse(jsonString);
    } catch {
      // Second attempt: clean and parse
      writeLog('INFO', 'BlogGenerator', 'Attempting aggressive JSON cleanup');
      
      // Remove all control characters except spaces
      jsonString = jsonString.replace(/[\x00-\x1F\x7F]/g, ' ');
      
      // Normalize whitespace
      jsonString = jsonString.replace(/\s+/g, ' ');
      
      try {
        parsed = JSON.parse(jsonString);
      } catch (finalError: any) {
        writeLog('ERROR', 'BlogGenerator', 'All parse attempts failed', { 
          error: finalError.message,
          jsonPreview: jsonString.slice(0, 500)
        });
        throw new Error(`Failed to parse AI response after cleanup: ${finalError.message}`);
      }
    }
  }

  // Validate required fields
  if (!parsed.title || !parsed.content || !parsed.slug) {
    writeLog('ERROR', 'BlogGenerator', 'Missing required fields in parsed JSON', { 
      hasTitle: !!parsed.title,
      hasContent: !!parsed.content,
      hasSlug: !!parsed.slug
    });
    throw new Error('AI response missing required fields');
  }

  const wordCount = parsed.content.split(' ').length;
  const readingTime = `${Math.ceil(wordCount / 200)} min read`;

  // Get featured image from Cloudinary product images — never use Unsplash Source API
  const featuredImage = getCloudinaryFeaturedImage(selectedTopic);

  const post: BlogPost & any = {
    ...parsed,
    readingTime,
    publishedAt: new Date().toISOString(),
    featuredImage,
    viralKeywords: relevantKeywords,
    productImages, // Include product images in the post
    // Add snake-case fields for compatibility with blog-supabase and blog-publisher
    reading_time: readingTime,
    published_at: new Date().toISOString(),
    seo_title: parsed.seoTitle || parsed.title,
    seo_description: parsed.seoDescription || parsed.excerpt,
    featured_image: featuredImage,
    viral_keywords: relevantKeywords,
  };

  writeLog('SUCCESS', 'BlogGenerator', `Blog post generated: ${post.title}`, {
    wordCount,
    keywords: relevantKeywords.length,
    image: featuredImage,
    productImages: productImages.length,
  });
  
  return post;
}

export function saveBlogToFile(post: BlogPost): string {
  const blogsDir = path.join(process.cwd(), 'content', 'blogs');
  try {
    if (!fs.existsSync(blogsDir)) {
      fs.mkdirSync(blogsDir, { recursive: true });
    }
  } catch {
    // On Vercel, /content may be read-only — log and continue
    writeLog('WARN', 'BlogGenerator', 'Could not create blogs directory (read-only filesystem on Vercel)');
    return blogsDir;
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
featuredImage: "${post.featuredImage || ''}"
viralKeywords: [${post.viralKeywords?.map(k => `"${k}"`).join(', ') || ''}]
---

${post.content}`;

  const filePath = path.join(blogsDir, `${post.slug}.mdx`);
  fs.writeFileSync(filePath, frontmatter, 'utf8');

  writeLog('SUCCESS', 'BlogGenerator', `Blog saved to file: ${post.slug}.mdx`);
  return filePath;
}

// Save blog to Supabase database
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

    if (result.success) {
      writeLog('SUCCESS', 'BlogGenerator', `Blog saved to Supabase: ${post.slug}`);
    } else {
      writeLog('ERROR', 'BlogGenerator', `Failed to save to Supabase: ${result.error}`);
    }

    return result;
  } catch (error: any) {
    writeLog('ERROR', 'BlogGenerator', `Exception saving to Supabase: ${error.message}`);
    return { success: false, error: error.message };
  }
}

export async function generateAndSave(topic?: string) {
  try {
    const post = await generateBlogPost(topic);
    saveBlogToFile(post);
    await saveBlogToDatabase(post);
    return { success: true, post };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
