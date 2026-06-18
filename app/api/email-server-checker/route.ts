import { NextRequest, NextResponse } from 'next/server';

interface MXRecord {
  priority: number;
  exchange: string;
}

// Simple MX record lookup - returns mock data in production
async function lookupMXRecords(domain: string): Promise<MXRecord[]> {
  // In a real implementation, this would do actual DNS lookups
  const mockRecords: Record<string, MXRecord[]> = {
    'gmail.com': [
      { priority: 5, exchange: 'gmail-smtp-in.l.google.com' },
      { priority: 10, exchange: 'alt1.gmail-smtp-in.l.google.com' },
    ],
    'outlook.com': [
      { priority: 10, exchange: 'outlook-com.olc.protection.outlook.com' },
    ],
  };

  return mockRecords[domain] || [{ priority: 10, exchange: `mail.${domain}` }];
}

export async function POST(req: NextRequest) {
  const { email } = await req.json();

  if (!email || !email.includes('@')) {
    return NextResponse.json({ error: 'Valid email address is required' }, { status: 400 });
  }

  try {
    const [localPart, domain] = email.split('@');

    if (!domain) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    // Lookup MX records
    const mxRecords = await lookupMXRecords(domain.toLowerCase());

    const result = {
      email,
      domain,
      localPart,
      isValid: true,
      mxRecords: mxRecords.length,
      smtpServer: mxRecords[0]?.exchange || `mail.${domain}`,
      records: mxRecords,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Email validation failed' },
      { status: 500 }
    );
  }
}
