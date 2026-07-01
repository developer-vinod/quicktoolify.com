import { NextRequest, NextResponse } from 'next/server'
import { log404ToSupabase } from '@/lib/blog-supabase'

export async function POST(request: NextRequest) {
  try {
    const { path } = await request.json()
    const userAgent = request.headers.get('user-agent') || ''
    const referer = request.headers.get('referer') || ''
    const ip = request.headers.get('x-forwarded-for') || ''
    
    await log404ToSupabase({ path, user_agent: userAgent, referer, ip })
    
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ success: false }, { status: 500 })
  }
}