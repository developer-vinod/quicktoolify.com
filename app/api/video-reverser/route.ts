import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { videoUrl, reverseAudio } = await request.json();

    if (!videoUrl) {
      return NextResponse.json(
        { error: 'Video URL is required' },
        { status: 400 }
      );
    }

    // Mock video reversal processing
    const mockDownloadUrl = `https://example.com/video/${Date.now()}-reversed.mp4`;

    return NextResponse.json(
      {
        success: true,
        downloadUrl: mockDownloadUrl,
        fileName: `video-reversed.mp4`,
        reverseAudio,
        message: `Video reversed${reverseAudio ? ' with audio reversal' : ''}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Video reverser error:', error);
    return NextResponse.json(
      { error: 'Failed to reverse video' },
      { status: 500 }
    );
  }
}
