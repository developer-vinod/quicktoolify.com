import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { ADMIN_SESSION_COOKIE, createAdminSessionToken, isAuthorizedHeader } from '@/lib/auth-helpers';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export async function GET(req: NextRequest) {
  if (!isAuthorizedHeader(req)) {
    return NextResponse.json({ success: false }, { status: 401, headers: { 'Cache-Control': 'no-store' } });
  }
  return NextResponse.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } });
}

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
    // Fail closed when no production access code has been configured. Never
    // ship a public fallback code in the source bundle.
    const validCode = process.env.ADMIN_ACCESS_CODE;
    
    // Get client info
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || req.headers.get('x-real-ip') || 'unknown';
    const userAgent = req.headers.get('user-agent') || 'unknown';
    const country = req.headers.get('cf-ipcountry') || req.headers.get('x-vercel-ip-country') || 'unknown';
    const referer = req.headers.get('referer') || 'direct';
    
    const isCodeValid = Boolean(validCode) && code === validCode;
    const sessionToken = isCodeValid ? createAdminSessionToken() : null;
    const isSuccess = Boolean(sessionToken);
    
    // Log the attempt
    await logAdminAccess(ip, userAgent, country, referer, isSuccess);
    
    if (isSuccess) {
      const response = NextResponse.json({ success: true });
      response.cookies.set(ADMIN_SESSION_COOKIE, sessionToken!, {
        httpOnly: true,
        secure: req.nextUrl.protocol === 'https:',
        sameSite: 'strict',
        path: '/',          // accessible to all routes including /qt-controller/*
        maxAge: 8 * 60 * 60,
      });
      response.headers.set('Cache-Control', 'no-store');
      return response;
    }
    if (isCodeValid && !sessionToken) {
      return NextResponse.json({ success: false, message: 'Admin authentication is not configured' }, { status: 503 });
    }
    return NextResponse.json({ success: false, message: 'Invalid code' }, { status: 401 });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Bad request' }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
  });
  response.headers.set('Cache-Control', 'no-store');
  return response;
}
