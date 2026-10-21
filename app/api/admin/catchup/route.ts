import { NextRequest, NextResponse } from 'next/server';
import { generateAndSave } from '@/lib/blog-generator';
import { publishToAll } from '@/lib/blog-publisher';

export const maxDuration = 10

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const count = Math.min(body.count || 1, 3); // Max 3 at a time
    const results: any[] = [];

    for (let i = 0; i < count; i++) {
      try {
        const result = await generateAndSave();
        if (result.success && result.post) {
          await publishToAll(result.post);
          results.push({ title: result.post.title, published: 5, error: null });
        } else {
          results.push({ title: 'Failed post', published: 0, error: result.error });
        }
      } catch (e) {
        results.push({ title: 'Failed post', published: 0, error: String(e) });
      }
    }

    return NextResponse.json({ success: true, results });
  } catch (error) {
    return NextResponse.json({ success: false, results: [{ error: (error as Error).message }] }, { status: 500 });
  }
}
