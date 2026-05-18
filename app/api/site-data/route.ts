import { NextRequest, NextResponse } from 'next/server';
import { getData } from '@/lib/storage';

export async function GET() {
  const data = getData();
  return NextResponse.json(data);
}
