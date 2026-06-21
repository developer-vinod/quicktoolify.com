import { NextRequest, NextResponse } from 'next/server';
import { summarizeTFIDF } from '../../../lib/tfidf';

interface ArticleRequest {
  topic: string;
  keywords?: string;
  tone?: string;
  length?: string;
  style?: string;
}

interface ArticleResponse {
  success: boolean;
  article?: string;
  title?: string;
  model: string;
  category: string;
  source: string;
  timestamp: string;
  error?: string;
}

function generateLocalArticle(topic: string, keywords = '', tone = 'professional', length = 'medium'): string {
  const titles: { [key: string]: string[] } = {
    tech: [
      `${topic}: Complete Guide for 2026`,
      `${topic}: Best Practices and Tips`,
      `${topic}: Everything You Need to Know`,
      `How to Master ${topic} in 2026`,
    ],
    business: [
      `${topic}: Strategies for Success`,
      `${topic}: Business Guide and Tips`,
      `${topic}: ROI and Benefits Explained`,
      `Getting Started with ${topic}`,
    ],
    lifestyle: [
      `${topic}: Your Complete Guide`,
      `${topic}: Tips and Tricks for Beginners`,
      `${topic}: How to Improve Your Life`,
      `The Ultimate ${topic} Handbook`,
    ],
  };

  const category = topic.toLowerCase().includes('business') || topic.toLowerCase().includes('market')
    ? 'business'
    : topic.toLowerCase().includes('life') || topic.toLowerCase().includes('health')
      ? 'lifestyle'
      : 'tech';

  const titleList = titles[category] || titles['tech'];
  const title = titleList[Math.floor(Math.random() * titleList.length)];

  const intro = `${title}\n\nIn today's fast-paced world, ${topic.toLowerCase()} has become increasingly important for success. Whether you're a beginner or an experienced professional, understanding the key aspects of ${topic.toLowerCase()} is essential.\n\n`;

  const body = `## Why ${topic} Matters\n\n${topic} is crucial for achieving your goals and staying competitive. It provides numerous benefits including improved efficiency, better decision-making, and enhanced outcomes.\n\n## Key Benefits\n\n1. **Improved Performance** - Learn how to optimize your approach to ${topic}\n2. **Cost Efficiency** - Discover ways to save time and resources\n3. **Better Results** - Achieve measurable improvements in your work\n4. **Enhanced Skills** - Develop expertise in ${topic}\n\n## Getting Started\n\nBegin by understanding the fundamentals. ${topic} requires dedication and consistent practice to master.\n\n## Best Practices\n\n- Focus on quality over quantity\n- Stay updated with the latest trends\n- Practice regularly and consistently\n- Learn from industry experts\n- Document your progress\n\n## Conclusion\n\n${topic} is a valuable skill that can transform your personal and professional life. With the right approach and dedication, you can master this skill and achieve your goals.\n\n`;

  return title + '\n\n' + intro + body;
}

async function generateWithGemini(topic: string, keywords: string, tone: string, length: string): Promise<string> {
  try {
    const prompt = `Write a comprehensive article about "${topic}"\n\nRequirements:\n- Keywords to include: ${keywords || 'none specified'}\n- Tone: ${tone}\n- Length: ${length} (approximately ${length === 'short' ? '300-500' : length === 'medium' ? '800-1200' : '1500-2000'} words)\n- Include introduction, main sections with subheadings, and conclusion\n- Make it SEO-friendly and engaging\n- Use proper formatting with markdown headers`;

    const response = await fetch(`${process.env.NEXT_PUBLIC_9ROUTER_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gemini',
        messages: [
          {
            role: 'system',
            content: 'You are an expert content writer and SEO specialist. Write high-quality, engaging articles that are optimized for search engines.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      throw new Error('Gemini API failed');
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || '';
  } catch (error) {
    console.error('Gemini error:', error);
    throw error;
  }
}

export async function POST(request: NextRequest): Promise<NextResponse<ArticleResponse>> {
  try {
    const body: ArticleRequest = await request.json();
    const { topic, keywords = '', tone = 'professional', length = 'medium', style = 'blog' } = body;
    const forceLocal = (request.headers && (request.headers.get?.('x-force-local') === '1' || request.headers.get?.('x-force-local') === 'true'));

    if (!topic?.trim()) {
      return NextResponse.json({
        success: false,
        model: 'gemini',
        category: 'Article Generation',
        source: 'Error',
        timestamp: new Date().toISOString(),
        error: 'Topic is required',
      });
    }

    // Local-first article generation
    let article = generateLocalArticle(topic, keywords, tone, length);
    let source = 'Local';
    let modelUsed = 'local';

    // Improve local article by creating a short outline using TF-IDF on a synthetic seed
    try {
      const seed = `${topic}. ${keywords || ''}. Write an outline.`;
      const outline = summarizeTFIDF(seed, { length: length === 'short' ? 'short' : length === 'long' ? 'long' : 'medium' });
      // Append an outline section to the article to make it look more structured
      article = article + '\n\n' + '## Quick Outline\n\n' + outline + '\n';
    } catch (e) {
      // ignore TF-IDF errors and keep base article
    }

    // If a remote LLM is explicitly enabled, try it and prefer its output when available
    if (!forceLocal && (process.env.GROQ_API_KEY || process.env.USE_GROQ_API || process.env.NEXT_PUBLIC_9ROUTER_URL)) {
      try {
        const remote = await generateWithGemini(topic, keywords, tone, length);
        if (remote && remote.trim().length > 0) {
          article = remote;
          source = '9Router (Gemini)';
          modelUsed = 'gemini';
        }
      } catch (err) {
        console.warn('Remote article generation failed, using local article');
      }
    }

    const title = article.split('\n')[0] || `Article about ${topic}`;

    return NextResponse.json({
      success: true,
      article,
      title,
      model: modelUsed,
      category: 'Article Generation',
      source,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Article generation error:', error);
    return NextResponse.json({
      success: false,
      model: 'gemini',
      category: 'Article Generation',
      source: 'Error',
      timestamp: new Date().toISOString(),
      error: 'Failed to generate article',
    });
  }
}
