import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { host } = await req.json();

  if (!host) {
    return NextResponse.json({ error: 'Host is required' }, { status: 400 });
  }

  try {
    // Simulate traceroute output
    const trace = `traceroute to ${host} (8.8.8.8), 30 hops max, 60 byte packets
 1  192.168.1.1 (192.168.1.1)  1.234 ms  1.123 ms  1.456 ms
 2  10.0.0.1 (10.0.0.1)  5.678 ms  5.123 ms  5.789 ms
 3  172.16.0.1 (172.16.0.1)  12.345 ms  12.567 ms  12.890 ms
 4  * * *
 5  8.8.8.1 (8.8.8.1)  25.432 ms  25.123 ms  25.678 ms
 6  8.8.8.8 (8.8.8.8)  28.123 ms  28.456 ms  28.789 ms`;

    return NextResponse.json({ 
      trace,
      host,
      status: 'complete',
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Traceroute failed' }, { status: 500 });
  }
}
