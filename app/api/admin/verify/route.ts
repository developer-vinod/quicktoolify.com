import { NextRequest, NextResponse } from 'next/server';

const DEFAULT_ACCESS_CODE = 'quicktoolify2024secure';

export async function POST(req: NextRequest) {
  try {
    const { code } = await req.json();
    const validCode = process.env.ADMIN_ACCESS_CODE || DEFAULT_ACCESS_CODE;
    if (code === validCode) {
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ success: false, message: 'Invalid code' }, { status: 401 });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Bad request' }, { status: 400 });
  }
}
