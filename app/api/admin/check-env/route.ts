import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';

export async function GET() {
  const code = process.env.ADMIN_ACCESS_CODE;
  const cron = process.env.CRON_SECRET;
  return NextResponse.json({
    admin_code_set: Boolean(code),
    admin_code_len: code?.length ?? 0,
    cron_set: Boolean(cron),
    cron_len: cron?.length ?? 0,
  });
}
