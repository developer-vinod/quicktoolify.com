import { NextRequest, NextResponse } from 'next/server';
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase';

export async function GET() {
  try {
    const blogs = await getAllBlogsFromSupabase();
    return NextResponse.json({ blogs });
  } catch (error) {
    return NextResponse.json({ blogs: [] }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    // For now, just return success (we'll implement actual delete later)
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
