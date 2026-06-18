import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { jsonData } = await request.json();

    if (!jsonData) {
      return NextResponse.json(
        { success: false, error: "No JSON data provided" },
        { status: 400 }
      );
    }

    let parsed;
    try {
      parsed = JSON.parse(jsonData);
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON format" },
        { status: 400 }
      );
    }

    if (!Array.isArray(parsed) || parsed.length === 0) {
      return NextResponse.json(
        { success: false, error: "JSON must be an array with at least one object" },
        { status: 400 }
      );
    }

    const keys = Object.keys(parsed[0]);
    const csvRows: string[] = [];

    // Add header
    const header = keys.map((k) => `"${k}"`).join(",");
    csvRows.push(header);

    // Add data rows
    for (const item of parsed) {
      const row = keys
        .map((k) => {
          const value = item[k] ?? "";
          const stringValue = String(value).replace(/"/g, '""');
          return `"${stringValue}"`;
        })
        .join(",");
      csvRows.push(row);
    }

    const csvContent = csvRows.join("\n");

    return NextResponse.json({
      success: true,
      csv: csvContent,
      rowCount: parsed.length,
      columnCount: keys.length,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Server error processing JSON" },
      { status: 500 }
    );
  }
}
