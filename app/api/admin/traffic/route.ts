import { NextRequest, NextResponse } from 'next/server'
import { getTrafficStats, getAllTrafficLogs } from '@/lib/blog-supabase'
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers'

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const { searchParams } = new URL(request.url)
    const days = parseInt(searchParams.get('days') || '7')
    
    const stats = await getTrafficStats(days)
    const logs = await getAllTrafficLogs(200)
    
    return NextResponse.json({ success: true, stats, logs })
  } catch (err: any) {
    return NextResponse.json({ success: false, stats: null, logs: [] }, { status: 500 })
  }
}
