import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { files, outputFormat } = await request.json();

    if (!files || !Array.isArray(files) || files.length < 2) {
      return NextResponse.json(
        { success: false, error: "At least 2 documents required" },
        { status: 400 }
      );
    }

    // Mock merging - in production, use PDF/document processing library
    const totalPages = files.reduce((sum: number, file: any) => sum + (file.pages || 1), 0);
    const totalSize = files.reduce((sum: number, file: any) => sum + file.size, 0);

    return NextResponse.json({
      success: true,
      mergedFile: {
        name: `merged-document.${outputFormat}`,
        size: totalSize,
        pages: totalPages,
        url: `/downloads/merged-document.${outputFormat}`,
      },
      pageCount: totalPages,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Merge operation failed" },
      { status: 500 }
    );
  }
}
