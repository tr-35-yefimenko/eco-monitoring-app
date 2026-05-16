import { NextResponse } from 'next/server';
import { mockStations } from '../../../../lib/data';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const station = mockStations.find(s => s.id === resolvedParams.id);
  
  if (!station) {
    return NextResponse.json(
      { status: 'error', message: 'Станцію не знайдено' },
      { status: 404, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
    );
  }
  
  return NextResponse.json(
    { status: 'success', data: station },
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } }
  );
}