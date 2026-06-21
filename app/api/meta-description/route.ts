import { NextRequest, NextResponse } from 'next/server';
import summarizeTFIDF from '@/lib/tfidf';

interface MetaRequest {
  title: string;
  content?: string;
  keywords?: string;
}

interface MetaResponse {
  success: boolean;
  metaDescription?: string;
  suggestions?: string[];
  wordCount?: number;
  model: string;
  category: string;
  source: string;
  timestamp: string;
  error?: string;
}

function truncateToLength(s: string, max = 160) {
  if (s.length <= max) return s;
  // prefer to cut at word boundary
  return s.substring(0, max).replace(/\s+\S*$/, '') + '...';
}

function generateLocalMeta(title: string, content = '', keywords = ''): string {
  // Use TF-IDF to pick the most representative sentences from content
  const summary = content ? summarizeTFIDF(content, { length: 'short' }) : '';
  const base = `${title} - ${summary}`.replace(/\s+/g, ' ').trim();
  return truncateToLength(base, 155);
}

async function generateWithGemini(title: string, content: string, keywords: string): Promise<{ meta: string; suggestions: string[] }> {
  if (!process.env.GROQ_API_KEY && !process.env.USE_GROQ_API) throw new Error('Remote API disabled');
  try {
    const prompt = `Create an SEO-optimized meta description for:\n\nTitle: ${title}\nContent: ${content.substring(0, 200)}\nKeywords: ${keywords || 'auto-detect'}\n\nRequirements:\n- 150-160 characters\n- Compelling and click-worthy\n- Include main keyword\n- Clear call-to-action\n- Include 2-3 alternative suggestions`;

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
            content: 'You are an SEO expert. Create compelling meta descriptions that improve click-through rates.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      throw new Error('Gemini API failed');
    }

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content || '';

    const lines = result.split('\n').filter((line: string) => line.trim());
    const meta = lines[0]?.replace(/^[-•]\s*/, '') || generateLocalMeta(title, content, keywords);
    const suggestions = lines.slice(1, 4).map((line: string) => line.replace(/^[-•]\s*/, '').trim());

    return { meta: truncateToLength(meta, 155), suggestions };
  } catch (error) {
    console.error('Gemini error:', error);
    throw error;
  }
}

export async function POST(request: NextRequest): Promise<NextResponse<MetaResponse>> {
  try {
    const body: MetaRequest = await request.json();
    const { title = '', content = '', keywords = '' } = body;

    if (!title?.trim()) {
      return NextResponse.json({
        success: false,
        model: 'local',
        category: 'SEO Optimization',
        source: 'Error',
        timestamp: new Date().toISOString(),
        error: 'Title is required',
      });
    }

    let metaDescription = '';
    let suggestions: string[] = [];
    let source = 'Local (TF-IDF)';

    // Prefer local deterministic generation; use remote only if explicitly enabled
    try {
      metaDescription = generateLocalMeta(title, content, keywords);
      suggestions = [metaDescription];

      const useRemote = !!process.env.GROQ_API_KEY || !!process.env.USE_GROQ_API;
      if (useRemote) {
        try {
          const result = await generateWithGemini(title, content, keywords);
          metaDescription = result.meta;
          suggestions = result.suggestions;
          source = '9Router (Gemini)';
        } catch (err) {
          // keep local
        }
      }
    } catch (err) {
      metaDescription = truncateToLength(`${title}. ${content.substring(0, 120)}`, 155);
      suggestions = [metaDescription];
    }

    return NextResponse.json({
      success: true,
      metaDescription,
      suggestions,
      wordCount: metaDescription.length,
      model: source === '9Router (Gemini)' ? 'gemini' : 'tfidf-local',
      category: 'SEO Optimization',
      source,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Meta description error:', error);
    return NextResponse.json({
      success: false,
      model: 'local',
      category: 'SEO Optimization',
      source: 'Error',
      timestamp: new Date().toISOString(),
      error: 'Failed to generate meta description',
    });
  }
}
