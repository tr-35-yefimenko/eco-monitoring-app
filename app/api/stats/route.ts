import { NextResponse } from 'next/server';
import { mockStats } from '../../../lib/data';

export async function GET() {
  return NextResponse.json(
    { status: 'success', data: mockStats },
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } }
  );
}