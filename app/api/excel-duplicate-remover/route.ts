import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { csvData } = await request.json();

    if (!csvData) {
      return NextResponse.json(
        { success: false, error: "No CSV data provided" },
        { status: 400 }
      );
    }

    const lines = csvData.split("\n").filter((line: string) => line.trim());
    if (lines.length < 2) {
      return NextResponse.json(
        { success: false, error: "CSV must have header and data rows" },
        { status: 400 }
      );
    }

    const headers = lines[0].split(",").map((h: string) => h.trim());
    const seenRows = new Set<string>();
    const duplicates: string[] = [];
    const unique: string[] = [lines[0]];

    for (let i = 1; i < lines.length; i++) {
      const row = lines[i];
      if (seenRows.has(row)) {
        duplicates.push(row);
      } else {
        seenRows.add(row);
        unique.push(row);
      }
    }

    const cleanedCsv = unique.join("\n");
    const duplicatesCount = duplicates.length;

    return NextResponse.json({
      success: true,
      cleanedCsv: cleanedCsv,
      originalRowCount: lines.length - 1,
      uniqueRowCount: unique.length - 1,
      duplicatesRemoved: duplicatesCount,
      duplicateSamples: duplicates.slice(0, 5),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Server error removing duplicates" },
      { status: 500 }
    );
  }
}
