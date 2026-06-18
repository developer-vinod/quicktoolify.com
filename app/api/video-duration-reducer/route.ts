import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { videoUrl, videoDuration, reductionPercentage } = await request.json();

    if (!videoUrl || !videoDuration || !reductionPercentage) {
      return NextResponse.json(
        { error: 'Video URL, duration, and reduction percentage are required' },
        { status: 400 }
      );
    }

    const newDuration = Math.round(
      parseInt(videoDuration) * (1 - parseInt(reductionPercentage) / 100)
    );

    // Mock API response - In production, integrate with ffmpeg service
    // This would call your backend service that compresses video
    const mockDownloadUrl = `https://example.com/videos/${Date.now()}-compressed.mp4`;

    return NextResponse.json(
      {
        success: true,
        downloadUrl: mockDownloadUrl,
        message: `Video duration reduced from ${videoDuration}s to ${newDuration}s`,
        originalDuration: parseInt(videoDuration),
        newDuration,
        reductionPercentage: parseInt(reductionPercentage),
        fileName: `video-compressed-${newDuration}s.mp4`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Video duration reducer error:', error);
    return NextResponse.json(
      { error: 'Compression failed. Please try again.' },
      { status: 500 }
    );
  }
}
