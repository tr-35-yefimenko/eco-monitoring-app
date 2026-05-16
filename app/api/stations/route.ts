import { NextResponse } from 'next/server';
import { mockStations } from '../../../lib/data';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit');
    const type = searchParams.get('type');
    const sortBy = searchParams.get('sortBy');

    let result = [...mockStations];

    // Фільтрація
    if (type) result = result.filter(s => s.type === type);

    // Сортування за назвою
    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Валідація та пагінація
    if (limit) {
      const limitNum = parseInt(limit);
      if (isNaN(limitNum) || limitNum <= 0) {
        return NextResponse.json(
          { status: 'error', message: 'Неправильний формат параметра limit. Очікується додатне число.' },
          { status: 400, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
        );
      }
      result = result.slice(0, limitNum);
    }

    return NextResponse.json(
      { status: 'success', count: result.length, data: result },
      { headers: { 'Content-Type': 'application/json; charset=utf-8' } }
    );
  } catch (error) {
    // Обробка помилок сервера
    return NextResponse.json(
      { status: 'error', message: 'Внутрішня помилка сервера' },
      { status: 500, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
    );
  }
}