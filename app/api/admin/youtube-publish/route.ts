import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 60;

/**
 * /api/admin/youtube-publish
 * 
 * Publishes a video to YouTube using YouTube Data API v3.
 * Uses OAuth 2.0 refresh token (stored in Vercel env).
 * 
 * Required env vars:
 *   YOUTUBE_CLIENT_ID      — from Google Cloud Console OAuth 2.0
 *   YOUTUBE_CLIENT_SECRET  — from Google Cloud Console OAuth 2.0
 *   YOUTUBE_REFRESH_TOKEN  — obtained via one-time OAuth flow
 *   YOUTUBE_CHANNEL_ID     — your channel ID (e.g. UCxxxxxxx)
 */

interface PublishPayload {
  videoUrl: string;          // Cloudinary video URL
  thumbnailUrl?: string;     // Cloudinary thumbnail URL
  title: string;
  description: string;
  tags: string[];
  categoryId?: string;       // default '28' = Science & Technology
  privacyStatus?: 'public' | 'unlisted' | 'private';
  pinnedComment?: string;
  madeForKids?: boolean;
}

// ─── Get fresh access token using refresh token ────────────────────────────
async function getAccessToken(): Promise<string> {
  const clientId     = process.env.YOUTUBE_CLIENT_ID;
  const clientSecret = process.env.YOUTUBE_CLIENT_SECRET;
  const refreshToken = process.env.YOUTUBE_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error('YouTube OAuth credentials not configured (YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, YOUTUBE_REFRESH_TOKEN)');
  }

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id:     clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type:    'refresh_token',
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Failed to refresh YouTube token: ${err.slice(0, 200)}`);
  }

  const data = await res.json() as { access_token: string; error?: string };
  if (data.error) throw new Error(`OAuth error: ${data.error}`);
  return data.access_token;
}

// ─── Download video from Cloudinary URL as buffer ─────────────────────────
async function fetchVideoBuffer(url: string): Promise<Buffer> {
  const res = await fetch(url, { signal: AbortSignal.timeout(50000) });
  if (!res.ok) throw new Error(`Failed to fetch video: ${res.status}`);
  const arrayBuf = await res.arrayBuffer();
  return Buffer.from(arrayBuf);
}

// ─── Resumable upload to YouTube ──────────────────────────────────────────
async function uploadVideoToYouTube(
  accessToken: string,
  videoBuffer: Buffer,
  metadata: {
    title: string; description: string; tags: string[];
    categoryId: string; privacyStatus: string; madeForKids: boolean;
  }
): Promise<string> {
  // Step 1: Initialize resumable upload
  const initRes = await fetch(
    'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'X-Upload-Content-Type': 'video/mp4',
        'X-Upload-Content-Length': String(videoBuffer.length),
      },
      body: JSON.stringify({
        snippet: {
          title: metadata.title,
          description: metadata.description,
          tags: metadata.tags,
          categoryId: metadata.categoryId,
          defaultLanguage: 'en',
          defaultAudioLanguage: 'en',
        },
        status: {
          privacyStatus: metadata.privacyStatus,
          madeForKids: metadata.madeForKids,
          selfDeclaredMadeForKids: metadata.madeForKids,
        },
      }),
    }
  );

  if (!initRes.ok) {
    const err = await initRes.text();
    throw new Error(`YouTube init upload failed: ${err.slice(0, 300)}`);
  }

  const uploadUrl = initRes.headers.get('Location');
  if (!uploadUrl) throw new Error('YouTube did not return upload URL');

  // Step 2: Upload video bytes
  const uploadRes = await fetch(uploadUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': 'video/mp4',
      'Content-Length': String(videoBuffer.length),
    },
    body: videoBuffer,
    signal: AbortSignal.timeout(55000),
  });

  if (!uploadRes.ok && uploadRes.status !== 200 && uploadRes.status !== 201) {
    const err = await uploadRes.text();
    throw new Error(`YouTube video upload failed: ${err.slice(0, 300)}`);
  }

  const result = await uploadRes.json() as { id?: string; error?: { message: string } };
  if (result.error) throw new Error(`YouTube upload error: ${result.error.message}`);
  if (!result.id) throw new Error('YouTube did not return video ID');

  return result.id;
}

// ─── Set thumbnail ─────────────────────────────────────────────────────────
async function setThumbnail(accessToken: string, videoId: string, thumbnailUrl: string): Promise<void> {
  // Download thumbnail
  const thumbRes = await fetch(thumbnailUrl, { signal: AbortSignal.timeout(15000) });
  if (!thumbRes.ok) return;
  const thumbBuf = Buffer.from(await thumbRes.arrayBuffer());

  await fetch(
    `https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${videoId}&uploadType=media`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'image/jpeg',
        'Content-Length': String(thumbBuf.length),
      },
      body: thumbBuf,
    }
  );
}

// ─── Post pinned comment ───────────────────────────────────────────────────
async function postPinnedComment(
  accessToken: string, videoId: string, comment: string
): Promise<void> {
  const res = await fetch(
    'https://www.googleapis.com/youtube/v3/commentThreads?part=snippet',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        snippet: {
          videoId,
          topLevelComment: {
            snippet: { textOriginal: comment },
          },
        },
      }),
    }
  );

  if (!res.ok) {
    console.warn('[YouTubePublish] Comment post failed:', res.status);
    return;
  }

  // Pin the comment
  const commentData = await res.json() as { id?: string };
  if (commentData.id) {
    await fetch(
      'https://www.googleapis.com/youtube/v3/comments?part=snippet',
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: commentData.id,
          snippet: {
            textOriginal: comment,
            likeCount: 0,
          },
        }),
      }
    );
  }
}

// ─── POST handler ──────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const payload = await req.json() as PublishPayload;
    const {
      videoUrl, thumbnailUrl,
      title, description, tags,
      categoryId = '28',
      privacyStatus = 'public',
      pinnedComment,
      madeForKids = false,
    } = payload;

    if (!videoUrl) {
      return NextResponse.json({ success: false, message: 'videoUrl required' }, { status: 400 });
    }
    if (!title || !description) {
      return NextResponse.json({ success: false, message: 'title and description required' }, { status: 400 });
    }

    console.log(`[YouTubePublish] Starting upload: "${title.slice(0, 50)}"`);

    // 1. Get fresh access token
    const accessToken = await getAccessToken();
    console.log('[YouTubePublish] Got access token ✅');

    // 2. Download video
    console.log('[YouTubePublish] Downloading video from Cloudinary...');
    const videoBuffer = await fetchVideoBuffer(videoUrl);
    console.log(`[YouTubePublish] Video downloaded: ${(videoBuffer.length / 1024 / 1024).toFixed(1)}MB`);

    // 3. Upload to YouTube
    console.log('[YouTubePublish] Uploading to YouTube...');
    const videoId = await uploadVideoToYouTube(accessToken, videoBuffer, {
      title,
      description,
      tags: tags.slice(0, 30), // YouTube max 30 tags
      categoryId,
      privacyStatus,
      madeForKids,
    });
    console.log(`[YouTubePublish] Video uploaded: ${videoId} ✅`);

    // 4. Set thumbnail
    if (thumbnailUrl) {
      console.log('[YouTubePublish] Setting thumbnail...');
      await setThumbnail(accessToken, videoId, thumbnailUrl);
      console.log('[YouTubePublish] Thumbnail set ✅');
    }

    // 5. Post pinned comment
    if (pinnedComment) {
      console.log('[YouTubePublish] Posting pinned comment...');
      await postPinnedComment(accessToken, videoId, pinnedComment);
      console.log('[YouTubePublish] Comment posted ✅');
    }

    const videoLink = `https://www.youtube.com/watch?v=${videoId}`;
    console.log(`[YouTubePublish] 🎉 PUBLISHED: ${videoLink}`);

    return NextResponse.json({
      success: true,
      videoId,
      videoUrl: videoLink,
      channelUrl: `https://www.youtube.com/channel/${process.env.YOUTUBE_CHANNEL_ID || ''}`,
      message: 'Video published successfully to YouTube!',
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[YouTubePublish] Error:', msg);
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

// ─── GET — check YouTube config status ────────────────────────────────────
export async function GET() {
  return NextResponse.json({
    configured: {
      clientId:     !!process.env.YOUTUBE_CLIENT_ID,
      clientSecret: !!process.env.YOUTUBE_CLIENT_SECRET,
      refreshToken: !!process.env.YOUTUBE_REFRESH_TOKEN,
      channelId:    !!process.env.YOUTUBE_CHANNEL_ID,
    },
    instructions: {
      step1: 'Go to Google Cloud Console → Create OAuth 2.0 credentials',
      step2: 'Enable YouTube Data API v3',
      step3: 'Run OAuth flow at /api/admin/youtube-auth to get refresh token',
      step4: 'Set YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, YOUTUBE_REFRESH_TOKEN, YOUTUBE_CHANNEL_ID in Vercel env',
    },
  });
}
