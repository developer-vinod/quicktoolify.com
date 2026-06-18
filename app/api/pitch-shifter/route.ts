import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { audioUrl, semitones } = await request.json();

    if (!audioUrl || semitones === undefined) {
      return NextResponse.json(
        { error: 'Audio URL and semitone value are required' },
        { status: 400 }
      );
    }

    // Calculate frequency ratio: each semitone = 2^(1/12)
    const frequencyRatio = Math.pow(2, semitones / 12);

    const mockDownloadUrl = `https://example.com/audio/${Date.now()}-pitched.mp3`;

    return NextResponse.json(
      {
        success: true,
        downloadUrl: mockDownloadUrl,
        message: `Pitch shifted by ${semitones} semitones`,
        fileName: `audio-pitched-${semitones}.mp3`,
        semitones,
        frequencyRatio,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Pitch shifter error:', error);
    return NextResponse.json(
      { error: 'Failed to shift pitch. Please try again.' },
      { status: 500 }
    );
  }
}
