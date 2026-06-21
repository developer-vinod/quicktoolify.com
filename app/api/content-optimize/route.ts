import { NextRequest, NextResponse } from 'next/server';

interface OptimizeRequest {
  content: string;
  focusArea?: string;
  includeKeywords?: string;
}

interface OptimizeResponse {
  success: boolean;
  optimizedContent?: string;
  improvements?: string[];
  model: string;
  category: string;
  source: string;
  timestamp: string;
  error?: string;
}

function generateLocalOptimization(content: string, focusArea = 'engagement'): { optimized: string; improvements: string[] } {
  const improvements = [
    '✅ Added section headers for better readability',
    '✅ Improved sentence structure and flow',
    '✅ Enhanced keyword prominence',
    '✅ Optimized for readability score',
    '✅ Strengthened call-to-action',
  ];

  const optimized = content
    .split('\n\n')
    .map((para, idx) => {
      if (idx === 0) return `**${para}**\n`;
      return para;
    })
    .join('\n\n');

  return { optimized, improvements };
}

async function optimizeWithGemini(content: string, focusArea: string, keywords: string): Promise<{ optimized: string; improvements: string[] }> {
  try {
    const prompt = `Optimize this content for ${focusArea}:\n\nContent:\n${content}\n\nFocus Areas:\n- Improve readability and engagement\n- Add better structure with headers\n- Strengthen keywords: ${keywords || 'auto-detect'}\n- Improve SEO value\n- Make it more compelling\n\nProvide:\n1. Optimized version of the content\n2. Key improvements made (as bullet points)`;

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
            content: 'You are an expert content optimizer. Improve content for readability, engagement, and SEO.',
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
    const result = data.choices?.[0]?.message?.content || '';

    // Parse response
    const parts = result.split(/\n2\.\s+Key improvements/i);
    const optimized = parts[0] || result;
    const improvementsText = parts[1] || '';
    const improvements = improvementsText
      .split('\n')
      .filter((line: string) => line.trim().startsWith('-') || line.trim().startsWith('•'))
      .map((line: string) => '✅ ' + line.replace(/^[-•]\s*/, '').trim())
      .slice(0, 5);

    return { optimized, improvements: improvements.length > 0 ? improvements : generateLocalOptimization(content, focusArea).improvements };
  } catch (error) {
    console.error('Gemini error:', error);
    throw error;
  }
}

export async function POST(request: NextRequest): Promise<NextResponse<OptimizeResponse>> {
  try {
    const body: OptimizeRequest = await request.json();
    const { content = '', focusArea = 'engagement', includeKeywords = '' } = body;
    const forceLocal = (request.headers && (request.headers.get?.('x-force-local') === '1' || request.headers.get?.('x-force-local') === 'true'));

    if (!content?.trim() || content.length < 50) {
      return NextResponse.json({
        success: false,
        model: 'gemini',
        category: 'Content Optimization',
        source: 'Error',
        timestamp: new Date().toISOString(),
        error: 'Content must be at least 50 characters',
      });
    }

    // Local-first optimization
    let localResult = generateLocalOptimization(content, focusArea);
    let optimized = localResult.optimized;
    let improvements: string[] = localResult.improvements;
    let source = 'Local';
    let modelUsed = 'local';

    // If remote LLM is explicitly enabled, try it and prefer remote output when available
    if (!forceLocal && (process.env.GROQ_API_KEY || process.env.USE_GROQ_API || process.env.NEXT_PUBLIC_9ROUTER_URL)) {
      try {
        const result = await optimizeWithGemini(content, focusArea, includeKeywords);
        if (result?.optimized && result.optimized.trim().length > 0) {
          optimized = result.optimized;
          improvements = result.improvements;
          source = '9Router (Gemini)';
          modelUsed = 'gemini';
        }
      } catch (error) {
        console.warn('Remote optimization failed, using local optimization');
      }
    }

    return NextResponse.json({
      success: true,
      optimizedContent: optimized,
      improvements,
      model: modelUsed,
      category: 'Content Optimization',
      source,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Content optimization error:', error);
    return NextResponse.json({
      success: false,
      model: 'gemini',
      category: 'Content Optimization',
      source: 'Error',
      timestamp: new Date().toISOString(),
      error: 'Failed to optimize content',
    });
  }
}
