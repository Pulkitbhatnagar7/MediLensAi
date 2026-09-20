import { NextResponse } from 'next/server';
import * as fs from 'fs';
import * as path from 'path';

export async function GET(): Promise<NextResponse> {
  const modelPath = path.join(process.cwd(), 'model', 'model.json');
  const modelExists = fs.existsSync(modelPath);

  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    modelAvailable: modelExists,
    environment: process.env.NODE_ENV || 'development',
  });
}

