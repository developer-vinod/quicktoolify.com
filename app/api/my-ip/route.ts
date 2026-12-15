import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  // Get real IP from Vercel headers
  const ip =
    req.headers.get('x-real-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    '0.0.0.0';

  try {
    // ipapi.co — free, no key needed, 1000 req/day
    const r = await fetch(`https://ipapi.co/${ip}/json/`, {
      headers: { 'User-Agent': 'QuickToolify/1.0' },
      signal: AbortSignal.timeout(5000),
    });
    if (r.ok) {
      const d = await r.json();
      if (!d.error) {
        return NextResponse.json({
          ip:       d.ip,
          city:     d.city,
          region:   d.region,
          country:  d.country_name,
          country_code: d.country_code,
          org:      d.org,
          timezone: d.timezone,
          lat:      d.latitude,
          lon:      d.longitude,
          postal:   d.postal,
          asn:      d.asn,
          currency: d.currency,
          calling_code: d.country_calling_code,
          languages: d.languages,
        });
      }
    }
  } catch {}

  // Fallback: ip-api.com — free, no key, 45 req/min
  try {
    const r = await fetch(`http://ip-api.com/json/${ip}?fields=status,message,country,countryCode,region,regionName,city,zip,lat,lon,timezone,isp,org,as,query`, {
      signal: AbortSignal.timeout(5000),
    });
    if (r.ok) {
      const d = await r.json();
      if (d.status === 'success') {
        return NextResponse.json({
          ip:       d.query,
          city:     d.city,
          region:   d.regionName,
          country:  d.country,
          country_code: d.countryCode,
          org:      d.isp,
          timezone: d.timezone,
          lat:      d.lat,
          lon:      d.lon,
          postal:   d.zip,
        });
      }
    }
  } catch {}

  // Last fallback — just the IP
  return NextResponse.json({ ip });
}
