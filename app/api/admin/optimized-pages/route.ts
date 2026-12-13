import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
// Lazy init — avoid top-level createClient('') which throws at build time
const getSupabase = () => createClient(SUPABASE_URL, SUPABASE_KEY);

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return NextResponse.json({ success: false, message: 'Supabase not configured' }, { status: 500 });
  }
  try {
    const supabase = getSupabase();
    const { searchParams } = new URL(request.url);
    const country = searchParams.get('country') || 'US';
    const limit = parseInt(searchParams.get('limit') || '50');

    const { data: pages, error } = await supabase
      .from('seo_optimized_pages')
      .select('*')
      .eq('country', country)
      .order('optimized_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching optimized pages:', error);
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, pages: pages || [] });
  } catch (error: any) {
    console.error('Error:', error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return NextResponse.json({ success: false, message: 'Supabase not configured' }, { status: 500 });
  }
  try {
    const supabase = getSupabase();
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ success: false, message: 'ID is required' }, { status: 400 });
    }

    const { error } = await supabase
      .from('seo_optimized_pages')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting optimized page:', error);
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Page deleted successfully' });
  } catch (error: any) {
    console.error('Error:', error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
