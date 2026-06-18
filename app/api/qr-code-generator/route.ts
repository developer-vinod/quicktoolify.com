import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { data, size, errorCorrection, format } = await request.json();

    if (!data || data.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "Data is required" },
        { status: 400 }
      );
    }

    // Mock QR code generation - in production, use qrcode library
    const qrCode = {
      data: data,
      size: size || 200,
      errorCorrection: errorCorrection || "M",
      format: format || "png",
      url: `/downloads/qrcode.${format || "png"}`,
      dataLength: data.length,
    };

    return NextResponse.json({
      success: true,
      qrCode: qrCode,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "QR code generation failed" },
      { status: 500 }
    );
  }
}
