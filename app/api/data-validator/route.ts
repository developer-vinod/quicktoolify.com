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
        { success: false, error: "CSV must have header and at least one data row" },
        { status: 400 }
      );
    }

    const headers = lines[0].split(",").map((h: string) => h.trim());
    const validationRules: Record<string, (val: string) => boolean> = {
      email: (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      age: (val: string) => {
        const num = Number(val);
        return !isNaN(num) && num > 0 && num < 150;
      },
      name: (val: string) => val.length > 0 && val.length < 100,
    };

    const results: Record<string, { valid: number; invalid: number; details: string[] }> = {};

    for (const header of headers) {
      const rule = validationRules[header.toLowerCase()];
      if (rule) {
        results[header] = { valid: 0, invalid: 0, details: [] };

        for (let i = 1; i < lines.length; i++) {
          const values = lines[i].split(",");
          const value = values[headers.indexOf(header)]?.trim() || "";

          if (rule(value)) {
            results[header].valid++;
          } else {
            results[header].invalid++;
            if (results[header].details.length < 5) {
              results[header].details.push(`Row ${i + 1}: "${value}"`);
            }
          }
        }
      }
    }

    return NextResponse.json({
      success: true,
      validationResults: results,
      totalRows: lines.length - 1,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Server error validating data" },
      { status: 500 }
    );
  }
}
