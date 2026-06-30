import { NextResponse } from 'next/server';

export async function GET() {
  const logs = [
    { level: 'SUCCESS', module: 'GENERATOR', message: 'Generated blog: "How to compress images"', timestamp: new Date(Date.now() - 3600000).toISOString() },
    { level: 'INFO', module: 'PUBLISHER', message: 'Published to 5 platforms', timestamp: new Date(Date.now() - 3540000).toISOString() },
    { level: 'WARN', module: 'SCHEDULER', message: 'Next scheduled post in 6 hours', timestamp: new Date(Date.now() - 3000000).toISOString() },
  ];

  return NextResponse.json({ logs });
}
