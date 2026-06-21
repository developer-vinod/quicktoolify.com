import { NextRequest, NextResponse } from 'next/server';

interface ParaphraseRequest {
  text: string;
  style?: string;
}

interface ParaphraseResponse {
  success: boolean;
  paraphrasedText?: string;
  model: string;
  source: string;
  timestamp: string;
  error?: string;
}

function generateLocalParaphrase(text: string): string {
  const words = text.split(' ');
  const synonyms: { [key: string]: string } = {
    good: 'excellent',
    bad: 'poor',
    important: 'significant',
    make: 'create',
    help: 'assist',
    use: 'utilize',
    better: 'superior',
    try: 'attempt',
    show: 'demonstrate',
    see: 'observe',
  };

  return words
    .map((word) => {
      const lower = word.toLowerCase();
      return synonyms[lower] || word;
    })
    .join(' ');
}

async function paraphraseWithGemini(text: string, style: string): Promise<string> {
  try {
    const prompt = `Rewrite this text in a ${style} style:\n\n${text}\n\nMaintain the original meaning but use different words and sentence structure.`;

    const response = await fetch(`${process.env.NEXT_PUBLIC_9ROUTER_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gemini',
        messages: [{ role: 'system', content: 'You are an expert writer. Paraphrase text while maintaining meaning.' }, { role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) throw new Error('Gemini failed');
    const data = await response.json();
    return data.choices?.[0]?.message?.content || '';
  } catch (error) {
    throw error;
  }
}

export async function POST(request: NextRequest): Promise<NextResponse<ParaphraseResponse>> {
  try {
    const body: ParaphraseRequest = await request.json();
    const { text = '', style = 'professional' } = body;
    const forceLocal = (request.headers && (request.headers.get?.('x-force-local') === '1' || request.headers.get?.('x-force-local') === 'true'));

    if (!text?.trim() || text.length < 20) {
      return NextResponse.json({
        success: false,
        model: 'gemini',
        source: 'Error',
        timestamp: new Date().toISOString(),
        error: 'Text must be at least 20 characters',
      });
    }

    // Local-first paraphrasing: deterministic fallback used by default.
    let paraphrasedText = generateLocalParaphrase(text);
    let source = 'Local';
    let modelUsed = 'local';

    // If a remote LLM is explicitly enabled via env, try it and prefer its output when available.
    if (!forceLocal && (process.env.GROQ_API_KEY || process.env.USE_GROQ_API || process.env.NEXT_PUBLIC_9ROUTER_URL)) {
      try {
        const remote = await paraphraseWithGemini(text, style);
        if (remote && remote.trim().length > 0) {
          paraphrasedText = remote;
          source = '9Router (Gemini)';
          modelUsed = 'gemini';
        }
      } catch (error) {
        // keep local paraphrase on remote failure
        console.warn('Remote paraphrase failed, using local paraphrase');
      }
    }

    return NextResponse.json({
      success: true,
      paraphrasedText,
      model: modelUsed,
      source,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Paraphrase error:', error);
    return NextResponse.json({
      success: false,
      model: 'gemini',
      source: 'Error',
      timestamp: new Date().toISOString(),
      error: 'Failed to paraphrase',
    });
  }
}
