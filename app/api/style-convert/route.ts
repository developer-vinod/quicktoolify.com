import { NextRequest, NextResponse } from 'next/server';

interface StyleRequest {
  text: string;
  targetStyle: string;
}

interface StyleResponse {
  success: boolean;
  styledText?: string;
  model: string;
  source: string;
  timestamp: string;
  error?: string;
}

function toTitleCase(s: string) {
  return s.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
}

function toSentenceCase(s: string) {
  return s.replace(/([^.!?]\s*)([a-z])/g, (m, p1, p2) => p1 + p2.toUpperCase());
}

function applyTargetStyle(text: string, style: string): string {
  const st = style?.toLowerCase?.() || '';
  if (st.includes('upper')) return text.toUpperCase();
  if (st.includes('lower')) return text.toLowerCase();
  if (st.includes('title')) return toTitleCase(text);
  if (st.includes('sentence')) return toSentenceCase(text);
  if (st.includes('kebab') || st.includes('slug')) return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (st.includes('snake')) return text.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  // default: professional -> trim and normalize spaces
  return text.replace(/\s+/g, ' ').trim();
}

async function convertStyleWithGemini(text: string, targetStyle: string): Promise<string> {
  // remote Gemini/Groq is optional; only call when enabled via env
  if (!process.env.GROQ_API_KEY && !process.env.USE_GROQ_API) {
    throw new Error('Remote API disabled');
  }
  try {
    const prompt = `Convert this text to ${targetStyle} writing style:\n\n${text}\n\nMaintain the message but change the style appropriately.`;

    const response = await fetch(`${process.env.NEXT_PUBLIC_9ROUTER_URL}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gemini',
        messages: [
          { role: 'system', content: 'You are an expert writer who can convert text to different writing styles.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) throw new Error('Failed');
    const data = await response.json();
    return data.choices?.[0]?.message?.content || '';
  } catch (error) {
    throw error;
  }
}

export async function POST(request: NextRequest): Promise<NextResponse<StyleResponse>> {
  try {
    const body: StyleRequest = await request.json();
    const { text = '', targetStyle = 'professional' } = body;

    if (!text?.trim() || text.length < 20) {
      return NextResponse.json({
        success: false,
        model: 'local',
        source: 'Error',
        timestamp: new Date().toISOString(),
        error: 'Text must be at least 20 characters',
      });
    }

    // Default: use local deterministic converters
    let styledText = applyTargetStyle(text, targetStyle);
    let source = 'Local (Rule-based)';

    // If env requests remote, try Gemini/Groq as fallback
    const useRemote = !!process.env.GROQ_API_KEY || !!process.env.USE_GROQ_API;
    if (useRemote) {
      try {
        styledText = await convertStyleWithGemini(text, targetStyle);
        source = '9Router (Gemini)';
      } catch (err) {
        // keep local styledText
      }
    }

    return NextResponse.json({
      success: true,
      styledText,
      model: useRemote ? 'gemini' : 'local',
      source,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      model: 'local',
      source: 'Error',
      timestamp: new Date().toISOString(),
      error: 'Failed to convert style',
    });
  }
}
