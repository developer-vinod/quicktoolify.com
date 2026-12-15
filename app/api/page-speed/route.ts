import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const PSI_API = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';

function vitalStatus(abbr: string, value: number): 'good' | 'needs-improvement' | 'poor' {
  const thresholds: Record<string, [number, number]> = {
    FCP:  [1800, 3000],
    LCP:  [2500, 4000],
    CLS:  [0.1,  0.25],
    TBT:  [200,  600],
    SI:   [3400, 5800],
    TTI:  [3800, 7300],
    FID:  [100,  300],
    INP:  [200,  500],
    TTFB: [800,  1800],
  };
  const t = thresholds[abbr];
  if (!t) return 'good';
  if (value <= t[0]) return 'good';
  if (value <= t[1]) return 'needs-improvement';
  return 'poor';
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url      = searchParams.get('url');
  const strategy = searchParams.get('strategy') || 'mobile';

  if (!url) return NextResponse.json({ error: 'URL required' }, { status: 400 });

  const apiKey = process.env.GOOGLE_API_KEY_1 || process.env.NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE;
  // Try multiple keys if first fails quota
  const apiKeys = [
    process.env.GOOGLE_API_KEY_1, process.env.GOOGLE_API_KEY_2,
    process.env.GOOGLE_API_KEY_3, process.env.GOOGLE_API_KEY_4,
    process.env.GOOGLE_API_KEY_5,
  ].filter(Boolean) as string[];

  const apiUrl = `${PSI_API}?url=${encodeURIComponent(url)}&strategy=${strategy}&category=performance&category=accessibility&category=seo&category=best-practices`;

  try {
    // Try each API key until one works (quota rotation)
    let r: Response | null = null;
    let lastError = '';

    for (const key of [...apiKeys, '']) {
      const keyParam = key ? `&key=${key}` : '';
      try {
        r = await fetch(`${apiUrl}${keyParam}`, { signal: AbortSignal.timeout(25000) });
        if (r.status !== 429 && r.status !== 403) break; // success or non-quota error
        lastError = `Key quota exceeded`;
      } catch (e: any) {
        lastError = e.message;
      }
    }

    if (!r || !r.ok) {
      const err = r ? await r.json() : { error: { message: lastError } };
      return NextResponse.json({ error: err.error?.message || 'PSI API error' }, { status: r?.status || 500 });
    }
    const data = await r.json();

    const cats   = data.lighthouseResult?.categories || {};
    const audits = data.lighthouseResult?.audits || {};

    // Core Web Vitals
    const vitalDefs = [
      { key: 'first-contentful-paint', abbr: 'FCP', metric: 'First Contentful Paint', desc: 'Time until first content renders', unit: 'ms' },
      { key: 'largest-contentful-paint', abbr: 'LCP', metric: 'Largest Contentful Paint', desc: 'Time until largest content renders', unit: 'ms' },
      { key: 'total-blocking-time', abbr: 'TBT', metric: 'Total Blocking Time', desc: 'Time main thread was blocked', unit: 'ms' },
      { key: 'cumulative-layout-shift', abbr: 'CLS', metric: 'Cumulative Layout Shift', desc: 'Visual stability score', unit: '' },
      { key: 'speed-index', abbr: 'SI', metric: 'Speed Index', desc: 'How quickly content is visually populated', unit: 'ms' },
      { key: 'interactive', abbr: 'TTI', metric: 'Time to Interactive', desc: 'Time until page is fully interactive', unit: 'ms' },
    ];

    const vitals = vitalDefs.map(v => {
      const audit = audits[v.key];
      if (!audit) return null;
      const numVal = audit.numericValue || 0;
      const displayVal = v.abbr === 'CLS'
        ? numVal.toFixed(3)
        : numVal >= 1000
          ? `${(numVal / 1000).toFixed(1)}s`
          : `${Math.round(numVal)}ms`;

      return {
        metric: v.metric,
        abbr: v.abbr,
        value: audit.displayValue || displayVal,
        score: Math.round((audit.score || 0) * 100),
        status: vitalStatus(v.abbr, v.abbr === 'CLS' ? numVal : numVal),
        description: v.desc,
      };
    }).filter(Boolean);

    // Page stats
    const networkReqs   = data.lighthouseResult?.audits?.['network-requests'];
    const totalByteWeight = data.lighthouseResult?.audits?.['total-byte-weight'];
    const pageStats     = data.lighthouseResult?.audits?.['diagnostics']?.details?.items?.[0];

    const requests = networkReqs?.details?.items?.length || pageStats?.numRequests || 0;
    const pageSizeBytes = totalByteWeight?.numericValue || 0;
    const pageSize = pageSizeBytes > 1048576
      ? `${(pageSizeBytes / 1048576).toFixed(1)} MB`
      : `${Math.round(pageSizeBytes / 1024)} KB`;

    const loadTimeAudit = audits['interactive'];
    const loadTime = loadTimeAudit?.displayValue || 'N/A';

    // Opportunities
    const oppKeys = [
      'render-blocking-resources', 'unused-css-rules', 'unused-javascript',
      'uses-optimized-images', 'uses-webp-images', 'uses-text-compression',
      'efficient-animated-content', 'offscreen-images', 'uses-responsive-images',
    ];
    const opportunities = oppKeys
      .map(k => audits[k])
      .filter(a => a && a.score !== null && a.score < 1 && a.details?.type === 'opportunity')
      .slice(0, 5)
      .map(a => a.title);

    return NextResponse.json({
      url,
      performance:    Math.round((cats.performance?.score   || 0) * 100),
      accessibility:  Math.round((cats.accessibility?.score || 0) * 100),
      seo:            Math.round((cats.seo?.score           || 0) * 100),
      bestPractices:  Math.round((cats['best-practices']?.score || 0) * 100),
      vitals,
      loadTime,
      pageSize,
      requests,
      opportunities,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal error' }, { status: 500 });
  }
}
