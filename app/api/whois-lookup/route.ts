import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { domain } = await req.json();

  if (!domain) {
    return NextResponse.json({ error: 'Domain is required' }, { status: 400 });
  }

  try {
    // Simple WHOIS mock - in production, use a real WHOIS API
    const whoisResponse = {
      domain: domain,
      registrar: 'Example Registrar Inc.',
      registrantOrganization: 'Organization Name',
      createdDate: '2020-01-15',
      expiryDate: '2025-01-15',
      updatedDate: '2024-06-15',
      nameServers: ['ns1.example.com', 'ns2.example.com'],
      dnssec: 'unsigned',
      status: ['clientTransferProhibited'],
      registrantEmail: 'privacy@example.com',
    };

    return NextResponse.json(whoisResponse);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'WHOIS lookup failed' }, { status: 500 });
  }
}
