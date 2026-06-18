import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { csvData, rowField, columnField, valueField } = await request.json();

    if (!csvData || !rowField || !columnField || !valueField) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const lines = csvData.split("\n").filter((line: string) => line.trim());
    if (lines.length < 2) {
      return NextResponse.json(
        { success: false, error: "CSV must have data rows" },
        { status: 400 }
      );
    }

    const headers = lines[0].split(",").map((h: string) => h.trim());
    const rowIdx = headers.indexOf(rowField);
    const colIdx = headers.indexOf(columnField);
    const valIdx = headers.indexOf(valueField);

    if (rowIdx === -1 || colIdx === -1 || valIdx === -1) {
      return NextResponse.json(
        { success: false, error: "One or more fields not found in CSV headers" },
        { status: 400 }
      );
    }

    const pivot: Record<string, Record<string, number>> = {};

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(",");
      const rowValue = values[rowIdx]?.trim() || "Unknown";
      const colValue = values[colIdx]?.trim() || "Unknown";
      const numValue = parseFloat(values[valIdx]?.trim() || "0");

      if (!pivot[rowValue]) {
        pivot[rowValue] = {};
      }
      if (!pivot[rowValue][colValue]) {
        pivot[rowValue][colValue] = 0;
      }
      pivot[rowValue][colValue] += numValue;
    }

    const uniqueCols = new Set<string>();
    Object.values(pivot).forEach((row) => {
      Object.keys(row).forEach((col) => uniqueCols.add(col));
    });

    return NextResponse.json({
      success: true,
      pivotTable: pivot,
      columns: Array.from(uniqueCols),
      rowCount: Object.keys(pivot).length,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Server error generating pivot table" },
      { status: 500 }
    );
  }
}
