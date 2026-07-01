import { NextResponse } from 'next/server'
import { getAll404Logs } from '@/lib/blog-supabase'

export async function GET() {
  try {
    const logs = await getAll404Logs()
    return NextResponse.json({ success: true, logs })
  } catch (err) {
    return NextResponse.json({ success: false, logs: [] }, { status: 500 })
  }
}