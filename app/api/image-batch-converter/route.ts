import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { files, targetFormat } = await request.json();

    if (!files || !Array.isArray(files)) {
      return NextResponse.json(
        { success: false, error: "Invalid files format" },
        { status: 400 }
      );
    }

    // Mock conversion - in production, use image processing library
    const convertedFiles = files.map((file: any) => ({
      id: file.id,
      originalName: file.name,
      convertedName: `${file.name.split(".")[0]}.${targetFormat}`,
      size: Math.round(file.size * 0.9), // Mock size reduction
      url: `/downloads/${file.id}.${targetFormat}`,
    }));

    return NextResponse.json({
      success: true,
      files: convertedFiles,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Conversion failed" },
      { status: 500 }
    );
  }
}
