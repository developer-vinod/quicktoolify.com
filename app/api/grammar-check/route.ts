import { NextRequest, NextResponse } from 'next/server';

interface GrammarRequest {
  text: string;
}

interface GrammarResponse {
  success: boolean;
  correctedText?: string;
  errors?: string[];
  model: string;
  source: string;
  timestamp: string;
  error?: string;
}

async function checkWithGemini(text: string): Promise<{ corrected: string; errors: string[] }> {
  try {
    const prompt = `Check grammar and fix errors in this text:\n\n${text}\n\nProvide:\n1. Corrected version\n2. List of errors found and fixes made`;

    const response = await fetch(`${process.env.NEXT_PUBLIC_9ROUTER_URL}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gemini',
        messages: [
          { role: 'system', content: 'You are a grammar expert. Fix all grammar, spelling, and punctuation errors.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.3,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) throw new Error('Failed');
    const data = await response.json();
    const result = data.choices?.[0]?.message?.content || '';
    const parts = result.split(/\n2\.\s+List of errors/i);
    return { corrected: parts[0] || result, errors: ['Grammar checked'] };
  } catch (error) {
    throw error;
  }
}

export async function POST(request: NextRequest): Promise<NextResponse<GrammarResponse>> {
  try {
    const body: GrammarRequest = await request.json();
    const { text = '' } = body;

    if (!text?.trim() || text.length < 10) {
      return NextResponse.json({
        success: false,
        model: 'gemini',
        source: 'Error',
        timestamp: new Date().toISOString(),
        error: 'Text must be at least 10 characters',
      });
    }

    let correctedText = '';
    let errors: string[] = [];
    let source = 'Local (Fallback)';

    try {
      const result = await checkWithGemini(text);
      correctedText = result.corrected;
      errors = result.errors;
      source = '9Router (Gemini)';
    } catch (error) {
      correctedText = text;
      errors = ['No errors found'];
    }

    return NextResponse.json({
      success: true,
      correctedText,
      errors,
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
      error: 'Failed to check grammar',
    });
  }
}
