import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { gifUrl, frameRate, videoFormat } = await request.json();

    if (!gifUrl || !frameRate || !videoFormat) {
      return NextResponse.json(
        { error: 'GIF URL, frame rate, and video format are required' },
        { status: 400 }
      );
    }

    // Mock API response - In production, integrate with ffmpeg service
    // This would call your backend service that converts GIF to video
    const mockDownloadUrl = `https://example.com/videos/${Date.now()}-from-gif.${videoFormat.toLowerCase()}`;

    return NextResponse.json(
      {
        success: true,
        downloadUrl: mockDownloadUrl,
        message: `GIF converted to ${videoFormat} at ${frameRate} fps`,
        frameRate: parseInt(frameRate),
        videoFormat,
        fileName: `animation.${videoFormat.toLowerCase()}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('GIF to video conversion error:', error);
    return NextResponse.json(
      { error: 'Conversion failed. Please try again.' },
      { status: 500 }
    );
  }
}
