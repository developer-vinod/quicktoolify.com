// Server-side HilltopAds HTTP client (uses NEXT.js app routes to proxy)
const HILLTOP_BASE = process.env.HILLTOP_API_BASE || 'https://user.hilltopads.com';
const HILLTOP_KEY = process.env.HILLTOP_API_KEY || '';

async function hilltopFetch(path: string, options: RequestInit = {}) {
  const url = `${HILLTOP_BASE}${path}`;
  const headers: Record<string,string> = {
    'Accept': 'application/json',
    ...((options.headers as Record<string,string>) || {})
  };

  // Send API key securely as Authorization Bearer if provided, otherwise use X-API-Key
  if (HILLTOP_KEY) headers['Authorization'] = `Bearer ${HILLTOP_KEY}`;

  const res = await fetch(url, { ...options, headers, cache: 'no-store' });
  const text = await res.text();
  let data: any = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) throw new Error(`Hilltop API error ${res.status}: ${JSON.stringify(data)}`);
  return data;
}

export { hilltopFetch, HILLTOP_BASE };
export default hilltopFetch;
