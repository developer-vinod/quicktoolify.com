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

async function convertStyleWithGemini(text: string, targetStyle: string): Promise<string> {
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
        model: 'gemini',
        source: 'Error',
        timestamp: new Date().toISOString(),
        error: 'Text must be at least 20 characters',
      });
    }

    let styledText = '';
    let source = 'Local (Fallback)';

    try {
      styledText = await convertStyleWithGemini(text, targetStyle);
      source = '9Router (Gemini)';
    } catch (error) {
      styledText = text;
    }

    return NextResponse.json({
      success: true,
      styledText,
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
      error: 'Failed to convert style',
    });
  }
}
