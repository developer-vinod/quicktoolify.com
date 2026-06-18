import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { data, barcodeType, format } = await request.json();

    if (!data || data.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "Data is required" },
        { status: 400 }
      );
    }

    // Validate barcode type
    const validTypes = ["code128", "ean13", "ean8", "upc", "code39"];
    if (!validTypes.includes(barcodeType)) {
      return NextResponse.json(
        { success: false, error: "Invalid barcode type" },
        { status: 400 }
      );
    }

    // Mock barcode generation - in production, use barcode library
    const barcode = {
      data: data,
      type: barcodeType,
      format: format || "png",
      url: `/downloads/barcode.${format || "png"}`,
      valid: true,
    };

    return NextResponse.json({
      success: true,
      barcode: barcode,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Barcode generation failed" },
      { status: 500 }
    );
  }
}
