import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 30; // Edge function max timeout

// Rate limiting in-memory store (in production, use Redis)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

// Helper: Get client IP
function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  return (forwarded?.split(',')[0] || req.headers.get('x-real-ip') || 'unknown').trim();
}

// Helper: Rate limiting (5 requests per minute per IP)
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const limit = rateLimitStore.get(ip);

  if (!limit || now > limit.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + 60000 });
    return true;
  }

  if (limit.count >= 5) {
    return false;
  }

  limit.count++;
  return true;
}

// Helper: Validate YouTube URL
function isValidYoutubeUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname;
    const pathname = urlObj.pathname;

    // Check if it's a valid YouTube URL
    if (
      (hostname.includes('youtube.com') || hostname.includes('youtu.be')) &&
      (pathname.includes('watch') || hostname.includes('youtu.be'))
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

// Helper: Extract video ID from URL
function getVideoId(url: string): string | null {
  try {
    const urlObj = new URL(url);

    // youtube.com/watch?v=...
    if (urlObj.hostname.includes('youtube.com')) {
      return urlObj.searchParams.get('v');
    }

    // youtu.be/...
    if (urlObj.hostname.includes('youtu.be')) {
      return urlObj.pathname.slice(1);
    }

    return null;
  } catch {
    return null;
  }
}

// Mock function - In production, integrate with real API (yt-dlp, pytube, etc.)
async function fetchVideoInfo(videoId: string) {
  // For demo, return mock data
  // In production, you would call: yt-dlp API, YouTube Extract API, or Cobalt API
  
  return {
    title: 'Sample Video Title',
    duration: 3600,
    thumbnail: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    channelName: 'Channel Name',
    uploadDate: new Date().toISOString().split('T')[0],
    formats: [
      {
        quality: '1080p HD',
        ext: 'mp4',
        filesize: '150-400 MB',
        fps: 60
      },
      {
        quality: '720p HD',
        ext: 'mp4',
        filesize: '80-200 MB',
        fps: 60
      },
      {
        quality: '480p',
        ext: 'mp4',
        filesize: '40-100 MB',
        fps: 30
      },
      {
        quality: 'MP3 Audio',
        ext: 'mp3',
        filesize: '5-20 MB'
      }
    ]
  };
}

export async function POST(req: NextRequest) {
  try {
    // 1. SECURITY: Rate Limiting
    const clientIp = getClientIp(req);
    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a moment and try again.' },
        { status: 429, headers: { 'Retry-After': '60' } }
      );
    }

    // 2. VALIDATION: Parse and validate request
    const body = await req.json().catch(() => null);
    if (!body || !body.url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      );
    }

    const { url } = body;
    const urlString = String(url).trim();

    // 3. SECURITY: Validate URL format
    if (!isValidYoutubeUrl(urlString)) {
      return NextResponse.json(
        { error: 'Please enter a valid YouTube URL (youtube.com or youtu.be)' },
        { status: 400 }
      );
    }

    // 4. SECURITY: Extract and validate video ID
    const videoId = getVideoId(urlString);
    if (!videoId || videoId.length < 10 || videoId.length > 15) {
      return NextResponse.json(
        { error: 'Invalid YouTube video ID' },
        { status: 400 }
      );
    }

    // 5. SECURITY: Prevent abuse - check URL length
    if (urlString.length > 500) {
      return NextResponse.json(
        { error: 'Invalid URL format' },
        { status: 400 }
      );
    }

    // 6. FETCH: Get video information
    // In production, call your backend service or API:
    // - yt-dlp pages: https://yt-dlp.pages.dev/
    // - YouTube Extract API: https://api.api-ninjas.com/v1/youtube
    // - Cobalt API: https://cobalt.tools/api

    const videoData = await fetchVideoInfo(videoId);

    if (!videoData) {
      return NextResponse.json(
        { error: 'Unable to fetch video. It may be private, age-restricted, or deleted.' },
        { status: 400 }
      );
    }

    // 7. OPTIMIZE: Cache headers for performance
    const response = NextResponse.json(videoData);
    response.headers.set('Cache-Control', 'private, max-age=300'); // 5 minute cache
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('X-XSS-Protection', '1; mode=block');

    return response;
  } catch (error) {
    console.error('YouTube Downloader API Error:', error);

    return NextResponse.json(
      { error: 'Server error. Please try again later.' },
      { status: 500 }
    );
  }
}

// CORS preflight
export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400'
    }
  });
}
