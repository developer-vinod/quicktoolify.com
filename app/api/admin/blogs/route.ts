import { NextRequest, NextResponse } from 'next/server';
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase';
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers';

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const blogs = await getAllBlogsFromSupabase();
    return NextResponse.json({ blogs });
  } catch (error) {
    return NextResponse.json({ blogs: [] }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    // For now, just return success (we'll implement actual delete later)
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
