import { NextRequest, NextResponse } from 'next/server';
import { generateBlogPost, saveBlogToFile, saveBlogToDatabase } from '@/lib/blog-generator-qt';
import { publishToAll } from '@/lib/blog-publisher';
import { writeLog } from '@/lib/logger';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// POST — generate a QuickToolify blog post
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { token: bodyToken, topic, mode } = body as { token?: string; topic?: string; mode?: 'auto' | 'custom' };
    const token = bodyToken || req.headers.get('x-admin-token') || '';

    if (token !== process.env.ADMIN_ACCESS_CODE) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    writeLog('INFO', 'AdminGenerate', `mode=${mode || 'auto'} topic=${topic || 'auto'}`);

    const post = await generateBlogPost(topic?.trim() || undefined);

    saveBlogToFile(post);
    const dbResult = await saveBlogToDatabase(post);
    const publishResults = await publishToAll(post);

    return NextResponse.json({
      success: true,
      post: { title: post.title, slug: post.slug, excerpt: post.excerpt },
      publishResults,
      database: dbResult,
    });
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    writeLog('ERROR', 'AdminGenerate', error);
    return NextResponse.json({ success: false, message: error }, { status: 500 });
  }
}
