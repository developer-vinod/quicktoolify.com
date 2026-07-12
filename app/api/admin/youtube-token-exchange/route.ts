import { NextRequest, NextResponse } from 'next/server';

/**
 * Exchanges an OAuth authorization code for tokens
 * and saves the refresh token to Vercel env automatically
 */
export async function POST(req: NextRequest) {
  try {
    const { code, clientId, clientSecret, redirectUri } = await req.json();

    if (!code || !clientId || !clientSecret) {
      return NextResponse.json({ error: 'code, clientId, clientSecret required' }, { status: 400 });
    }

    // Exchange code for tokens
    const res = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri || 'https://www.quicktoolify.com/api/admin/youtube-auth',
        grant_type: 'authorization_code',
      }),
    });

    const tokens = await res.json() as {
      access_token?: string;
      refresh_token?: string;
      error?: string;
      error_description?: string;
    };

    if (tokens.error) {
      return NextResponse.json({ error: tokens.error, description: tokens.error_description }, { status: 400 });
    }

    const refreshToken = tokens.refresh_token;
    if (!refreshToken) {
      return NextResponse.json({ error: 'No refresh_token returned. Make sure prompt=consent was set.' }, { status: 400 });
    }

    // Get channel info
    let channelId = '';
    if (tokens.access_token) {
      const chanRes = await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', {
        headers: { Authorization: `Bearer ${tokens.access_token}` }
      });
      const chanData = await chanRes.json() as { items?: Array<{ id: string }> };
      channelId = chanData.items?.[0]?.id || '';
    }

    // Auto-save to Vercel via API
    const vercelToken = process.env.VERCEL_ACCESS_TOKEN;
    if (vercelToken) {
      const projectId = 'prj_aJVzNpLX84bZLQOPQZiIm0A7M0MZ';
      const headers = { Authorization: `Bearer ${vercelToken}`, 'Content-Type': 'application/json' };
      const envBase = `https://api.vercel.com/v9/projects/${projectId}/env`;

      // Get existing envs
      const envRes = await fetch(envBase, { headers: { Authorization: `Bearer ${vercelToken}` } });
      const envData = await envRes.json() as { envs?: Array<{ key: string; id: string }> };

      const toSave = [
        { key: 'YOUTUBE_REFRESH_TOKEN', value: refreshToken },
        { key: 'YOUTUBE_CLIENT_ID', value: clientId },
        { key: 'YOUTUBE_CLIENT_SECRET', value: clientSecret },
        ...(channelId ? [{ key: 'YOUTUBE_CHANNEL_ID', value: channelId }] : []),
      ];

      for (const item of toSave) {
        const existing = envData.envs?.find(e => e.key === item.key);
        if (existing) {
          await fetch(`${envBase}/${existing.id}`, { method: 'DELETE', headers });
        }
        await fetch(envBase, {
          method: 'POST', headers,
          body: JSON.stringify({ key: item.key, value: item.value, target: ['production', 'preview', 'development'], type: 'encrypted' }),
        });
      }

      console.log(`[YouTubeToken] ✅ Saved refresh token + ${toSave.length} vars to Vercel`);
    }

    return NextResponse.json({
      success: true,
      refreshToken,
      channelId,
      message: 'Refresh token obtained and saved to Vercel!',
    });

  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
