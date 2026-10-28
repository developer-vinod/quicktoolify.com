import { NextRequest, NextResponse } from 'next/server';
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers';

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const logs = [
    { level: 'SUCCESS', module: 'GENERATOR', message: 'Generated blog: "How to compress images"', timestamp: new Date(Date.now() - 3600000).toISOString() },
    { level: 'INFO', module: 'PUBLISHER', message: 'Published to 5 platforms', timestamp: new Date(Date.now() - 3540000).toISOString() },
    { level: 'WARN', module: 'SCHEDULER', message: 'Next scheduled post in 6 hours', timestamp: new Date(Date.now() - 3000000).toISOString() },
  ];

  return NextResponse.json({ logs });
}
