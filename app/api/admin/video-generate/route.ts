import { NextRequest, NextResponse } from 'next/server';
import { generateVideoScript } from '@/lib/video-generator';

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { topic, toolName, toolSlug } = await req.json() as {
      topic: string; toolName?: string; toolSlug?: string;
    };

    if (!topic?.trim()) {
      return NextResponse.json({ success: false, message: 'topic is required' }, { status: 400 });
    }

    const resolvedToolName = toolName || topic;
    const resolvedSlug     = toolSlug || topic.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    console.log(`[VideoGen] Generating script for: "${topic}"`);
    const { script, videoClips } = await generateVideoScript(topic, resolvedToolName, resolvedSlug);
    console.log(`[VideoGen] Done — ${(script.scenes as unknown[])?.length || 0} scenes | ${videoClips.length} clips`);

    return NextResponse.json({ success: true, script, videoClips, toolSlug: resolvedSlug, toolName: resolvedToolName });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[VideoGen] Error:', msg);
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}
