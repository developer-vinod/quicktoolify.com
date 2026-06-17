import { NextRequest, NextResponse } from 'next/server';

interface SummaryRequest {
  text: string;
  length?: string;
}

interface SummaryResponse {
  success: boolean;
  summary?: string;
  model: string;
  source: string;
  timestamp: string;
  error?: string;
}

function generateLocalSummary(text: string, length: string): string {
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim());
  const targetLength = length === 'short' ? Math.ceil(sentences.length * 0.3) : length === 'medium' ? Math.ceil(sentences.length * 0.5) : Math.ceil(sentences.length * 0.7);
  return sentences.slice(0, targetLength).join('. ') + '.';
}

async function summarizeWithGemini(text: string, length: string): Promise<string> {
  try {
    const prompt = `Summarize this text in ${length} form:\n\n${text}\n\nProvide a clear, concise summary.`;

    const response = await fetch(`${process.env.NEXT_PUBLIC_9ROUTER_URL}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gemini',
        messages: [
          { role: 'system', content: 'You are a summarization expert. Create concise, accurate summaries.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.5,
        max_tokens: 500,
      }),
    });

    if (!response.ok) throw new Error('Failed');
    const data = await response.json();
    return data.choices?.[0]?.message?.content || '';
  } catch (error) {
    throw error;
  }
}

export async function POST(request: NextRequest): Promise<NextResponse<SummaryResponse>> {
  try {
    const body: SummaryRequest = await request.json();
    const { text = '', length = 'medium' } = body;

    if (!text?.trim() || text.length < 50) {
      return NextResponse.json({
        success: false,
        model: 'gemini',
        source: 'Error',
        timestamp: new Date().toISOString(),
        error: 'Text must be at least 50 characters',
      });
    }

    let summary = '';
    let source = 'Local (Fallback)';

    try {
      summary = await summarizeWithGemini(text, length);
      source = '9Router (Gemini)';
    } catch (error) {
      summary = generateLocalSummary(text, length);
    }

    return NextResponse.json({
      success: true,
      summary,
      model: 'gemini',
      source,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      model: 'gemini',
      source: 'Error',
      timestamp: new Date().toISOString(),
      error: 'Failed to summarize',
    });
  }
}
