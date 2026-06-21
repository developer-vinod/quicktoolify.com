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
    const forceLocal = (request.headers && (request.headers.get?.('x-force-local') === '1' || request.headers.get?.('x-force-local') === 'true'));

    if (!text?.trim() || text.length < 10) {
      return NextResponse.json({
        success: false,
        model: 'gemini',
        source: 'Error',
        timestamp: new Date().toISOString(),
        error: 'Text must be at least 10 characters',
      });
    }

    // Local-first grammar checking: simple deterministic corrections and suggestions.
    function generateLocalGrammarSuggestions(input: string): { corrected: string; errors: string[] } {
      let corrected = input;
      const errors: string[] = [];

      // 1) Remove double spaces
      if (/\s{2,}/.test(corrected)) {
        corrected = corrected.replace(/\s{2,}/g, ' ');
        errors.push('Removed extra spaces');
      }

      // 2) Fix repeated words like "the the"
      if (/\b(\w+)\s+\1\b/i.test(corrected)) {
        corrected = corrected.replace(/\b(\w+)\s+\1\b/gi, '$1');
        errors.push('Removed repeated words');
      }

      // 3) Ensure sentences start with capital letter
      corrected = corrected
        .split(/([.!?]\s+)/)
        .map((part) => {
          if (/[.!?]\s+$/.test(part)) return part;
          return part.replace(/^(\s*)([a-z])/, (_m, s, ch) => s + ch.toUpperCase());
        })
        .join('');

      // 4) Trim leading/trailing spaces
      const trimmed = corrected.trim();
      if (trimmed.length !== corrected.length) {
        corrected = trimmed;
        errors.push('Trimmed whitespace');
      }

      if (errors.length === 0) errors.push('No issues found');
      return { corrected, errors };
    }

    let { corrected: correctedText, errors } = generateLocalGrammarSuggestions(text);
    let source = 'Local';
    let modelUsed = 'local';

    // If remote LLM is enabled, try it and prefer its output when available
    if (!forceLocal && (process.env.GROQ_API_KEY || process.env.USE_GROQ_API || process.env.NEXT_PUBLIC_9ROUTER_URL)) {
      try {
        const result = await checkWithGemini(text);
        if (result?.corrected && result.corrected.trim().length > 0) {
          correctedText = result.corrected;
          errors = result.errors;
          source = '9Router (Gemini)';
          modelUsed = 'gemini';
        }
      } catch (error) {
        console.warn('Remote grammar check failed, using local suggestions');
      }
    }

    return NextResponse.json({
      success: true,
      correctedText,
      errors,
      model: modelUsed,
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
