import { NextResponse } from 'next/server';
import { isStorageConfigured } from '@/lib/herstory/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    photoUploadsEnabled: isStorageConfigured(),
  });
}
