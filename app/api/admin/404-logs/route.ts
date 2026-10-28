import { NextRequest, NextResponse } from 'next/server'
import { getAll404Logs } from '@/lib/blog-supabase'
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers'

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const logs = await getAll404Logs()
    return NextResponse.json({ success: true, logs })
  } catch (err) {
    return NextResponse.json({ success: false, logs: [] }, { status: 500 })
  }
}