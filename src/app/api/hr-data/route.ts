import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

export async function GET() {
  try {
    // Path to the CSV file in the public directory
    const csvPath = path.join(process.cwd(), 'public', 'WA_Fn-UseC_-HR-Employee-Attrition.csv');

    // Check if file exists
    if (!fs.existsSync(csvPath)) {
      return NextResponse.json(
        { error: 'HR dataset not found' },
        { status: 404 }
      );
    }

    // Read the CSV file
    const csvContent = fs.readFileSync(csvPath, 'utf-8');

    // Parse CSV data
    const records = parse(csvContent, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    });

    return NextResponse.json({
      data: records,
      count: records.length,
      message: 'HR dataset loaded successfully'
    });
  } catch (error) {
    console.error('Error loading HR dataset:', error);
    return NextResponse.json(
      { error: 'Failed to load HR dataset' },
      { status: 500 }
    );
  }
}
