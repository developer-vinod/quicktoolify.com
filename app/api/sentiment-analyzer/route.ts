import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;
    const forceLocal = String(request.headers.get('x-force-local') || '') === '1'

    // If forced local or no API key, use fallback analyzer
    if (forceLocal || !apiKey) {
      return analyzeWithFallback(text);
    }

    // Use Groq API for sentiment analysis
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'mixtral-8x7b-32768',
        messages: [
          {
            role: 'system',
            content: 'You are a sentiment analysis expert. Analyze the sentiment of the given text and respond with ONLY valid JSON (no markdown, no code blocks) in this exact format: {"sentiment": "positive|negative|neutral|mixed", "score": 0.0-1.0, "confidence": 0.0-1.0, "emotionalTones": [{"emotion": "string", "score": 0.0-1.0}], "keyPhrases": ["string"], "suggestions": ["string"]}',
          },
          {
            role: 'user',
            content: `Analyze this text for sentiment and emotional tone:\n\n${text}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      // Fallback if Groq API fails
      return analyzeWithFallback(text);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content || '';

    // Parse JSON response
    let analysisResult;
    try {
      analysisResult = JSON.parse(content);
    } catch {
      // If JSON parsing fails, use fallback
      return analyzeWithFallback(text);
    }

    return NextResponse.json(analysisResult);
  } catch (error: any) {
    console.error('Sentiment analyzer error:', error)
    // Always fallback to basic analysis if there's any error
    return analyzeWithFallback('');
  }
}

function analyzeWithFallback(text: string) {
  // Basic sentiment analysis without API
  const positivWords = [
    'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'happy',
    'awesome', 'brilliant', 'perfect', 'beautiful', 'best', 'positive', 'success', 'glad',
  ];
  const negativeWords = [
    'bad', 'terrible', 'awful', 'horrible', 'hate', 'sad', 'angry', 'disappointing',
    'worst', 'negative', 'fail', 'poor', 'sick', 'wrong', 'broken', 'upset',
  ];

  const lowerText = text.toLowerCase();
  let positiveCount = 0;
  let negativeCount = 0;

  positivWords.forEach((word) => {
    const regex = new RegExp(`\\b${word}\\b`, 'g');
    positiveCount += (lowerText.match(regex) || []).length;
  });

  negativeWords.forEach((word) => {
    const regex = new RegExp(`\\b${word}\\b`, 'g');
    negativeCount += (lowerText.match(regex) || []).length;
  });

  const total = positiveCount + negativeCount;
  let sentiment: 'positive' | 'negative' | 'neutral' | 'mixed' = 'neutral';
  let score = 0.5;

  if (total > 0) {
    score = positiveCount / total;
    if (score > 0.6) sentiment = 'positive';
    else if (score < 0.4) sentiment = 'negative';
    else sentiment = 'mixed';
  }

  const emotionalTones = [];
  if (positiveCount > 0)
    emotionalTones.push({ emotion: 'positive', score: Math.min(positiveCount / 10, 1) });
  if (negativeCount > 0)
    emotionalTones.push({ emotion: 'negative', score: Math.min(negativeCount / 10, 1) });
  if (total === 0) emotionalTones.push({ emotion: 'neutral', score: 1 });

  return NextResponse.json({
    sentiment,
    score,
    confidence: total > 0 ? Math.min(0.7 + (total / 100) * 0.3, 1) : 0.5,
    emotionalTones,
    keyPhrases: [],
    suggestions: [
      total === 0 ? 'Add more emotional words for better analysis' : 'Analysis complete',
    ],
  });
}
