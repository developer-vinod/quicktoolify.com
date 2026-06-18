import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Validate URL format
    let urlObj;
    try {
      urlObj = new URL(url);
    } catch {
      return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 });
    }

    // Fetch the webpage
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch URL: ${response.statusText}` },
        { status: 400 }
      );
    }

    const html = await response.text();
    const baseUrl = urlObj.origin;

    // Parse all links
    const linkRegex = /<a[^>]*href=["']([^"']*)["'][^>]*>(.*?)<\/a>/gi;
    const linkMatches = Array.from(html.matchAll(linkRegex));

    const internalLinks: { url: string; text: string; type: string }[] = [];
    const externalLinks: { url: string; text: string; type: string }[] = [];
    const brokenLinks: { url: string; text: string; type: string }[] = [];

    linkMatches.forEach((match) => {
      const href = match[1].trim();
      const text = match[2]
        .replace(/<[^>]*>/g, '')
        .replace(/\s+/g, ' ')
        .trim();

      if (!href || href.startsWith('#') || href === 'javascript:void(0)') {
        brokenLinks.push({ url: href, text: text || 'No anchor text', type: 'anchor' });
        return;
      }

      if (href.startsWith('http://') || href.startsWith('https://')) {
        if (href.startsWith(baseUrl)) {
          internalLinks.push({ url: href, text: text || 'No anchor text', type: 'internal' });
        } else {
          externalLinks.push({ url: href, text: text || 'No anchor text', type: 'external' });
        }
      } else if (href.startsWith('/')) {
        internalLinks.push({ url: `${baseUrl}${href}`, text: text || 'No anchor text', type: 'internal' });
      } else {
        externalLinks.push({ url: href, text: text || 'No anchor text', type: 'external' });
      }
    });

    // Deduplicate internal links
    const uniqueInternalLinks = Array.from(
      new Map(internalLinks.map((link) => [link.url, link])).values()
    );

    // Analysis results
    const analysis = {
      totalLinks: linkMatches.length,
      internalLinks: uniqueInternalLinks,
      internalCount: uniqueInternalLinks.length,
      externalLinks: externalLinks,
      externalCount: externalLinks.length,
      brokenLinks: brokenLinks,
      brokenCount: brokenLinks.length,
      issues: [] as string[],
    };

    // Check for common issues
    if (uniqueInternalLinks.length === 0) {
      analysis.issues.push('⚠️ No internal links found. Add internal links to improve SEO and navigation.');
    } else if (uniqueInternalLinks.length < 5) {
      analysis.issues.push('⚠️ Few internal links found. Consider adding more for better site structure.');
    } else {
      analysis.issues.push('✅ Good number of internal links found.');
    }

    // Check for links without anchor text
    const linksNoText = [...internalLinks, ...externalLinks].filter((l) => !l.text || l.text === 'No anchor text');
    if (linksNoText.length > 0) {
      analysis.issues.push(`⚠️ ${linksNoText.length} link(s) missing anchor text. Use descriptive text for SEO.`);
    }

    if (brokenLinks.length > 0) {
      analysis.issues.push(`⚠️ ${brokenLinks.length} broken link(s) found (anchors or javascript links).`);
    }

    if (externalLinks.length === 0) {
      analysis.issues.push('⚠️ No external links found. Consider citing authoritative sources.');
    }

    return NextResponse.json(analysis);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to analyze URL' },
      { status: 500 }
    );
  }
}
