import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { songTitle, artist } = await request.json();

    if (!songTitle || !artist) {
      return NextResponse.json(
        { error: 'Song title and artist are required' },
        { status: 400 }
      );
    }

    // Mock API response - Could integrate with Groq for intelligent lyric search
    // In production, would query music lyrics API or use AI to fetch lyrics
    const mockLyrics = `Verse 1:\nA song about ${songTitle} by ${artist}\nWith beautiful melody and rhythm\n\nChorus:\nSing it loud, sing it proud\nThe music will guide us now`;

    const downloadUrl = `data:text/plain;charset=utf-8,${encodeURIComponent(mockLyrics)}`;

    return NextResponse.json(
      {
        success: true,
        title: songTitle,
        artist,
        lyrics: mockLyrics,
        source: 'Music Database',
        downloadUrl,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Lyric finder error:', error);
    return NextResponse.json(
      { error: 'Lyrics not found. Please try a different song or artist.' },
      { status: 500 }
    );
  }
}
