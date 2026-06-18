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

    // Parse H1 tags
    const h1Regex = /<h1[^>]*>(.*?)<\/h1>/gi;
    const h1Matches = Array.from(html.matchAll(h1Regex));

    const h1Tags = h1Matches.map((match) => {
      const content = match[1]
        .replace(/<[^>]*>/g, '') // Remove HTML tags
        .replace(/\s+/g, ' ') // Replace multiple spaces
        .trim();
      return {
        text: content,
        length: content.length,
      };
    });

    // Analysis results
    const analysis = {
      h1Count: h1Tags.length,
      h1Tags: h1Tags,
      hasH1: h1Tags.length > 0,
      issues: [] as string[],
    };

    // Check for common issues
    if (h1Tags.length === 0) {
      analysis.issues.push('❌ No H1 tags found. Add at least one H1 tag.');
    } else if (h1Tags.length > 1) {
      analysis.issues.push('⚠️ Multiple H1 tags found. Use only one H1 per page.');
    }

    h1Tags.forEach((h1, index) => {
      if (h1.length < 20) {
        analysis.issues.push(`⚠️ H1 #${index + 1} is too short (${h1.length} chars). Aim for 40-60 characters.`);
      }
      if (h1.length > 100) {
        analysis.issues.push(`⚠️ H1 #${index + 1} is too long (${h1.length} chars). Keep it under 60 characters.`);
      }
    });

    if (analysis.issues.length === 0 && h1Tags.length === 1) {
      analysis.issues.push('✅ H1 tag structure looks good!');
    }

    return NextResponse.json(analysis);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to analyze URL' },
      { status: 500 }
    );
  }
}
