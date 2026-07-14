import { NextRequest, NextResponse } from 'next/server';

// VAST proxy — fetches VAST XML server-side to avoid CORS issues
export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get('url');

  if (!url) {
    return NextResponse.json({ error: 'Missing url param' }, { status: 400 });
  }

  // Only allow HilltopAds / physicaldad.com VAST URLs
  const allowed = ['physicaldad.com', 'untimely-hello.com', 'hilltopads.com'];
  const isAllowed = allowed.some(domain => url.includes(domain));
  if (!isAllowed) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; VAST/3.0)',
        'Accept': 'application/xml, text/xml, */*',
      },
      // 5 second timeout
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Upstream error' }, { status: 502 });
    }

    const xml = await res.text();

    return new NextResponse(xml, {
      status: 200,
      headers: {
        'Content-Type': 'text/xml',
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (err) {
    return NextResponse.json({ error: 'Fetch failed' }, { status: 500 });
  }
}
