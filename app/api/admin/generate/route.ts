import { NextRequest, NextResponse } from 'next/server';
import { generateAndSave } from '@/lib/blog-generator';
import { publishToAll } from '@/lib/blog-publisher';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const topic = body.topic;
    
    const result = await generateAndSave(topic);
    if (!result.success || !result.post) {
      return NextResponse.json({ success: false, message: result.error || 'Failed to generate' });
    }
    
    const publishResults = await publishToAll(result.post);

    return NextResponse.json({
      success: true,
      post: result.post,
      publishResults
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message: (error as Error).message });
  }
}
