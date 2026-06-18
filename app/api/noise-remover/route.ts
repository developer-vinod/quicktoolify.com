import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { audioUrl, intensity } = await request.json();

    if (!audioUrl || intensity === undefined) {
      return NextResponse.json(
        { error: 'Audio URL and intensity are required' },
        { status: 400 }
      );
    }

    // Mock API response - In production, integrate with audio processing service
    const noiseReduction = Math.floor(intensity * 0.5); // Simple calculation

    const mockDownloadUrl = `https://example.com/audio/${Date.now()}-denoised.mp3`;

    return NextResponse.json(
      {
        success: true,
        downloadUrl: mockDownloadUrl,
        message: `Noise removed with ${intensity}% intensity`,
        fileName: `audio-denoised-${intensity}.mp3`,
        intensity,
        noiseReduction,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Noise remover error:', error);
    return NextResponse.json(
      { error: 'Failed to remove noise. Please try again.' },
      { status: 500 }
    );
  }
}
