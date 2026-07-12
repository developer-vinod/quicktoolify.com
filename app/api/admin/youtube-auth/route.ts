import { NextRequest, NextResponse } from 'next/server';

/**
 * YouTube OAuth 2.0 Flow
 * 
 * Step 1: GET /api/admin/youtube-auth → redirects to Google consent screen
 * Step 2: Google redirects to /api/admin/youtube-auth?code=xxx → exchanges for tokens
 * Step 3: Shows refresh_token — copy to Vercel env as YOUTUBE_REFRESH_TOKEN
 * 
 * Scopes needed:
 *   - https://www.googleapis.com/auth/youtube.upload
 *   - https://www.googleapis.com/auth/youtube.force-ssl
 */

const SCOPES = [
  'https://www.googleapis.com/auth/youtube.upload',
  'https://www.googleapis.com/auth/youtube.force-ssl',
  'https://www.googleapis.com/auth/youtube',
].join(' ');

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code  = searchParams.get('code');
  const error = searchParams.get('error');

  const clientId     = process.env.YOUTUBE_CLIENT_ID;
  const clientSecret = process.env.YOUTUBE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return NextResponse.json({
      error: 'YOUTUBE_CLIENT_ID and YOUTUBE_CLIENT_SECRET not configured',
      instructions: [
        '1. Go to https://console.cloud.google.com/',
        '2. Create/select project → APIs & Services → Enable "YouTube Data API v3"',
        '3. Go to Credentials → Create OAuth 2.0 Client ID',
        '4. Application type: Web application',
        '5. Authorized redirect URIs: https://www.quicktoolify.com/api/admin/youtube-auth',
        '6. Copy Client ID + Secret to Vercel env vars',
        '7. Then visit this URL again to start OAuth flow',
      ],
    });
  }

  // ── Step 2: Handle callback with authorization code ──────────────────────
  if (code) {
    if (error) {
      return new NextResponse(`
        <html><body style="font-family:sans-serif;padding:2rem;background:#1a1a2e;color:#fff">
          <h2>❌ OAuth Error</h2>
          <p>${error}</p>
        </body></html>
      `, { headers: { 'Content-Type': 'text/html' } });
    }

    try {
      // Exchange code for tokens
      const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          code,
          client_id:     clientId,
          client_secret: clientSecret,
          redirect_uri:  `https://www.quicktoolify.com/api/admin/youtube-auth`,
          grant_type:    'authorization_code',
        }),
      });

      const tokens = await tokenRes.json() as {
        access_token?: string;
        refresh_token?: string;
        error?: string;
        error_description?: string;
      };

      if (tokens.error) {
        return new NextResponse(`
          <html><body style="font-family:sans-serif;padding:2rem;background:#1a1a2e;color:#fff">
            <h2>❌ Token Error: ${tokens.error}</h2>
            <p>${tokens.error_description}</p>
          </body></html>
        `, { headers: { 'Content-Type': 'text/html' } });
      }

      const refreshToken = tokens.refresh_token;
      const accessToken  = tokens.access_token;

      // Get channel info
      let channelId = '';
      let channelTitle = '';
      if (accessToken) {
        const chanRes = await fetch(
          'https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true',
          { headers: { Authorization: `Bearer ${accessToken}` } }
        );
        const chanData = await chanRes.json() as {
          items?: Array<{ id: string; snippet: { title: string } }>;
        };
        channelId    = chanData.items?.[0]?.id || '';
        channelTitle = chanData.items?.[0]?.snippet?.title || '';
      }

      return new NextResponse(`
        <!DOCTYPE html>
        <html>
        <head><title>YouTube OAuth Success</title></head>
        <body style="font-family:-apple-system,sans-serif;padding:2rem;background:#0d0d1a;color:#fff;max-width:700px;margin:0 auto">
          <div style="background:#10b98120;border:2px solid #10b981;border-radius:16px;padding:2rem;margin-bottom:2rem">
            <h2 style="color:#10b981;margin-top:0">✅ YouTube OAuth Successful!</h2>
            <p>Channel: <strong>${channelTitle}</strong> (${channelId})</p>
          </div>

          <div style="background:#1e1e2e;border-radius:12px;padding:1.5rem;margin-bottom:1.5rem">
            <h3 style="color:#a855f7;margin-top:0">📋 STEP 1: Copy these to Vercel Environment Variables</h3>
            <p style="color:#9ca3af;font-size:14px">Go to Vercel → Settings → Environment Variables → Add each below:</p>
            
            <div style="background:#0d0d1a;padding:1rem;border-radius:8px;margin:1rem 0;font-family:monospace;font-size:13px;border:1px solid #333">
              <div style="color:#f59e0b;margin-bottom:8px">YOUTUBE_REFRESH_TOKEN:</div>
              <div style="color:#10b981;word-break:break-all;user-select:all;cursor:pointer" 
                   onclick="navigator.clipboard.writeText(this.innerText)" 
                   title="Click to copy">
                ${refreshToken || '(not provided - you may need to re-authorize with access_type=offline)'}
              </div>
            </div>
            
            <div style="background:#0d0d1a;padding:1rem;border-radius:8px;margin:1rem 0;font-family:monospace;font-size:13px;border:1px solid #333">
              <div style="color:#f59e0b;margin-bottom:8px">YOUTUBE_CHANNEL_ID:</div>
              <div style="color:#10b981;user-select:all;cursor:pointer"
                   onclick="navigator.clipboard.writeText(this.innerText)"
                   title="Click to copy">
                ${channelId}
              </div>
            </div>
          </div>

          <div style="background:#1e1e2e;border-radius:12px;padding:1.5rem">
            <h3 style="color:#a855f7;margin-top:0">📋 STEP 2: You should also have these already set</h3>
            <div style="font-family:monospace;font-size:13px;color:#9ca3af">
              YOUTUBE_CLIENT_ID = (already set)<br>
              YOUTUBE_CLIENT_SECRET = (already set)
            </div>
          </div>

          <div style="margin-top:2rem;padding:1rem;background:#f59e0b20;border-radius:8px;font-size:14px;color:#f59e0b">
            ⚠️ After adding all env vars to Vercel, go to Deployments and click Redeploy to apply them.
          </div>

          <script>
            // Auto-copy refresh token to clipboard
            if ('${refreshToken}') {
              try { navigator.clipboard.writeText('${refreshToken}'); } catch(e) {}
            }
          </script>
        </body>
        </html>
      `, { headers: { 'Content-Type': 'text/html' } });

    } catch (err) {
      return new NextResponse(`Error: ${err}`, { status: 500 });
    }
  }

  // ── Step 1: Redirect to Google consent screen ────────────────────────────
  const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  authUrl.searchParams.set('client_id', clientId);
  authUrl.searchParams.set('redirect_uri', `https://www.quicktoolify.com/api/admin/youtube-auth`);
  authUrl.searchParams.set('response_type', 'code');
  authUrl.searchParams.set('scope', SCOPES);
  authUrl.searchParams.set('access_type', 'offline');
  authUrl.searchParams.set('prompt', 'consent'); // Force to always return refresh_token

  return NextResponse.redirect(authUrl.toString());
}
