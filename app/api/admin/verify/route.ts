import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const DEFAULT_ACCESS_CODE = 'quicktoolify2024secure';
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

async function logAdminAccess(
  ip: string, 
  userAgent: string, 
  country: string, 
  referer: string, 
  success: boolean
) {
  if (!supabaseUrl || !supabaseKey) return;
  try {
    const supabase = createClient(supabaseUrl, supabaseKey);
    await supabase.from('admin_access_logs').insert([{
      ip,
      user_agent: userAgent,
      country,
      referer,
      access_attempt: true,
      success
    }]);
  } catch (e) {
    console.error('Failed to log admin access:', e);
  }
}

export async function POST(req: NextRequest) {
  try {
    const { code } = await req.json();
    const validCode = process.env.ADMIN_ACCESS_CODE || DEFAULT_ACCESS_CODE;
    
    // Get client info
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || req.headers.get('x-real-ip') || 'unknown';
    const userAgent = req.headers.get('user-agent') || 'unknown';
    const country = req.headers.get('cf-ipcountry') || req.headers.get('x-vercel-ip-country') || 'unknown';
    const referer = req.headers.get('referer') || 'direct';
    
    const isSuccess = code === validCode;
    
    // Log the attempt
    await logAdminAccess(ip, userAgent, country, referer, isSuccess);
    
    if (isSuccess) {
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ success: false, message: 'Invalid code' }, { status: 401 });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Bad request' }, { status: 400 });
  }
}
