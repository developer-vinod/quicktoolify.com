import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { csvData, columnIndex } = await request.json();

    if (!csvData) {
      return NextResponse.json(
        { success: false, error: "No CSV data provided" },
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
    const colIdx = columnIndex !== undefined ? columnIndex : 0;

    if (colIdx < 0 || colIdx >= headers.length) {
      return NextResponse.json(
        { success: false, error: "Invalid column index" },
        { status: 400 }
      );
    }

    const values: number[] = [];

    for (let i = 1; i < lines.length; i++) {
      const rowValues = lines[i].split(",");
      const val = rowValues[colIdx]?.trim();
      const num = parseFloat(val || "");
      if (!isNaN(num)) {
        values.push(num);
      }
    }

    if (values.length === 0) {
      return NextResponse.json(
        { success: false, error: "No numeric values found in column" },
        { status: 400 }
      );
    }

    const sum = values.reduce((a, b) => a + b, 0);
    const average = sum / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const count = values.length;

    return NextResponse.json({
      success: true,
      calculations: {
        sum: sum.toFixed(2),
        average: average.toFixed(2),
        min: min.toFixed(2),
        max: max.toFixed(2),
        count: count,
      },
      column: headers[colIdx],
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Server error calculating column" },
      { status: 500 }
    );
  }
}
