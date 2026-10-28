import { NextRequest, NextResponse } from 'next/server';
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers';

export const maxDuration = 60;

/**
 * /api/admin/video-export
 * 
 * Receives base64 video + thumbnail from browser canvas recording,
 * uploads to Cloudinary, saves meta JSON, returns URLs.
 */

interface ExportPayload {
  videoBase64: string;        // base64 encoded webm/mp4
  thumbnailBase64: string;    // base64 encoded png (1280×720)
  thumbnailVertBase64?: string; // base64 encoded png (1080×1920)
  meta: {
    title: string;
    description: string;
    tags: string[];
    pinnedComment: string;
    hashtags: string[];
    toolName: string;
    toolSlug: string;
    voiceoverScript: string;
    timestamps: string[];
  };
}

// ─── Cloudinary upload helper ─────────────────────────────────────────────────
async function uploadToCloudinary(
  base64Data: string,
  resourceType: 'video' | 'image' | 'raw',
  folder: string,
  publicId: string,
  format?: string
): Promise<{ url: string; secureUrl: string; publicId: string } | null> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey    = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    console.warn('[VideoExport] Cloudinary not configured');
    return null;
  }

  try {
    // Build the data URI if not already
    const dataUri = base64Data.startsWith('data:')
      ? base64Data
      : `data:${resourceType === 'video' ? 'video/webm' : 'image/png'};base64,${base64Data}`;

    const formData = new FormData();
    formData.append('file', dataUri);
    formData.append('upload_preset', `quicktoolify_${resourceType}`);
    formData.append('folder', folder);
    formData.append('public_id', publicId);
    if (format) formData.append('format', format);

    const timestamp = Math.floor(Date.now() / 1000);
    formData.append('timestamp', String(timestamp));
    formData.append('api_key', apiKey);

    // Generate signature
    const sigStr = `folder=${folder}&public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
    const encoder = new TextEncoder();
    const data = encoder.encode(sigStr);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const signature = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    formData.append('signature', signature);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
      { method: 'POST', body: formData, signal: AbortSignal.timeout(55000) }
    );

    if (!res.ok) {
      const err = await res.text();
      console.error('[VideoExport] Cloudinary error:', err.slice(0, 200));
      return null;
    }

    const result = await res.json() as {
      secure_url: string; url: string; public_id: string;
    };

    return {
      url: result.url,
      secureUrl: result.secure_url,
      publicId: result.public_id,
    };
  } catch (err) {
    console.error('[VideoExport] Upload error:', err instanceof Error ? err.message : err);
    return null;
  }
}

// ─── POST handler ─────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const payload = await req.json() as ExportPayload;
    const { videoBase64, thumbnailBase64, thumbnailVertBase64, meta } = payload;

    if (!meta?.toolSlug) {
      return NextResponse.json({ success: false, message: 'meta.toolSlug required' }, { status: 400 });
    }

    const slug    = meta.toolSlug;
    const dateStr = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const folder  = `quicktoolify/videos/${slug}`;
    const vidId   = `${slug}-${dateStr}`;

    console.log(`[VideoExport] Uploading for tool: ${slug}`);

    // Upload only video + meta (no thumbnail)
    const [videoResult, metaJsonResult] = await Promise.all([
      videoBase64
        ? uploadToCloudinary(videoBase64, 'video', folder, vidId, 'mp4')
        : Promise.resolve(null),
      Promise.resolve(null), // placeholder
    ]);

    // Build meta JSON
    const metaJson = {
      tool: meta.toolName,
      slug: meta.toolSlug,
      generatedAt: new Date().toISOString(),
      youtube: {
        title: meta.title,
        description: meta.description,
        tags: meta.tags,
        category: '28',
        defaultLanguage: 'en',
        defaultAudioLanguage: 'en',
        privacyStatus: 'public',
        madeForKids: false,
      },
      publishing: {
        pinnedComment: meta.pinnedComment,
        hashtags: meta.hashtags,
      },
      assets: {
        videoUrl: videoResult?.secureUrl || null,
      },
      voiceover: {
        script: meta.voiceoverScript,
        timestamps: meta.timestamps,
      },
    };

    // Upload meta JSON
    const metaBase64 = Buffer.from(JSON.stringify(metaJson, null, 2)).toString('base64');
    const metaResult = await uploadToCloudinary(
      `data:application/json;base64,${metaBase64}`,
      'raw', folder, `${vidId}-meta`, 'json'
    );

    return NextResponse.json({
      success: true,
      assets: {
        videoUrl:  videoResult?.secureUrl || null,
        metaUrl:   metaResult?.secureUrl  || null,
      },
      meta: metaJson,
      cloudinary: {
        configured: !!(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY),
        folder,
      },
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[VideoExport] Error:', msg);
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}
