import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 30;

/**
 * Generates Text-to-Speech audio for video voiceover
 * Uses Google Cloud TTS with Indian English voice (natural, warm, engaging)
 * 
 * Falls back to browser Web Speech API if Google TTS not configured
 */

// ─── Google Cloud TTS (Best quality — Indian male voice) ─────────────────────
async function generateGoogleTTS(text: string): Promise<string | null> {
  const apiKey = process.env.GOOGLE_CLOUD_TTS_API_KEY || process.env.GOOGLE_GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: { text },
          voice: {
            languageCode: 'en-IN',
            name: 'en-IN-Wavenet-B', // Indian male, natural, warm
            // Alternatives: en-IN-Wavenet-A (male), en-IN-Wavenet-C (male), en-IN-Wavenet-D (female)
          },
          audioConfig: {
            audioEncoding: 'MP3',
            speakingRate: 1.0, // normal pace for 60-second video
            pitch: 0.0, // neutral
            volumeGainDb: 0.0,
            effectsProfileId: ['headphone-class-device'], // optimized for mobile
          },
        }),
        signal: AbortSignal.timeout(25000),
      }
    );

    if (!res.ok) {
      console.warn(`[TTS] Google TTS error: ${res.status}`);
      return null;
    }

    const data = await res.json() as { audioContent?: string };
    if (!data.audioContent) return null;

    // Return base64 audio as data URL
    return `data:audio/mp3;base64,${data.audioContent}`;
  } catch (err) {
    console.error('[TTS] Google TTS failed:', err instanceof Error ? err.message : err);
    return null;
  }
}

// ─── Fallback: OpenAI TTS (if Google fails) ──────────────────────────────────
async function generateOpenAITTS(text: string): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'tts-1', // tts-1-hd for higher quality but slower
        voice: 'onyx', // deep male voice (closest to Indian accent with prompt tuning)
        input: text,
        speed: 1.0,
      }),
      signal: AbortSignal.timeout(25000),
    });

    if (!res.ok) {
      console.warn(`[TTS] OpenAI TTS error: ${res.status}`);
      return null;
    }

    const audioBuffer = await res.arrayBuffer();
    const base64 = Buffer.from(audioBuffer).toString('base64');
    return `data:audio/mp3;base64,${base64}`;
  } catch (err) {
    console.error('[TTS] OpenAI TTS failed:', err instanceof Error ? err.message : err);
    return null;
  }
}

// ─── POST handler ─────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, voice = 'indian-male' } = body as {
      text: string;
      voice?: string;
    };

    if (!text?.trim()) {
      return NextResponse.json(
        { success: false, message: 'text is required' },
        { status: 400 }
      );
    }

    console.log(`[TTS] Generating ${voice} voice for ${text.length} chars`);

    // Try Google TTS first (best for Indian voice)
    let audioDataUrl = await generateGoogleTTS(text);

    // Fallback to OpenAI if Google fails
    if (!audioDataUrl) {
      console.log('[TTS] Google TTS unavailable, trying OpenAI TTS...');
      audioDataUrl = await generateOpenAITTS(text);
    }

    // If all failed, return error with browser fallback suggestion
    if (!audioDataUrl) {
      return NextResponse.json({
        success: false,
        message: 'TTS API unavailable — use browser Web Speech API as fallback',
        fallback: 'browser',
      });
    }

    console.log(`[TTS] Generated audio: ${audioDataUrl.slice(0, 50)}...`);

    return NextResponse.json({
      success: true,
      audioDataUrl,
      voice,
      textLength: text.length,
      estimatedDuration: Math.ceil(text.split(' ').length / 2.5), // ~150 words per minute
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[TTS] Error:', msg);
    return NextResponse.json(
      { success: false, message: msg },
      { status: 500 }
    );
  }
}

// ─── GET handler (info) ───────────────────────────────────────────────────────
export async function GET() {
  const hasGoogle = !!(process.env.GOOGLE_CLOUD_TTS_API_KEY || process.env.GOOGLE_GEMINI_API_KEY);
  const hasOpenAI = !!process.env.OPENAI_API_KEY;

  return NextResponse.json({
    service: 'Video TTS Generator',
    voicesAvailable: ['indian-male', 'indian-female'],
    providers: {
      google: hasGoogle ? 'configured' : 'not configured',
      openai: hasOpenAI ? 'configured' : 'not configured',
    },
    usage: 'POST { text, voice } to generate audio',
  });
}
