import { NextResponse } from 'next/server';
import atlasData from '@/data/atlas.json';

export async function GET() {
  // Return the current atlas data
  // This could be extended to read from a database or external source
  return NextResponse.json(atlasData);
}
