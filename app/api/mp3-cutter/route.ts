import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { audioUrl, startTime, endTime } = await request.json();

    if (!audioUrl || startTime === undefined || endTime === undefined) {
      return NextResponse.json(
        { error: 'Audio URL, start time, and end time are required' },
        { status: 400 }
      );
    }

    const newDuration = endTime - startTime;

    // Mock API response - In production, integrate with ffmpeg service
    const mockDownloadUrl = `https://example.com/audio/${Date.now()}-cut.mp3`;

    return NextResponse.json(
      {
        success: true,
        downloadUrl: mockDownloadUrl,
        message: `Audio cut from ${startTime}s to ${endTime}s`,
        fileName: `audio-cut-${startTime}-${endTime}.mp3`,
        newDuration,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('MP3 cutter error:', error);
    return NextResponse.json(
      { error: 'Failed to cut audio. Please try again.' },
      { status: 500 }
    );
  }
}
