import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { code } = await req.json();
    if (code === process.env.ADMIN_ACCESS_CODE) {
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ success: false, message: 'Invalid code' }, { status: 401 });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Bad request' }, { status: 400 });
  }
}
