import { NextResponse } from 'next/server';
import { mockHistory } from '../../../lib/data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date');

  let result = [...mockHistory];

  // фільтрація за конкретною датою
  if (date) {
    result = result.filter(m => m.date === date);
  }

  return NextResponse.json(
    { status: 'success', count: result.length, data: result },
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } }
  );
}