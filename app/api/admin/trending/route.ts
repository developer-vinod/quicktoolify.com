import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { fetchTrendingQueries, saveTrendingQueriesToSupabase } from '@/lib/trending-content';
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const days = parseInt(searchParams.get('days') || '7');
    const country = searchParams.get('country') || 'US';
    
    const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
    const sinceDate = new Date();
    sinceDate.setDate(sinceDate.getDate() - days);
    
    const { data: trends, error } = await supabase
      .from('trending_queries')
      .select('*')
      .gte('created_at', sinceDate.toISOString())
      .order('score', { ascending: false });
    
    if (error) {
      console.error('Error fetching trends:', error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
    
    return NextResponse.json({ success: true, trends: trends || [] });
  } catch (error: any) {
    console.error('Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { country = 'US', autoGenerate = false } = body;
    
    // Fetch fresh trends from Google Trends
    const trends = await fetchTrendingQueries(country);
    
    if (trends.length === 0) {
      return NextResponse.json({ success: false, message: 'No trends found' }, { status: 404 });
    }
    
    // Save to Supabase
    const saved = await saveTrendingQueriesToSupabase(trends);
    
    if (!saved) {
      return NextResponse.json({ success: false, message: 'Failed to save trends' }, { status: 500 });
    }
    
    return NextResponse.json({ success: true, trends });
  } catch (error: any) {
    console.error('Error fetching/saving trends:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
