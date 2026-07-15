import { NextResponse } from 'next/server';
import { hilltopFetch } from '@/lib/hilltopClient';

export async function GET(req: Request) {
  try {
    // Proxy to Hilltop publisher/listStats
    const data = await hilltopFetch('/publisher/listStats', { method: 'GET' });
    return NextResponse.json({ ok: true, data });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
