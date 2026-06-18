import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { videoUrl, startTime, endTime } = await request.json();

    if (!videoUrl || startTime === undefined || endTime === undefined) {
      return NextResponse.json(
        { error: 'Video URL, start time, and end time are required' },
        { status: 400 }
      );
    }

    if (endTime <= startTime) {
      return NextResponse.json(
        { error: 'End time must be greater than start time' },
        { status: 400 }
      );
    }

    // Mock video trimming processing
    const duration = (endTime - startTime).toFixed(1);
    const mockDownloadUrl = `https://example.com/video/${Date.now()}-trimmed.mp4`;

    return NextResponse.json(
      {
        success: true,
        downloadUrl: mockDownloadUrl,
        fileName: `video-trimmed.mp4`,
        startTime,
        endTime,
        duration,
        message: `Video trimmed from ${startTime}s to ${endTime}s (${duration}s duration)`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Video trim error:', error);
    return NextResponse.json(
      { error: 'Failed to trim video' },
      { status: 500 }
    );
  }
}
