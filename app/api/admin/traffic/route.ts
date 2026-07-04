import { NextResponse } from 'next/server'
import { getTrafficStats, getAllTrafficLogs } from '@/lib/blog-supabase'

export async function GET(request: Request) {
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
